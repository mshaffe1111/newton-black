#!/usr/bin/env python3
"""
NEWTON BLACK — Sculpted PBR GLTF 2.0 (.glb) Asset Pipeline
Generates 20 architectural, multi-part, beveled PBR binary .glb 3D assets
using numpy + spec-compliant GLTF 2.0 binary serialization.

Zero raw programmer-art primitives: every chamber, prop, enemy, and colossal boss
is sculpted from multi-profile lathes, swept beveled moldings, articulated curved
limbs, nested gyroscopic gimbals, faceted crystals, and cathedral ribbed vaults.
"""

import json
import math
import os
import struct
from pathlib import Path
import numpy as np

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "models"


# =============================================================================
# GLTF 2.0 Binary (.glb) Scene Builder
# =============================================================================

class MeshBuilder:
    """Accumulates triangles with positions, normals, and UVs."""

    def __init__(self):
        self.positions = []  # list of (N, 3) float32
        self.normals = []    # list of (N, 3) float32
        self.uvs = []        # list of (N, 2) float32
        self.indices = []    # list of (M,) uint32
        self.vcount = 0

    def add_mesh(self, pos: np.ndarray, idx: np.ndarray, uv: np.ndarray = None,
                 flat: bool = False):
        pos = np.asarray(pos, dtype=np.float32)
        idx = np.asarray(idx, dtype=np.uint32).reshape(-1, 3)
        if pos.shape[0] == 0 or idx.shape[0] == 0:
            return

        if uv is None:
            # Cylindrical / triplanar-friendly default UV
            uv = np.zeros((pos.shape[0], 2), dtype=np.float32)
            ang = np.arctan2(pos[:, 2], pos[:, 0]) / (2.0 * np.pi) + 0.5
            uv[:, 0] = ang * 2.0
            uv[:, 1] = pos[:, 1] * 0.8 + np.hypot(pos[:, 0], pos[:, 2]) * 0.5
        else:
            uv = np.asarray(uv, dtype=np.float32)

        if flat:
            tri_pos = pos[idx.reshape(-1)]
            tri_uv = uv[idx.reshape(-1)]
            v0 = tri_pos[0::3]
            v1 = tri_pos[1::3]
            v2 = tri_pos[2::3]
            fn = np.cross(v1 - v0, v2 - v0)
            lens = np.linalg.norm(fn, axis=1, keepdims=True)
            fn = np.where(lens > 1e-8, fn / np.maximum(lens, 1e-8), np.array([[0, 1, 0]], dtype=np.float32))
            tri_nrm = np.repeat(fn, 3, axis=0).astype(np.float32)
            tri_idx = np.arange(tri_pos.shape[0], dtype=np.uint32) + self.vcount
            self.positions.append(tri_pos)
            self.normals.append(tri_nrm)
            self.uvs.append(tri_uv)
            self.indices.append(tri_idx)
            self.vcount += tri_pos.shape[0]
        else:
            # Area-weighted smooth vertex normals
            nrm = np.zeros_like(pos, dtype=np.float32)
            v0 = pos[idx[:, 0]]
            v1 = pos[idx[:, 1]]
            v2 = pos[idx[:, 2]]
            fn = np.cross(v1 - v0, v2 - v0)
            np.add.at(nrm, idx[:, 0], fn)
            np.add.at(nrm, idx[:, 1], fn)
            np.add.at(nrm, idx[:, 2], fn)
            lens = np.linalg.norm(nrm, axis=1, keepdims=True)
            nrm = np.where(lens > 1e-8, nrm / np.maximum(lens, 1e-8), np.array([[0, 1, 0]], dtype=np.float32))
            self.positions.append(pos)
            self.normals.append(nrm.astype(np.float32))
            self.uvs.append(uv)
            self.indices.append(idx.reshape(-1) + self.vcount)
            self.vcount += pos.shape[0]

    def finalize(self):
        if not self.positions:
            return (
                np.zeros((0, 3), dtype=np.float32),
                np.zeros((0, 3), dtype=np.float32),
                np.zeros((0, 2), dtype=np.float32),
                np.zeros((0,), dtype=np.uint32),
            )
        return (
            np.concatenate(self.positions, axis=0),
            np.concatenate(self.normals, axis=0),
            np.concatenate(self.uvs, axis=0),
            np.concatenate(self.indices, axis=0),
        )


class GlbScene:
    """Multi-node, multi-material GLTF 2.0 scene writer."""

    def __init__(self):
        self.materials = []
        self.nodes = []  # list of dicts: {name, primitives: [(MeshBuilder, mat_idx)]}

    def add_material(self, name: str, base_color=(0.8, 0.5, 0.3, 1.0),
                     metallic=0.9, roughness=0.25, emissive=(0.0, 0.0, 0.0),
                     double_sided=False) -> int:
        mat = {
            "name": name,
            "pbrMetallicRoughness": {
                "baseColorFactor": [float(c) for c in base_color],
                "metallicFactor": float(metallic),
                "roughnessFactor": float(roughness),
            },
            "doubleSided": bool(double_sided),
        }
        if any(e > 0.001 for e in emissive):
            mat["emissiveFactor"] = [float(min(1.0, e)) for e in emissive]
        idx = len(self.materials)
        self.materials.append(mat)
        return idx

    def add_part(self, node_name: str, builder: MeshBuilder, mat_idx: int):
        for n in self.nodes:
            if n["name"] == node_name:
                n["primitives"].append((builder, mat_idx))
                return
        self.nodes.append({"name": node_name, "primitives": [(builder, mat_idx)]})

    def write_glb(self, path: Path):
        bin_chunks = bytearray()
        buffer_views = []
        accessors = []
        gltf_meshes = []
        gltf_nodes = []

        def push_buffer(raw_bytes: bytes, target: int) -> int:
            while len(bin_chunks) % 4 != 0:
                bin_chunks.append(0)
            offset = len(bin_chunks)
            bin_chunks.extend(raw_bytes)
            bv_idx = len(buffer_views)
            buffer_views.append({
                "buffer": 0,
                "byteOffset": offset,
                "byteLength": len(raw_bytes),
                "target": target,
            })
            return bv_idx

        for node in self.nodes:
            primitives = []
            for builder, mat_idx in node["primitives"]:
                pos, nrm, uv, idx = builder.finalize()
                if pos.shape[0] == 0 or idx.shape[0] == 0:
                    continue

                # Ensure finite values
                pos = np.nan_to_num(pos, nan=0.0, posinf=0.0, neginf=0.0).astype(np.float32)
                nrm = np.nan_to_num(nrm, nan=0.0, posinf=0.0, neginf=0.0).astype(np.float32)
                uv = np.nan_to_num(uv, nan=0.0, posinf=0.0, neginf=0.0).astype(np.float32)

                bv_pos = push_buffer(pos.tobytes(), 34962)
                acc_pos = len(accessors)
                accessors.append({
                    "bufferView": bv_pos,
                    "componentType": 5126,
                    "count": int(pos.shape[0]),
                    "type": "VEC3",
                    "min": [float(x) for x in pos.min(axis=0)],
                    "max": [float(x) for x in pos.max(axis=0)],
                })

                bv_nrm = push_buffer(nrm.tobytes(), 34962)
                acc_nrm = len(accessors)
                accessors.append({
                    "bufferView": bv_nrm,
                    "componentType": 5126,
                    "count": int(nrm.shape[0]),
                    "type": "VEC3",
                })

                bv_uv = push_buffer(uv.tobytes(), 34962)
                acc_uv = len(accessors)
                accessors.append({
                    "bufferView": bv_uv,
                    "componentType": 5126,
                    "count": int(uv.shape[0]),
                    "type": "VEC2",
                })

                bv_idx = push_buffer(idx.astype(np.uint32).tobytes(), 34963)
                acc_idx = len(accessors)
                accessors.append({
                    "bufferView": bv_idx,
                    "componentType": 5125,
                    "count": int(idx.shape[0]),
                    "type": "SCALAR",
                })

                primitives.append({
                    "attributes": {
                        "POSITION": acc_pos,
                        "NORMAL": acc_nrm,
                        "TEXCOORD_0": acc_uv,
                    },
                    "indices": acc_idx,
                    "material": mat_idx,
                })

            if primitives:
                mesh_idx = len(gltf_meshes)
                gltf_meshes.append({"name": node["name"], "primitives": primitives})
                gltf_nodes.append({"name": node["name"], "mesh": mesh_idx})

        while len(bin_chunks) % 4 != 0:
            bin_chunks.append(0)

        gltf_json = {
            "asset": {"version": "2.0", "generator": "NewtonBlackSculptPipeline/1.0"},
            "scene": 0,
            "scenes": [{"name": path.stem, "nodes": list(range(len(gltf_nodes)))}],
            "nodes": gltf_nodes,
            "meshes": gltf_meshes,
            "materials": self.materials,
            "buffers": [{"byteLength": len(bin_chunks)}],
            "bufferViews": buffer_views,
            "accessors": accessors,
        }

        json_bytes = json.dumps(gltf_json, separators=(",", ":")).encode("utf-8")
        while len(json_bytes) % 4 != 0:
            json_bytes += b" "

        total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_chunks)
        header = struct.pack("<4sII", b"glTF", 2, total_len)
        json_hdr = struct.pack("<II", len(json_bytes), 0x4E4F534A)
        bin_hdr = struct.pack("<II", len(bin_chunks), 0x004E4942)

        path.parent.mkdir(parents=True, exist_ok=True)
        with open(path, "wb") as f:
            f.write(header)
            f.write(json_hdr)
            f.write(json_bytes)
            f.write(bin_hdr)
            f.write(bin_chunks)


# =============================================================================
# Sculptural Geometry Primitives & Operators (Lathe, Sweeps, Tubes, Facets)
# =============================================================================

def rot_x(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], dtype=np.float32)


def rot_y(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], dtype=np.float32)


def rot_z(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], dtype=np.float32)


def transform_pts(pts: np.ndarray, rot=None, scale=None, translate=None) -> np.ndarray:
    out = pts.astype(np.float32).copy()
    if scale is not None:
        out *= np.asarray(scale, dtype=np.float32)
    if rot is not None:
        out = out @ rot.T
    if translate is not None:
        out += np.asarray(translate, dtype=np.float32)
    return out


def make_lathe(profile_ry, segments=48, closed_profile=False, y_fn=None, r_scale_fn=None,
               uv_u_scale=4.0):
    """
    Revolves a 2D (radius, y) profile around the Y axis.
    Optional y_fn(theta) and r_scale_fn(theta) allow scalloped crowns & 3D catenoid saddles!
    """
    prof = list(profile_ry)
    if closed_profile:
        prof.append(prof[0])
    m = len(prof)
    pos = []
    uv = []

    # Compute arc-length along profile for clean V coordinates
    arc = [0.0]
    for j in range(1, m):
        dr = prof[j][0] - prof[j - 1][0]
        dy = prof[j][1] - prof[j - 1][1]
        arc.append(arc[-1] + math.hypot(dr, dy))
    total_arc = max(arc[-1], 1e-5)

    for i in range(segments + 1):
        u = i / segments
        theta = u * 2.0 * math.pi
        ct, st = math.cos(theta), math.sin(theta)
        y_off = y_fn(theta) if y_fn else 0.0
        r_mul = r_scale_fn(theta) if r_scale_fn else 1.0
        for j, (r, y) in enumerate(prof):
            rr = r * r_mul
            pos.append([rr * ct, y + y_off, rr * st])
            uv.append([u * uv_u_scale, arc[j] / total_arc])

    idx = []
    for i in range(segments):
        for j in range(m - 1):
            a = i * m + j
            b = (i + 1) * m + j
            c = (i + 1) * m + (j + 1)
            d = i * m + (j + 1)
            idx.append([a, d, b])
            idx.append([b, d, c])
    return np.array(pos, dtype=np.float32), np.array(idx, dtype=np.uint32), np.array(uv, dtype=np.float32)


def make_polygon_sweep(polygon_xz, profile_ry, closed_loop=True, uv_scale=2.5):
    """
    Sweeps a 2D (outward_offset, y) beveled molding profile cleanly along an arbitrary
    closed or open XZ polygon with exact mitered corners!
    """
    pts = [np.array([p[0], p[1]], dtype=np.float64) for p in polygon_xz]
    n = len(pts)
    prof = list(profile_ry)
    m = len(prof)

    # Precompute miter directions (outward normal at each vertex)
    outward = []
    for i in range(n):
        p_prev = pts[(i - 1) % n]
        p_curr = pts[i]
        p_next = pts[(i + 1) % n]
        e1 = p_curr - p_prev
        e2 = p_next - p_curr
        l1 = np.linalg.norm(e1) + 1e-9
        l2 = np.linalg.norm(e2) + 1e-9
        e1 /= l1
        e2 /= l2
        # Right-hand outward normal for CCW polygon in XZ (angle increasing)
        n1 = np.array([e1[1], -e1[0]])
        n2 = np.array([e2[1], -e2[0]])
        # Ensure outward points away from origin
        if np.dot(n1, p_curr) < 0:
            n1 = -n1
        if np.dot(n2, p_curr) < 0:
            n2 = -n2
        miter = n1 + n2
        ml = np.linalg.norm(miter)
        if ml < 1e-6:
            miter = n1
            scale = 1.0
        else:
            miter /= ml
            scale = 1.0 / max(0.35, np.dot(miter, n1))
        outward.append(miter * scale)

    arc = [0.0]
    for j in range(1, m):
        arc.append(arc[-1] + math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]))
    total_arc = max(arc[-1], 1e-5)

    loop_indices = list(range(n)) + ([0] if closed_loop else [])
    pos = []
    uv = []
    dist_accum = 0.0
    for step_i, vi in enumerate(loop_indices):
        if step_i > 0:
            dist_accum += float(np.linalg.norm(pts[vi] - pts[loop_indices[step_i - 1]]))
        base = pts[vi]
        mit = outward[vi]
        for j, (off, y) in enumerate(prof):
            p2 = base + mit * off
            pos.append([p2[0], y, p2[1]])
            uv.append([dist_accum * uv_scale, arc[j] / total_arc])

    idx = []
    steps = len(loop_indices)
    for i in range(steps - 1):
        for j in range(m - 1):
            a = i * m + j
            b = (i + 1) * m + j
            c = (i + 1) * m + (j + 1)
            d = i * m + (j + 1)
            idx.append([a, b, d])
            idx.append([b, c, d])
    return np.array(pos, dtype=np.float32), np.array(idx, dtype=np.uint32), np.array(uv, dtype=np.float32)


def make_tube(spine_pts, radii, radial_segs=10, closed=False, cap_ends=True):
    """
    Sweeps a tapered circular/polygonal tube along a 3D curve (great for articulated
    curved spider legs, cathedral ribs, filigree arches, mandibles, and scythe blades).
    """
    spine = np.asarray(spine_pts, dtype=np.float64)
    n = len(spine)
    if np.isscalar(radii):
        rads = np.full(n, float(radii), dtype=np.float64)
    else:
        rads = np.asarray(radii, dtype=np.float64)

    # Parallel transport frame along spine
    tangents = np.zeros_like(spine)
    for i in range(n):
        if closed:
            t = spine[(i + 1) % n] - spine[(i - 1) % n]
        elif i == 0:
            t = spine[1] - spine[0]
        elif i == n - 1:
            t = spine[-1] - spine[-2]
        else:
            t = spine[i + 1] - spine[i - 1]
        tl = np.linalg.norm(t)
        tangents[i] = t / tl if tl > 1e-8 else np.array([0.0, 1.0, 0.0])

    # Initial normal orthogonal to tangents[0]
    t0 = tangents[0]
    up = np.array([0.0, 1.0, 0.0]) if abs(t0[1]) < 0.9 else np.array([1.0, 0.0, 0.0])
    normal = np.cross(up, t0)
    normal /= np.linalg.norm(normal) + 1e-9

    rings = []
    for i in range(n):
        ti = tangents[i]
        # Re-orthogonalize normal
        normal = normal - np.dot(normal, ti) * ti
        nl = np.linalg.norm(normal)
        if nl < 1e-6:
            up = np.array([0.0, 1.0, 0.0]) if abs(ti[1]) < 0.9 else np.array([1.0, 0.0, 0.0])
            normal = np.cross(up, ti)
            normal /= np.linalg.norm(normal) + 1e-9
        else:
            normal /= nl
        binorm = np.cross(ti, normal)
        rings.append((spine[i], normal.copy(), binorm.copy(), rads[i]))

    pos = []
    uv = []
    m = radial_segs + 1
    for i, (center, nrm, binrm, rad) in enumerate(rings):
        v = i / max(1, n - 1)
        for j in range(m):
            u = j / radial_segs
            ang = u * 2.0 * math.pi
            pt = center + (math.cos(ang) * nrm + math.sin(ang) * binrm) * rad
            pos.append(pt)
            uv.append([u, v])

    idx = []
    seg_end = n if closed else n - 1
    for i in range(seg_end):
        ni = (i + 1) % n
        for j in range(radial_segs):
            a = i * m + j
            b = ni * m + j
            c = ni * m + (j + 1)
            d = i * m + (j + 1)
            # (d - a) x (b - a) = B x T = +N (strictly outward!)
            idx.append([a, d, b])
            idx.append([b, d, c])

    if cap_ends and not closed:
        # Start cap (-T outward)
        c0 = len(pos)
        pos.append(spine[0])
        uv.append([0.5, 0.0])
        for j in range(radial_segs):
            idx.append([c0, j + 1, j])
        # End cap (+T outward)
        c1 = len(pos)
        pos.append(spine[-1])
        uv.append([0.5, 1.0])
        base = (n - 1) * m
        for j in range(radial_segs):
            idx.append([c1, base + j, base + j + 1])

    return np.array(pos, dtype=np.float32), np.array(idx, dtype=np.uint32), np.array(uv, dtype=np.float32)


def make_beveled_prism(sides=6, radius=1.0, height=0.3, bevel=0.05, twist=0.0):
    """Beveled polygonal prism (great for rivets, bolts, tower bosses, hexagonal cores)."""
    half_h = height * 0.5
    r_inner = max(0.01, radius - bevel)
    prof = [
        (0.001, -half_h),
        (r_inner, -half_h),
        (radius, -half_h + bevel),
        (radius, half_h - bevel),
        (r_inner, half_h),
        (0.001, half_h),
    ]
    pos, idx, uv = make_lathe(prof, segments=sides, uv_u_scale=1.0)
    if abs(twist) > 1e-5:
        for k in range(len(pos)):
            a = twist * (pos[k, 1] / max(height, 1e-4))
            ca, sa = math.cos(a), math.sin(a)
            x, z = pos[k, 0], pos[k, 2]
            pos[k, 0] = x * ca - z * sa
            pos[k, 2] = x * sa + z * ca
    return pos, idx, uv


def make_crystal(sides=6, radius=0.25, height_top=0.45, height_bot=0.25, girdle=0.08):
    """Faceted bipyramidal alchemical quartz crystal."""
    prof = [
        (0.0005, -height_bot),
        (radius * 0.92, -girdle),
        (radius, 0.0),
        (radius * 0.92, girdle),
        (0.0005, height_top),
    ]
    return make_lathe(prof, segments=sides, uv_u_scale=1.0)


def make_beveled_bar(length=1.0, width=0.14, height=0.09, bevel=0.025, taper=0.0):
    """Sculpted chamfered metallic bar/blade oriented along X from -length/2 to +length/2."""
    xs = [-length * 0.5, -length * 0.5 + bevel, length * 0.5 - bevel, length * 0.5]
    # Octagonal beveled cross-section in YZ
    hw, hh = width * 0.5, height * 0.5
    bw, bh = min(bevel, hw * 0.45), min(bevel, hh * 0.45)
    ring = [
        (hw - bw, -hh),
        (hw, -hh + bh),
        (hw, hh - bh),
        (hw - bw, hh),
        (-hw + bw, hh),
        (-hw, hh - bh),
        (-hw, -hh + bh),
        (-hw + bw, -hh),
    ]
    m = len(ring) + 1
    pos = []
    uv = []
    for xi, x in enumerate(xs):
        t = (x + length * 0.5) / max(length, 1e-5)
        scale_yz = (1.0 - taper * t) * (0.65 if xi in (0, 3) else 1.0)
        for j in range(m):
            ry, rz = ring[j % len(ring)]
            pos.append([x, rz * scale_yz, ry * scale_yz])
            uv.append([t * 2.0, j / len(ring)])

    idx = []
    for xi in range(len(xs) - 1):
        for j in range(len(ring)):
            a = xi * m + j
            b = (xi + 1) * m + j
            c = (xi + 1) * m + (j + 1)
            d = xi * m + (j + 1)
            idx.append([a, b, d])
            idx.append([b, c, d])
    # End caps
    c0 = len(pos)
    pos.append([xs[0], 0.0, 0.0])
    uv.append([0.0, 0.5])
    for j in range(len(ring)):
        idx.append([c0, j + 1, j])
    c1 = len(pos)
    pos.append([xs[-1], 0.0, 0.0])
    uv.append([1.0, 0.5])
    base = (len(xs) - 1) * m
    for j in range(len(ring)):
        idx.append([c1, base + j, base + j + 1])

    return np.array(pos, dtype=np.float32), np.array(idx, dtype=np.uint32), np.array(uv, dtype=np.float32)


def make_torus_ring(major_r=1.0, minor_r=0.07, major_segs=48, minor_segs=10,
                    bevel_aspect=1.35):
    """Chamfered/oval gimbal ring in XZ plane."""
    prof = []
    for j in range(minor_segs):
        a = j / minor_segs * 2.0 * math.pi
        prof.append((major_r + math.cos(a) * minor_r, math.sin(a) * minor_r * bevel_aspect))
    return make_lathe(prof, segments=major_segs, closed_profile=True, uv_u_scale=4.0)


def make_curved_leg(p0, p1, p2, p3, r_start=0.075, r_mid=0.055, r_tip=0.015, steps=16):
    """Articulated cubic Bezier curved arachnid/insect leg with thickened knee joint."""
    pts = []
    rads = []
    p0, p1, p2, p3 = map(lambda v: np.array(v, dtype=np.float64), (p0, p1, p2, p3))
    for i in range(steps + 1):
        t = i / steps
        mt = 1.0 - t
        pt = (mt ** 3) * p0 + 3 * (mt ** 2) * t * p1 + 3 * mt * (t ** 2) * p2 + (t ** 3) * p3
        # Slight hydraulic knee bulge around t = 0.42
        knee = math.exp(-((t - 0.42) / 0.1) ** 2) * 0.022
        rad = (r_start * (1 - t) + r_tip * t) * (1 - 0.18 * math.sin(t * math.pi)) + knee + (r_mid - r_start) * 0.2 * math.sin(t * math.pi)
        pts.append(pt)
        rads.append(max(0.008, rad))
    return make_tube(pts, rads, radial_segs=8, closed=False, cap_ends=True)


# =============================================================================
# Architectural Chamber Molding Profile (inner edge flush at r = 1.0)
# =============================================================================

CHAMBER_MOLDING = [
    (0.992, -0.058),  # inner underside bevel
    (1.028, -0.095),  # flat underside base
    (1.132, -0.095),  # underside chamfer
    (1.158, -0.058),  # flared skirt flange
    (1.150,  0.012),  # outer vertical wall top
    (1.125,  0.052),  # outer bevel shoulder
    (1.092,  0.074),  # outer crest peak
    (1.072,  0.056),  # decorative filigree channel dip
    (1.048,  0.068),  # raised crown ridge
    (1.015,  0.048),  # inner chamfer bevel up
    (0.995,  0.014),  # sharp inner optical rim
    (0.985, -0.020),  # subtle inner meniscus catch lip
]

# CW offset profile for make_polygon_sweep (which sweeps outward with [a, b, d])
CHAMBER_OFFSET_MOLDING = [(r - 1.0, y) for (r, y) in reversed(CHAMBER_MOLDING)]


def add_rivets(builder: MeshBuilder, count: int, radius: float, y: float,
               rivet_r=0.022, rivet_h=0.024, angle_offset=0.0, y_fn=None):
    for i in range(count):
        ang = angle_offset + (i / count) * 2.0 * math.pi
        yy = y + (y_fn(ang) if y_fn else 0.0)
        p, idx, uv = make_beveled_prism(sides=6, radius=rivet_r, height=rivet_h, bevel=rivet_r * 0.3)
        p = transform_pts(p, rot=rot_y(ang), translate=[math.cos(ang) * radius, yy, math.sin(ang) * radius])
        builder.add_mesh(p, idx, uv, flat=True)


def add_cardinal_brackets(bezel_b: MeshBuilder, brass_b: MeshBuilder, count=4,
                          radius=1.13, angle_offset=0.0, y_fn=None):
    for i in range(count):
        ang = angle_offset + (i / count) * 2.0 * math.pi
        yy = y_fn(ang) if y_fn else 0.0
        # Sculpted bracket lug
        p, idx, uv = make_beveled_bar(length=0.14, width=0.15, height=0.11, bevel=0.022, taper=0.15)
        p = transform_pts(p, rot=rot_y(-ang), translate=[math.cos(ang) * radius, yy - 0.005, math.sin(ang) * radius])
        bezel_b.add_mesh(p, idx, uv, flat=True)
        # Brass knurled thumb-screw cap
        p2, idx2, uv2 = make_beveled_prism(sides=12, radius=0.044, height=0.065, bevel=0.012)
        p2 = transform_pts(p2, translate=[math.cos(ang) * (radius + 0.015), yy + 0.055, math.sin(ang) * (radius + 0.015)])
        brass_b.add_mesh(p2, idx2, uv2, flat=True)


# =============================================================================
# 1. SIX CHAMBER BEZELS
# =============================================================================

def build_chamber_circle():
    sc = GlbScene()
    m_copper = sc.add_material("bezel_copper", (0.82, 0.50, 0.28, 1.0), metallic=0.92, roughness=0.24)
    m_brass = sc.add_material("accent_brass", (0.94, 0.76, 0.42, 1.0), metallic=0.96, roughness=0.18)
    m_glow = sc.add_material("inner_ring_emissive", (0.95, 0.65, 0.35, 1.0), metallic=0.5, roughness=0.2,
                             emissive=(0.45, 0.20, 0.08))

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=72, closed_profile=True, uv_u_scale=6.0)
    b_main.add_mesh(p, idx, uv)

    b_brass = MeshBuilder()
    # Recessed brass vernier ring sitting inside the filigree channel
    p, idx, uv = make_torus_ring(major_r=1.072, minor_r=0.012, major_segs=72, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.064, 0])
    b_brass.add_mesh(p, idx, uv)
    add_rivets(b_brass, 16, 1.095, 0.078, rivet_r=0.019, rivet_h=0.022, angle_offset=math.pi / 16)
    add_cardinal_brackets(b_main, b_brass, count=4, radius=1.135)

    b_glow = MeshBuilder()
    p, idx, uv = make_torus_ring(major_r=0.996, minor_r=0.009, major_segs=72, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.018, 0])
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_copper)
    sc.add_part("brass_trim", b_brass, m_brass)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_circle.glb")


def build_chamber_hex():
    sc = GlbScene()
    m_copper = sc.add_material("bezel_copper", (0.82, 0.50, 0.28, 1.0), metallic=0.92, roughness=0.24)
    m_brass = sc.add_material("accent_brass", (0.95, 0.78, 0.44, 1.0), metallic=0.96, roughness=0.18)
    m_glow = sc.add_material("inner_ring_emissive", (1.0, 0.82, 0.42, 1.0), metallic=0.5, roughness=0.2,
                             emissive=(0.55, 0.35, 0.10))

    # Circumradius R_hex so inscribed circle matches ~0.92 and vertices reach ~1.06 (matching shader hex SDF!)
    r_hex = 1.055
    verts = [(math.cos(i * math.pi / 3.0) * r_hex, math.sin(i * math.pi / 3.0) * r_hex) for i in range(6)]
    b_main = MeshBuilder()
    p, idx, uv = make_polygon_sweep(verts, CHAMBER_OFFSET_MOLDING + [CHAMBER_OFFSET_MOLDING[0]], closed_loop=True)
    b_main.add_mesh(p, idx, uv, flat=False)

    b_brass = MeshBuilder()
    for i in range(6):
        ang = i * math.pi / 3.0
        vx, vz = math.cos(ang) * (r_hex + 0.09), math.sin(ang) * (r_hex + 0.09)
        # Corner octagonal tower boss
        p, idx, uv = make_beveled_prism(sides=8, radius=0.088, height=0.18, bevel=0.022)
        p = transform_pts(p, rot=rot_y(ang), translate=[vx, 0.015, vz])
        b_main.add_mesh(p, idx, uv, flat=True)
        # Crown brass finial
        p2, idx2, uv2 = make_beveled_prism(sides=6, radius=0.052, height=0.06, bevel=0.014)
        p2 = transform_pts(p2, rot=rot_y(ang), translate=[vx, 0.12, vz])
        b_brass.add_mesh(p2, idx2, uv2, flat=True)
        # Mid-edge rivets
        ang_mid = ang + math.pi / 6.0
        r_mid = r_hex * math.cos(math.pi / 6.0) + 0.092
        p3, idx3, uv3 = make_beveled_prism(sides=6, radius=0.022, height=0.026, bevel=0.007)
        p3 = transform_pts(p3, translate=[math.cos(ang_mid) * r_mid, 0.078, math.sin(ang_mid) * r_mid])
        b_brass.add_mesh(p3, idx3, uv3, flat=True)

    b_glow = MeshBuilder()
    glow_prof = [(-0.008, 0.010), (0.006, 0.010), (0.006, 0.026), (-0.008, 0.026), (-0.008, 0.010)]
    p, idx, uv = make_polygon_sweep(verts, glow_prof, closed_loop=True)
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_copper)
    sc.add_part("brass_trim", b_brass, m_brass)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_hex.glb")


def build_chamber_crown():
    sc = GlbScene()
    m_copper = sc.add_material("bezel_copper", (0.84, 0.52, 0.30, 1.0), metallic=0.92, roughness=0.22)
    m_brass = sc.add_material("accent_brass", (0.98, 0.80, 0.44, 1.0), metallic=0.96, roughness=0.16)
    m_glow = sc.add_material("inner_ring_emissive", (1.0, 0.72, 0.38, 1.0), metallic=0.4, roughness=0.2,
                             emissive=(0.55, 0.28, 0.12))

    # 8-fold gently scalloped royal crown radius matching shader mask (1.0 + 0.045 * cos(8*theta))
    def r_crown(theta):
        return 1.0 + 0.045 * math.cos(8.0 * theta)

    def y_crown(theta):
        return 0.022 * math.cos(8.0 * theta)

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=96, closed_profile=True,
                            y_fn=y_crown, r_scale_fn=r_crown, uv_u_scale=8.0)
    b_main.add_mesh(p, idx, uv)

    b_brass = MeshBuilder()
    # 8 ornate curved crown crest prongs rising on each lobe
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        spine = [
            [ca * 1.12, 0.03, sa * 1.12],
            [ca * 1.18, 0.11, sa * 1.18],
            [ca * 1.22, 0.19, sa * 1.22],
            [ca * 1.17, 0.24, sa * 1.17],
        ]
        p, idx, uv = make_tube(spine, [0.038, 0.030, 0.020, 0.010], radial_segs=8)
        b_brass.add_mesh(p, idx, uv)
        # Faceted pearl finial on tip of each crown prong
        pc, ic, uvc = make_crystal(sides=6, radius=0.032, height_top=0.055, height_bot=0.035)
        pc = transform_pts(pc, translate=[ca * 1.17, 0.255, sa * 1.17])
        b_brass.add_mesh(pc, ic, uvc, flat=True)

    b_glow = MeshBuilder()
    glow_prof = [(0.992, 0.010), (1.006, 0.018), (0.996, 0.028), (0.986, 0.018)]
    p, idx, uv = make_lathe(glow_prof, segments=96, closed_profile=True, y_fn=y_crown, r_scale_fn=r_crown)
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_copper)
    sc.add_part("brass_trim", b_brass, m_brass)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_crown.glb")


def build_chamber_split():
    sc = GlbScene()
    m_copper = sc.add_material("bezel_copper", (0.82, 0.50, 0.28, 1.0), metallic=0.92, roughness=0.24)
    m_brass = sc.add_material("accent_brass", (0.94, 0.78, 0.45, 1.0), metallic=0.96, roughness=0.18)
    m_glow = sc.add_material("inner_ring_emissive", (1.0, 0.78, 0.42, 1.0), metallic=0.5, roughness=0.2,
                             emissive=(0.48, 0.24, 0.08))

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=72, closed_profile=True, uv_u_scale=6.0)
    b_main.add_mesh(p, idx, uv)

    b_brass = MeshBuilder()
    add_rivets(b_brass, 16, 1.095, 0.078, rivet_r=0.019, rivet_h=0.022)
    add_cardinal_brackets(b_main, b_brass, count=4, radius=1.135)

    # Sculpted arched brass interferometer divider bridge spanning North-South (along Z)
    # Leaves clear optical passage underneath in the center while anchoring firmly at N/S bezel mounts
    for side in (-1, 1):
        spine = [
            [0.0, 0.04, side * 1.08],
            [0.0, 0.08, side * 0.76],
            [0.0, 0.06, side * 0.46],
            [0.0, 0.025, side * 0.26],
        ]
        p, idx, uv = make_tube(spine, [0.042, 0.032, 0.028, 0.024], radial_segs=8)
        b_brass.add_mesh(p, idx, uv)
        # Anchor pylon boss at z = ±0.26
        pb, ib, uvb = make_beveled_prism(sides=8, radius=0.048, height=0.09, bevel=0.012)
        pb = transform_pts(pb, translate=[0.0, 0.02, side * 0.26])
        b_main.add_mesh(pb, ib, uvb, flat=True)

    # Slender high arch spanning over the central aperture between the two pylons
    arch_pts = []
    for k in range(15):
        t = k / 14.0
        z = -0.26 + 0.52 * t
        y = 0.04 + 0.14 * math.sin(t * math.pi)
        arch_pts.append([0.0, y, z])
    pa, ia, uva = make_tube(arch_pts, 0.014, radial_segs=8)
    b_brass.add_mesh(pa, ia, uva)

    b_glow = MeshBuilder()
    p, idx, uv = make_torus_ring(major_r=0.996, minor_r=0.009, major_segs=72, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.018, 0])
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_copper)
    sc.add_part("brass_trim", b_brass, m_brass)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_split.glb")


def build_chamber_catenoid():
    sc = GlbScene()
    m_copper = sc.add_material("bezel_copper", (0.80, 0.48, 0.34, 1.0), metallic=0.93, roughness=0.22)
    m_brass = sc.add_material("accent_brass", (0.96, 0.72, 0.56, 1.0), metallic=0.96, roughness=0.16)
    m_glow = sc.add_material("inner_ring_emissive", (0.95, 0.45, 0.85, 1.0), metallic=0.4, roughness=0.2,
                             emissive=(0.55, 0.18, 0.48))

    # True 3D hyperbolic saddle curvature: y(theta) = 0.115 * cos(2 * theta)
    # Note: in world space x^2 - z^2 = r^2 * cos(2 * theta)!
    def y_saddle(theta):
        return 0.115 * math.cos(2.0 * theta)

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=80, closed_profile=True, y_fn=y_saddle, uv_u_scale=6.0)
    b_main.add_mesh(p, idx, uv)

    # Lower hourglass base ring + 8 curved hyperbolic strut ribs connecting saddle bezel to flat optical table
    base_prof = [(1.04, -0.26), (1.14, -0.26), (1.16, -0.21), (1.06, -0.21)]
    p, idx, uv = make_lathe(base_prof, segments=64, closed_profile=True)
    b_main.add_mesh(p, idx, uv)

    b_brass = MeshBuilder()
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        yt = y_saddle(ang) - 0.04
        spine = [
            [ca * 1.11, -0.22, sa * 1.11],
            [ca * 1.04, -0.14 + yt * 0.3, sa * 1.04],
            [ca * 1.12, yt, sa * 1.12],
        ]
        p, idx, uv = make_tube(spine, [0.026, 0.020, 0.026], radial_segs=8)
        b_brass.add_mesh(p, idx, uv)

    add_rivets(b_brass, 16, 1.095, 0.078, rivet_r=0.019, rivet_h=0.022, y_fn=y_saddle)

    b_glow = MeshBuilder()
    glow_prof = [(0.992, 0.010), (1.006, 0.018), (0.996, 0.028), (0.986, 0.018)]
    p, idx, uv = make_lathe(glow_prof, segments=80, closed_profile=True, y_fn=y_saddle)
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_copper)
    sc.add_part("brass_trim", b_brass, m_brass)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_catenoid.glb")


def build_chamber_crucible():
    sc = GlbScene()
    m_copper = sc.add_material("bezel_copper", (0.76, 0.44, 0.26, 1.0), metallic=0.92, roughness=0.26)
    m_obsidian = sc.add_material("kiln_obsidian", (0.16, 0.14, 0.20, 1.0), metallic=0.82, roughness=0.22)
    m_brass = sc.add_material("accent_brass", (0.96, 0.76, 0.38, 1.0), metallic=0.96, roughness=0.18)
    m_glow = sc.add_material("inner_ring_emissive", (1.0, 0.55, 0.22, 1.0), metallic=0.3, roughness=0.2,
                             emissive=(0.75, 0.28, 0.08))

    # Heavy double-walled furnace crucible molding (CCW in r,y for outward lathe normals)
    crucible_prof = [
        (0.992, -0.065),
        (1.030, -0.130),
        (1.155, -0.130),
        (1.205, -0.085),
        (1.190,  0.010),
        (1.168,  0.068),
        (1.125,  0.095),
        (1.090,  0.062),
        (1.060,  0.088),
        (1.022,  0.065),
        (0.998,  0.018),
        (0.985, -0.025),
    ]
    b_main = MeshBuilder()
    p, idx, uv = make_lathe(crucible_prof, segments=72, closed_profile=True, uv_u_scale=6.0)
    b_main.add_mesh(p, idx, uv)

    b_obs = MeshBuilder()
    b_brass = MeshBuilder()
    # 16 radial heat-sink fins around the crucible rim
    for i in range(16):
        ang = i * math.pi / 8.0
        p, idx, uv = make_beveled_bar(length=0.16, width=0.036, height=0.15, bevel=0.008, taper=0.2)
        p = transform_pts(p, rot=rot_y(-ang), translate=[math.cos(ang) * 1.18, -0.005, math.sin(ang) * 1.18])
        b_obs.add_mesh(p, idx, uv, flat=True)

    # 4 heavy diagonal furnace buttress lugs with brass kiln bolts
    for i in range(4):
        ang = math.pi / 4.0 + i * math.pi / 2.0
        ca, sa = math.cos(ang), math.sin(ang)
        p, idx, uv = make_beveled_prism(sides=6, radius=0.125, height=0.22, bevel=0.025)
        p = transform_pts(p, rot=rot_y(ang), translate=[ca * 1.17, 0.01, sa * 1.17])
        b_obs.add_mesh(p, idx, uv, flat=True)
        p2, idx2, uv2 = make_beveled_prism(sides=6, radius=0.056, height=0.08, bevel=0.015)
        p2 = transform_pts(p2, rot=rot_y(ang), translate=[ca * 1.17, 0.14, sa * 1.17])
        b_brass.add_mesh(p2, idx2, uv2, flat=True)

    b_glow = MeshBuilder()
    p, idx, uv = make_torus_ring(major_r=1.090, minor_r=0.014, major_segs=72, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.068, 0])
    b_glow.add_mesh(p, idx, uv)
    p2, idx2, uv2 = make_torus_ring(major_r=0.996, minor_r=0.010, major_segs=72, minor_segs=8)
    p2 = transform_pts(p2, translate=[0, 0.022, 0])
    b_glow.add_mesh(p2, idx2, uv2)

    sc.add_part("bezel", b_main, m_copper)
    sc.add_part("obsidian_armor", b_obs, m_obsidian)
    sc.add_part("brass_trim", b_brass, m_brass)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_crucible.glb")


# =============================================================================
# 2. FOUR ARCHITECTURAL & GAMEPLAY PROPS
# =============================================================================

def build_tension_pin():
    sc = GlbScene()
    m_copper = sc.add_material("pin_copper", (0.86, 0.54, 0.30, 1.0), metallic=0.94, roughness=0.20)
    m_brass = sc.add_material("pin_brass", (0.98, 0.82, 0.44, 1.0), metallic=0.96, roughness=0.16)
    m_crystal = sc.add_material("pin_quartz", (1.0, 0.86, 0.48, 1.0), metallic=0.15, roughness=0.08,
                                emissive=(0.85, 0.55, 0.16))

    b_body = MeshBuilder()
    # Turned waisted copper spindle from y = -0.35 (anchor below film) to y = +0.55
    prof = [
        (0.01, -0.36),
        (0.42, -0.34),
        (0.50, -0.22),
        (0.32, -0.06),
        (0.46,  0.04),  # meniscus flare collar
        (0.28,  0.14),
        (0.22,  0.34),
        (0.38,  0.46),
        (0.28,  0.54),
        (0.01,  0.54),
    ]
    p, idx, uv = make_lathe(prof, segments=24)
    b_body.add_mesh(p, idx, uv)

    b_brass = MeshBuilder()
    # Mid-shaft decorative knurled collar ring + 6 miniature flutes
    p, idx, uv = make_torus_ring(major_r=0.44, minor_r=0.065, major_segs=24, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.04, 0])
    b_brass.add_mesh(p, idx, uv)
    for i in range(6):
        ang = i * math.pi / 3.0
        pf, if_, uvf = make_beveled_bar(length=0.12, width=0.06, height=0.28, bevel=0.012)
        pf = transform_pts(pf, rot=rot_y(ang), translate=[math.cos(ang) * 0.26, 0.28, math.sin(ang) * 0.26])
        b_brass.add_mesh(pf, if_, uvf, flat=True)

    b_crys = MeshBuilder()
    pc, ic, uvc = make_crystal(sides=6, radius=0.30, height_top=0.46, height_bot=0.22, girdle=0.06)
    pc = transform_pts(pc, translate=[0, 0.72, 0])
    b_crys.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("spindle", b_body, m_copper)
    sc.add_part("collar", b_brass, m_brass)
    sc.add_part("crystal_tip", b_crys, m_crystal)
    sc.write_glb(OUT_DIR / "tension_pin.glb")


def build_rotating_arm():
    sc = GlbScene()
    m_brass = sc.add_material("arm_brass", (0.94, 0.74, 0.38, 1.0), metallic=0.95, roughness=0.18)
    m_copper = sc.add_material("arm_copper", (0.82, 0.46, 0.25, 1.0), metallic=0.92, roughness=0.24)
    m_glow = sc.add_material("arm_edge_glow", (1.0, 0.85, 0.45, 1.0), metallic=0.4, roughness=0.15,
                             emissive=(0.8, 0.5, 0.14))

    b_brass = MeshBuilder()
    b_copper = MeshBuilder()
    b_glow = MeshBuilder()

    # Central horological hub gear + stacked stepped cap
    p, idx, uv = make_beveled_prism(sides=16, radius=0.14, height=0.12, bevel=0.02)
    p = transform_pts(p, translate=[0, 0.05, 0])
    b_copper.add_mesh(p, idx, uv, flat=True)
    p2, idx2, uv2 = make_beveled_prism(sides=8, radius=0.085, height=0.08, bevel=0.015)
    p2 = transform_pts(p2, translate=[0, 0.13, 0])
    b_brass.add_mesh(p2, idx2, uv2, flat=True)

    # Sweeping tapered main blade along +X from 0.0 to 1.0
    pb, ib, uvb = make_beveled_bar(length=0.98, width=0.085, height=0.055, bevel=0.015, taper=0.42)
    pb = transform_pts(pb, translate=[0.50, 0.045, 0.0])
    b_brass.add_mesh(pb, ib, uvb, flat=True)

    # Dorsal structural rib along top of blade
    pr, ir, uvr = make_beveled_bar(length=0.82, width=0.032, height=0.042, bevel=0.008, taper=0.45)
    pr = transform_pts(pr, translate=[0.44, 0.082, 0.0])
    b_copper.add_mesh(pr, ir, uvr, flat=True)

    # Counterweight tail along -X
    pt, it, uvt = make_beveled_bar(length=0.26, width=0.10, height=0.06, bevel=0.015, taper=-0.2)
    pt = transform_pts(pt, translate=[-0.15, 0.045, 0.0])
    b_copper.add_mesh(pt, it, uvt, flat=True)
    pc, ic, uvc = make_beveled_prism(sides=8, radius=0.068, height=0.075, bevel=0.014)
    pc = transform_pts(pc, translate=[-0.27, 0.045, 0.0])
    b_brass.add_mesh(pc, ic, uvc, flat=True)

    # Curved glowing meniscus-skimming plow vane at tip (+X = 0.96)
    tip_spine = [
        [0.92, 0.05, -0.06],
        [1.00, 0.02, 0.0],
        [0.92, 0.05, 0.06],
    ]
    pv, iv, uvv = make_tube(tip_spine, [0.016, 0.026, 0.016], radial_segs=8)
    b_glow.add_mesh(pv, iv, uvv)

    sc.add_part("blade", b_brass, m_brass)
    sc.add_part("hub_copper", b_copper, m_copper)
    sc.add_part("plow_tip", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "rotating_arm.glb")


def build_dew_orb():
    sc = GlbScene()
    m_gold = sc.add_material("dew_filigree", (0.98, 0.84, 0.42, 1.0), metallic=0.96, roughness=0.14)
    m_core = sc.add_material("dew_core", (1.0, 0.96, 0.78, 1.0), metallic=0.1, roughness=0.05,
                             emissive=(0.95, 0.82, 0.45))

    b_core = MeshBuilder()
    # Faceted alchemical briolette crystal pearl
    pc, ic, uvc = make_crystal(sides=10, radius=0.62, height_top=0.82, height_bot=0.72, girdle=0.18)
    b_core.add_mesh(pc, ic, uvc, flat=True)

    b_gold = MeshBuilder()
    # Two tilted intersecting delicate meridian filigree rings
    r1, i1, uv1 = make_torus_ring(major_r=0.92, minor_r=0.055, major_segs=32, minor_segs=8)
    r1 = transform_pts(r1, rot=rot_x(0.75) @ rot_z(0.45))
    b_gold.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=0.92, minor_r=0.055, major_segs=32, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(-0.75) @ rot_z(-0.45))
    b_gold.add_mesh(r2, i2, uv2)

    sc.add_part("dew_core", b_core, m_core)
    sc.add_part("dew_cage", b_gold, m_gold)
    sc.write_glb(OUT_DIR / "dew_orb.glb")


def build_cathedral_vault():
    """
    Monumental darkroom optical cathedral: 8 soaring ribbed stone/bronze Gothic arches
    at radius 4.8..7.2m, stepped octagonal basalt plinth below y = -2.2m, and an outer
    celestial brass astrolabe gallery ring framing the optical table in depth.
    """
    sc = GlbScene()
    m_basalt = sc.add_material("cathedral_basalt", (0.14, 0.12, 0.18, 1.0), metallic=0.25, roughness=0.68)
    m_bronze = sc.add_material("cathedral_bronze", (0.58, 0.36, 0.22, 1.0), metallic=0.88, roughness=0.34)
    m_brass = sc.add_material("cathedral_brass", (0.88, 0.68, 0.36, 1.0), metallic=0.94, roughness=0.22)

    b_stone = MeshBuilder()
    b_bronze = MeshBuilder()
    b_brass = MeshBuilder()

    # Stepped octagonal basalt gallery rim around floor at y = -2.2 (outer->inner top so normals point +Y!)
    gallery_prof = [
        (6.9, -2.22),
        (6.4, -1.72),
        (5.4, -1.72),
        (4.9, -2.05),
        (4.3, -2.05),
        (3.8, -2.22),
    ]
    p, idx, uv = make_lathe(gallery_prof, segments=8, uv_u_scale=8.0)
    b_stone.add_mesh(p, idx, uv, flat=True)

    # 8 soaring Gothic-Venetian columns + pointed vault ribs curving outward & overhead
    for i in range(8):
        ang = i * math.pi / 4.0 + math.pi / 8.0
        ca, sa = math.cos(ang), math.sin(ang)
        r_col = 5.6
        # Column plinth
        pp, ip, uvp = make_beveled_prism(sides=8, radius=0.44, height=0.65, bevel=0.06)
        pp = transform_pts(pp, rot=rot_y(ang), translate=[ca * r_col, -1.85, sa * r_col])
        b_stone.add_mesh(pp, ip, uvp, flat=True)
        # Fluted vertical shaft
        col_spine = [[ca * r_col, -1.6, sa * r_col], [ca * r_col, 2.2, sa * r_col]]
        ps, is_, uvs = make_tube(col_spine, [0.28, 0.24], radial_segs=8)
        b_stone.add_mesh(ps, is_, uvs)
        # Bronze column capital
        pc, ic, uvc = make_beveled_prism(sides=8, radius=0.36, height=0.34, bevel=0.05)
        pc = transform_pts(pc, rot=rot_y(ang), translate=[ca * r_col, 2.25, sa * r_col])
        b_bronze.add_mesh(pc, ic, uvc, flat=True)

        # Soaring curved Gothic pointed arch connecting column i to column i+1
        ang2 = ang + math.pi / 4.0
        ca2, sa2 = math.cos(ang2), math.sin(ang2)
        ang_mid = ang + math.pi / 8.0
        cm, sm = math.cos(ang_mid), math.sin(ang_mid)
        arch_pts = [
            [ca * r_col, 2.2, sa * r_col],
            [ca * 5.2 + cm * 0.4, 3.6, sa * 5.2 + sm * 0.4],
            [cm * 4.9, 4.4, sm * 4.9],
            [ca2 * 5.2 + cm * 0.4, 3.6, sa2 * 5.2 + sm * 0.4],
            [ca2 * r_col, 2.2, sa2 * r_col],
        ]
        pa, ia, uva = make_tube(arch_pts, [0.16, 0.13, 0.15, 0.13, 0.16], radial_segs=8)
        b_bronze.add_mesh(pa, ia, uva)

        # Lower radial bronze buttress strut reaching inward toward the optical table pedestal
        strut_pts = [
            [ca * r_col, -1.75, sa * r_col],
            [ca * 4.0, -1.45, sa * 4.0],
            [ca * 3.05, -0.35, sa * 3.05],
        ]
        pst, ist, uvst = make_tube(strut_pts, [0.11, 0.08, 0.06], radial_segs=8)
        b_bronze.add_mesh(pst, ist, uvst)

    # Outer brass astrolabe horizon ring suspended cleanly at y = -0.35, radius = 3.25
    # (Outside the 2.6m chamber bezel, catching warm specular candlelight!)
    pr, ir, uvr = make_torus_ring(major_r=3.35, minor_r=0.055, major_segs=64, minor_segs=8)
    pr = transform_pts(pr, translate=[0, -0.42, 0])
    b_brass.add_mesh(pr, ir, uvr)

    sc.add_part("basalt_vault", b_stone, m_basalt)
    sc.add_part("bronze_arches", b_bronze, m_bronze)
    sc.add_part("astrolabe_ring", b_brass, m_brass)
    sc.write_glb(OUT_DIR / "cathedral_vault.glb")


# =============================================================================
# 3. FIVE ARTICULATED SCULPTED 3D ENEMIES
# =============================================================================

def build_enemy_spider():
    """Capillary Spider: 8 arched articulated 3-segment legs + fluted carapace + ruby lens crest."""
    sc = GlbScene()
    m_shell = sc.add_material("spider_porcelain", (0.86, 0.88, 0.94, 1.0), metallic=0.88, roughness=0.16)
    m_copper = sc.add_material("spider_joints", (0.78, 0.42, 0.24, 1.0), metallic=0.94, roughness=0.22)
    m_eye = sc.add_material("spider_lens", (1.0, 0.22, 0.32, 1.0), metallic=0.2, roughness=0.06,
                            emissive=(1.0, 0.16, 0.28))

    b_shell = MeshBuilder()
    b_legs = MeshBuilder()
    b_eye = MeshBuilder()

    # Fluted cephalothorax (front body along +Z)
    ceph_prof = [
        (0.01, -0.18), (0.34, -0.14), (0.44, 0.04), (0.38, 0.22), (0.20, 0.30), (0.01, 0.32)
    ]
    p, idx, uv = make_lathe(ceph_prof, segments=16, r_scale_fn=lambda t: 1.0 + 0.08 * math.cos(6 * t))
    p = transform_pts(p, scale=[0.95, 0.9, 1.1], translate=[0, 0.22, 0.20])
    b_shell.add_mesh(p, idx, uv)

    # Ribbed teardrop abdomen (rear body along -Z)
    abd_prof = [
        (0.01, -0.22), (0.36, -0.16), (0.54, 0.02), (0.48, 0.24), (0.26, 0.36), (0.01, 0.40)
    ]
    p, idx, uv = make_lathe(abd_prof, segments=20, r_scale_fn=lambda t: 1.0 + 0.10 * math.cos(8 * t))
    p = transform_pts(p, scale=[0.95, 0.85, 1.32], translate=[0, 0.28, -0.40])
    b_shell.add_mesh(p, idx, uv)

    # Dorsal metallic spine ridge + glowing ruby lens crest
    p, idx, uv = make_crystal(sides=6, radius=0.18, height_top=0.26, height_bot=0.12)
    p = transform_pts(p, rot=rot_x(0.45), translate=[0, 0.46, 0.32])
    b_eye.add_mesh(p, idx, uv, flat=True)
    # Twin side eyes
    for sx in (-0.17, 0.17):
        pe, ie, uve = make_crystal(sides=6, radius=0.09, height_top=0.12, height_bot=0.06)
        pe = transform_pts(pe, rot=rot_x(0.6), translate=[sx, 0.36, 0.48])
        b_eye.add_mesh(pe, ie, uve, flat=True)

    # 8 arched articulated stiletto legs (4 per side)
    leg_angles = [-0.62, -0.20, 0.22, 0.68]
    for side in (-1, 1):
        for li, z_ang in enumerate(leg_angles):
            reach = 1.08 + (0.12 if li in (1, 2) else 0.0)
            ca = math.cos(z_ang)
            sa = math.sin(z_ang)
            p0 = [side * 0.26, 0.24, 0.18 + sa * 0.24]
            p1 = [side * (0.64 * ca + 0.18), 0.72, 0.12 + sa * 0.56]
            p2 = [side * (0.98 * ca + 0.10), 0.52, sa * 0.94]
            p3 = [side * (reach * ca), 0.0, sa * reach * 1.05]
            pl, il, uvl = make_curved_leg(p0, p1, p2, p3, r_start=0.068, r_mid=0.052, r_tip=0.016)
            b_legs.add_mesh(pl, il, uvl)

    sc.add_part("carapace", b_shell, m_shell)
    sc.add_part("legs", b_legs, m_copper)
    sc.add_part("lens_core", b_eye, m_eye)
    sc.write_glb(OUT_DIR / "enemy_spider.glb")


def build_enemy_leech():
    """Meniscus Leech: radial 12-fluted siphon shell + flared suction crown + crimson-violet core."""
    sc = GlbScene()
    m_shell = sc.add_material("leech_obsidian", (0.28, 0.16, 0.42, 1.0), metallic=0.86, roughness=0.22)
    m_rim = sc.add_material("leech_bronze", (0.86, 0.58, 0.36, 1.0), metallic=0.92, roughness=0.20)
    m_core = sc.add_material("leech_siphon_core", (1.0, 0.26, 0.72, 1.0), metallic=0.1, roughness=0.1,
                             emissive=(0.95, 0.18, 0.65))

    b_shell = MeshBuilder()
    b_rim = MeshBuilder()
    b_core = MeshBuilder()

    # 12-fluted radial siphon bell
    bell_prof = [
        (0.32, 0.0),
        (0.96, 0.03),
        (1.04, 0.14),
        (0.88, 0.34),
        (0.64, 0.52),
        (0.42, 0.60),
        (0.28, 0.48),
        (0.22, 0.24),
    ]
    p, idx, uv = make_lathe(bell_prof, segments=48, r_scale_fn=lambda t: 1.0 + 0.14 * math.cos(12 * t))
    b_shell.add_mesh(p, idx, uv)

    # 6 curved radial bronze siphon ribs arcing from skirt to crown
    for i in range(6):
        ang = i * math.pi / 3.0
        ca, sa = math.cos(ang), math.sin(ang)
        spine = [
            [ca * 1.06, 0.06, sa * 1.06],
            [ca * 0.92, 0.38, sa * 0.92],
            [ca * 0.50, 0.66, sa * 0.50],
            [ca * 0.32, 0.62, sa * 0.32],
        ]
        pr, ir, uvr = make_tube(spine, [0.055, 0.068, 0.050, 0.032], radial_segs=8)
        b_rim.add_mesh(pr, ir, uvr)

    # Flared suction crown ring + glowing siphon nucleus
    pr2, ir2, uvr2 = make_torus_ring(major_r=0.38, minor_r=0.055, major_segs=24, minor_segs=8)
    pr2 = transform_pts(pr2, translate=[0, 0.60, 0])
    b_rim.add_mesh(pr2, ir2, uvr2)

    pc, ic, uvc = make_crystal(sides=8, radius=0.32, height_top=0.45, height_bot=0.22)
    pc = transform_pts(pc, translate=[0, 0.42, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("siphon_shell", b_shell, m_shell)
    sc.add_part("siphon_ribs", b_rim, m_rim)
    sc.add_part("siphon_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_leech.glb")


def build_enemy_sentinel():
    """Prism Sentinel: nested gyroscopic gimbal rings + razor-sharp faceted prism core."""
    sc = GlbScene()
    m_brass = sc.add_material("sentinel_brass", (0.94, 0.78, 0.42, 1.0), metallic=0.96, roughness=0.16)
    m_steel = sc.add_material("sentinel_steel", (0.76, 0.84, 0.94, 1.0), metallic=0.94, roughness=0.18)
    m_prism = sc.add_material("sentinel_prism", (0.45, 0.95, 1.0, 1.0), metallic=0.1, roughness=0.05,
                              emissive=(0.35, 0.90, 1.0))

    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_core = MeshBuilder()

    # Outer chamfered brass gimbal ring + 4 cardinal trunnion pins
    p, idx, uv = make_torus_ring(major_r=0.94, minor_r=0.085, major_segs=36, minor_segs=8, bevel_aspect=1.45)
    p = transform_pts(p, translate=[0, 0.46, 0])
    b_outer.add_mesh(p, idx, uv)
    for i in range(4):
        ang = i * math.pi / 2.0
        pt, it, uvt = make_beveled_prism(sides=6, radius=0.11, height=0.22, bevel=0.025)
        pt = transform_pts(pt, rot=rot_y(ang) @ rot_z(math.pi / 2),
                           translate=[math.cos(ang) * 1.02, 0.46, math.sin(ang) * 1.02])
        b_outer.add_mesh(pt, it, uvt, flat=True)

    # Inner tilted orthogonal gimbal ring (named separately so renderer can spin it!)
    p2, idx2, uv2 = make_torus_ring(major_r=0.68, minor_r=0.068, major_segs=32, minor_segs=8)
    p2 = transform_pts(p2, rot=rot_x(math.pi * 0.34), translate=[0, 0.46, 0])
    b_inner.add_mesh(p2, idx2, uv2)

    # Elongated 6-faceted glowing prism bipyramid core
    pc, ic, uvc = make_crystal(sides=6, radius=0.40, height_top=0.68, height_bot=0.52, girdle=0.10)
    pc = transform_pts(pc, translate=[0, 0.46, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("ring_outer", b_outer, m_brass)
    sc.add_part("ring_inner", b_inner, m_steel)
    sc.add_part("prism_core", b_core, m_prism)
    sc.write_glb(OUT_DIR / "enemy_sentinel.glb")


def build_enemy_skimmer():
    """Rival Skimmer: sleek twin-hull Venetian stiletto blade catamaran."""
    sc = GlbScene()
    m_blade = sc.add_material("skimmer_silver", (0.88, 0.90, 0.96, 1.0), metallic=0.96, roughness=0.14)
    m_gold = sc.add_material("skimmer_gold", (0.95, 0.74, 0.38, 1.0), metallic=0.95, roughness=0.18)
    m_core = sc.add_material("skimmer_wake_core", (1.0, 0.35, 0.92, 1.0), metallic=0.1, roughness=0.08,
                             emissive=(0.95, 0.25, 0.88))

    b_blade = MeshBuilder()
    b_gold = MeshBuilder()
    b_core = MeshBuilder()

    # Twin razor pontoons (oriented nose toward +Z)
    for sx in (-0.42, 0.42):
        hull_spine = [
            [sx * 0.75, 0.08, -0.95],
            [sx * 1.05, 0.14, -0.25],
            [sx * 0.92, 0.12,  0.48],
            [sx * 0.32, 0.05,  1.15],
        ]
        ph, ih, uvh = make_tube(hull_spine, [0.06, 0.14, 0.11, 0.015], radial_segs=6)
        b_blade.add_mesh(ph, ih, uvh)

    # Swept central stiletto needle prow + bridged wing deck
    deck = make_beveled_bar(length=1.05, width=0.44, height=0.09, bevel=0.025)
    p, idx, uv = deck
    p = transform_pts(p, translate=[0.0, 0.24, -0.10])
    b_gold.add_mesh(p, idx, uv, flat=True)

    prow_spine = [
        [0.0, 0.24, -0.65],
        [0.0, 0.34,  0.05],
        [0.0, 0.22,  0.80],
        [0.0, 0.12,  1.32],
    ]
    pp, ip, uvp = make_tube(prow_spine, [0.09, 0.15, 0.08, 0.014], radial_segs=6)
    b_blade.add_mesh(pp, ip, uvp)

    # Swept dorsal stiletto tailfin
    fin_spine = [
        [0.0, 0.28, -0.25],
        [0.0, 0.56, -0.58],
        [0.0, 0.74, -0.92],
    ]
    pf, if_, uvf = make_tube(fin_spine, [0.065, 0.045, 0.015], radial_segs=6)
    b_gold.add_mesh(pf, if_, uvf)

    # Glowing magenta wake crystal at stern/bridge
    pc, ic, uvc = make_crystal(sides=6, radius=0.22, height_top=0.32, height_bot=0.16)
    pc = transform_pts(pc, rot=rot_x(-0.55), translate=[0.0, 0.36, -0.32])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("twin_hulls", b_blade, m_blade)
    sc.add_part("gold_bridge", b_gold, m_gold)
    sc.add_part("wake_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_skimmer.glb")


def build_enemy_mite():
    """Thermal Mite: spiked magma crystal beetle with obsidian armor plates & glowing ember spines."""
    sc = GlbScene()
    m_armor = sc.add_material("mite_obsidian", (0.20, 0.14, 0.16, 1.0), metallic=0.84, roughness=0.26)
    m_copper = sc.add_material("mite_bronze", (0.76, 0.38, 0.20, 1.0), metallic=0.92, roughness=0.24)
    m_magma = sc.add_material("mite_magma", (1.0, 0.44, 0.10, 1.0), metallic=0.1, roughness=0.12,
                              emissive=(1.0, 0.36, 0.06))

    b_armor = MeshBuilder()
    b_legs = MeshBuilder()
    b_magma = MeshBuilder()

    # Segmented beetle carapace dome
    shell_prof = [
        (0.01, 0.02), (0.68, 0.06), (0.82, 0.22), (0.68, 0.46), (0.36, 0.60), (0.01, 0.64)
    ]
    p, idx, uv = make_lathe(shell_prof, segments=12, r_scale_fn=lambda t: 1.0 + 0.08 * math.cos(6 * t))
    p = transform_pts(p, scale=[0.92, 0.9, 1.15])
    b_armor.add_mesh(p, idx, uv, flat=True)

    # 7 protruding incandescent magma crystal dorsal spines
    spine_specs = [
        (0.0, 0.62, 0.0, 0.24, 0.48, 0.0, 0.0),
        (0.38, 0.44, 0.28, 0.16, 0.38, 0.35, -0.42),
        (-0.38, 0.44, 0.28, 0.16, 0.38, 0.35, 0.42),
        (0.42, 0.42, -0.24, 0.16, 0.40, -0.35, -0.45),
        (-0.42, 0.42, -0.24, 0.16, 0.40, -0.35, 0.45),
        (0.0, 0.42, -0.58, 0.18, 0.44, -0.55, 0.0),
        (0.0, 0.44, 0.56, 0.15, 0.34, 0.55, 0.0),
    ]
    for x, y, z, r, h, rx, rz in spine_specs:
        pc, ic, uvc = make_crystal(sides=5, radius=r, height_top=h, height_bot=0.14)
        pc = transform_pts(pc, rot=rot_x(rx) @ rot_z(rz), translate=[x, y, z])
        b_magma.add_mesh(pc, ic, uvc, flat=True)

    # Twin forward pincer mandibles + 6 short armored beetle legs
    for sx in (-1, 1):
        mand = [[sx * 0.26, 0.18, 0.68], [sx * 0.42, 0.16, 0.98], [sx * 0.16, 0.12, 1.18]]
        pm, im, uvm = make_tube(mand, [0.08, 0.06, 0.018], radial_segs=6)
        b_legs.add_mesh(pm, im, uvm)
        for lz in (-0.36, 0.04, 0.42):
            pl, il, uvl = make_curved_leg(
                [sx * 0.52, 0.20, lz],
                [sx * 0.85, 0.42, lz * 1.15],
                [sx * 1.02, 0.26, lz * 1.3],
                [sx * 1.06, 0.0, lz * 1.38],
                r_start=0.072, r_mid=0.055, r_tip=0.020, steps=10
            )
            b_legs.add_mesh(pl, il, uvl)

    sc.add_part("carapace", b_armor, m_armor)
    sc.add_part("legs", b_legs, m_copper)
    sc.add_part("magma_spines", b_magma, m_magma)
    sc.write_glb(OUT_DIR / "enemy_mite.glb")


# =============================================================================
# 4. FIVE COLOSSAL BOSSES
# =============================================================================

def build_boss_broodmother():
    """Act 1 Boss — The Capillary Broodmother: Colossal Mercury-Porcelain Arachnid Matriarch."""
    sc = GlbScene()
    m_porc = sc.add_material("boss_porcelain", (0.90, 0.92, 0.96, 1.0), metallic=0.88, roughness=0.14)
    m_copper = sc.add_material("boss_copper", (0.84, 0.48, 0.26, 1.0), metallic=0.94, roughness=0.20)
    m_core = sc.add_material("boss_core_glow", (1.0, 0.22, 0.36, 1.0), metallic=0.15, roughness=0.08,
                             emissive=(1.0, 0.18, 0.32))

    b_body = MeshBuilder()
    b_legs = MeshBuilder()
    b_core = MeshBuilder()

    # Vaulted scalloped porcelain matriarch abdomen with filigree crest
    abd_prof = [
        (0.01, -0.18), (0.56, -0.10), (0.86, 0.14), (0.82, 0.50), (0.52, 0.78), (0.18, 0.88), (0.01, 0.90)
    ]
    p, idx, uv = make_lathe(abd_prof, segments=32, r_scale_fn=lambda t: 1.0 + 0.12 * math.cos(10 * t))
    p = transform_pts(p, scale=[1.0, 0.92, 1.25], translate=[0, 0.38, -0.45])
    b_body.add_mesh(p, idx, uv)

    # Armored forward thorax + crowned brow
    th_prof = [(0.01, -0.14), (0.48, -0.06), (0.62, 0.16), (0.50, 0.42), (0.24, 0.52), (0.01, 0.54)]
    p, idx, uv = make_lathe(th_prof, segments=24, r_scale_fn=lambda t: 1.0 + 0.08 * math.cos(8 * t))
    p = transform_pts(p, translate=[0, 0.34, 0.42])
    b_body.add_mesh(p, idx, uv)

    # Crowned copper halo ring framing her thorax
    pr, ir, uvr = make_torus_ring(major_r=0.72, minor_r=0.055, major_segs=36, minor_segs=8)
    pr = transform_pts(pr, rot=rot_x(0.25), translate=[0, 0.72, -0.10])
    b_legs.add_mesh(pr, ir, uvr)

    # 5 glowing ruby optical eyes + dorsal core crystal
    for ex, ey, ez, er in [
        (0.0, 0.64, 0.76, 0.18),
        (-0.24, 0.58, 0.70, 0.11),
        (0.24, 0.58, 0.70, 0.11),
        (-0.40, 0.50, 0.58, 0.08),
        (0.40, 0.50, 0.58, 0.08),
    ]:
        pe, ie, uve = make_crystal(sides=6, radius=er, height_top=er * 1.4, height_bot=er * 0.8)
        pe = transform_pts(pe, rot=rot_x(0.7), translate=[ex, ey, ez])
        b_core.add_mesh(pe, ie, uve, flat=True)
    pc, ic, uvc = make_crystal(sides=8, radius=0.34, height_top=0.52, height_bot=0.24)
    pc = transform_pts(pc, translate=[0, 1.05, -0.45])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    # 8 colossal sweeping hydraulic porcelain-and-copper legs + twin chelicerae
    for side in (-1, 1):
        # Chelicera fang
        fang = [[side * 0.24, 0.34, 0.78], [side * 0.42, 0.26, 1.15], [side * 0.18, 0.10, 1.32]]
        pf, if_, uvf = make_tube(fang, [0.10, 0.07, 0.02], radial_segs=8)
        b_legs.add_mesh(pf, if_, uvf)

        for li, z_ang in enumerate([-0.68, -0.24, 0.22, 0.68]):
            reach = 1.65 + (0.18 if li in (1, 2) else 0.0)
            ca, sa = math.cos(z_ang), math.sin(z_ang)
            pl, il, uvl = make_curved_leg(
                [side * 0.42, 0.44, 0.22 + sa * 0.35],
                [side * (1.05 * ca + 0.22), 1.25, 0.15 + sa * 0.80],
                [side * (1.48 * ca + 0.12), 0.78, sa * 1.32],
                [side * (reach * ca), 0.0, sa * reach],
                r_start=0.105, r_mid=0.082, r_tip=0.024, steps=18
            )
            b_legs.add_mesh(pl, il, uvl)

    sc.add_part("body", b_body, m_porc)
    sc.add_part("legs", b_legs, m_copper)
    sc.add_part("core", b_core, m_core)
    sc.write_glb(OUT_DIR / "boss_broodmother.glb")


def build_boss_helios():
    """Act 2 Boss — Helios Refract: Orbiting Brass Kaleidoscope & Solar Aperture."""
    sc = GlbScene()
    m_brass = sc.add_material("helios_brass", (0.96, 0.78, 0.38, 1.0), metallic=0.96, roughness=0.15)
    m_copper = sc.add_material("helios_copper", (0.82, 0.46, 0.24, 1.0), metallic=0.92, roughness=0.22)
    m_sun = sc.add_material("helios_sun_core", (1.0, 0.94, 0.56, 1.0), metallic=0.1, roughness=0.05,
                            emissive=(1.0, 0.84, 0.28))

    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_core = MeshBuilder()

    # Outer horizontal solar astrolabe ring + 12 sculpted sun-ray prism blades
    p, idx, uv = make_torus_ring(major_r=1.32, minor_r=0.095, major_segs=48, minor_segs=8, bevel_aspect=1.4)
    p = transform_pts(p, translate=[0, 0.75, 0])
    b_outer.add_mesh(p, idx, uv)
    for i in range(12):
        ang = i * math.pi / 6.0
        ray_len = 0.56 if i % 2 == 0 else 0.36
        pr, ir, uvr = make_beveled_bar(length=ray_len, width=0.13, height=0.06, bevel=0.015, taper=0.72)
        r_center = 1.38 + ray_len * 0.42
        pr = transform_pts(pr, rot=rot_y(-ang), translate=[math.cos(ang) * r_center, 0.75, math.sin(ang) * r_center])
        b_outer.add_mesh(pr, ir, uvr, flat=True)

    # Two nested counter-tilted kaleidoscope gimbal rings
    r1, i1, uv1 = make_torus_ring(major_r=1.02, minor_r=0.075, major_segs=40, minor_segs=8)
    r1 = transform_pts(r1, rot=rot_x(0.65) @ rot_z(0.35), translate=[0, 0.75, 0])
    b_inner.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=0.80, minor_r=0.065, major_segs=36, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(-0.78) @ rot_z(-0.42), translate=[0, 0.75, 0])
    b_inner.add_mesh(r2, i2, uv2)

    # Blazing solar diamond core + 6 orbital prism facets
    pc, ic, uvc = make_crystal(sides=10, radius=0.54, height_top=0.76, height_bot=0.66, girdle=0.16)
    pc = transform_pts(pc, translate=[0, 0.75, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)
    for i in range(6):
        ang = i * math.pi / 3.0
        pf, if_, uvf = make_crystal(sides=4, radius=0.16, height_top=0.34, height_bot=0.22)
        pf = transform_pts(pf, rot=rot_y(ang) @ rot_z(0.45),
                           translate=[math.cos(ang) * 0.88, 0.75, math.sin(ang) * 0.88])
        b_core.add_mesh(pf, if_, uvf, flat=True)

    sc.add_part("ring_outer", b_outer, m_brass)
    sc.add_part("ring_inner", b_inner, m_copper)
    sc.add_part("core", b_core, m_sun)
    sc.write_glb(OUT_DIR / "boss_helios.glb")


def build_boss_lung():
    """Act 3 Boss — The Glassblower's Lung: Molten Bellows Kiln Construct."""
    sc = GlbScene()
    m_iron = sc.add_material("lung_iron", (0.26, 0.22, 0.28, 1.0), metallic=0.88, roughness=0.32)
    m_copper = sc.add_material("lung_copper", (0.86, 0.50, 0.26, 1.0), metallic=0.94, roughness=0.22)
    m_kiln = sc.add_material("lung_molten", (1.0, 0.42, 0.10, 1.0), metallic=0.1, roughness=0.10,
                             emissive=(1.0, 0.36, 0.08))

    b_iron = MeshBuilder()
    b_copper = MeshBuilder()
    b_kiln = MeshBuilder()

    # Central pleated glassblower's bellows drum (accordion ribs!)
    drum_prof = [
        (0.01, 0.0), (0.76, 0.04), (0.94, 0.18), (0.78, 0.32),
        (0.98, 0.48), (0.80, 0.64), (0.96, 0.80), (0.76, 0.96),
        (0.58, 1.12), (0.34, 1.18), (0.01, 1.18)
    ]
    p, idx, uv = make_lathe(drum_prof, segments=32)
    b_copper.add_mesh(p, idx, uv)

    # 3 heavy riveted iron furnace hoops + 8 vertical grate bars
    for hy in (0.18, 0.50, 0.82):
        pr, ir, uvr = make_torus_ring(major_r=0.98, minor_r=0.052, major_segs=32, minor_segs=8)
        pr = transform_pts(pr, translate=[0, hy, 0])
        b_iron.add_mesh(pr, ir, uvr)

    # 4 flared brass/iron exhaust bellows nozzles at 90 degrees + twin side bellows lungs
    for i in range(4):
        ang = i * math.pi / 2.0 + math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        noz_spine = [
            [ca * 0.78, 0.55, sa * 0.78],
            [ca * 1.18, 0.62, sa * 1.18],
            [ca * 1.45, 0.40, sa * 1.45],
        ]
        pn, in_, uvn = make_tube(noz_spine, [0.22, 0.16, 0.24], radial_segs=10)
        b_iron.add_mesh(pn, in_, uvn)
        # Glowing molten exhaust ring inside each nozzle
        pk, ik, uvk = make_crystal(sides=6, radius=0.18, height_top=0.28, height_bot=0.16)
        pk = transform_pts(pk, rot=rot_y(-ang) @ rot_z(-1.1), translate=[ca * 1.40, 0.44, sa * 1.40])
        b_kiln.add_mesh(pk, ik, uvk, flat=True)

    # Blazing furnace crown core erupting out the top flue
    pc, ic, uvc = make_crystal(sides=8, radius=0.46, height_top=0.68, height_bot=0.25)
    pc = transform_pts(pc, translate=[0, 1.18, 0])
    b_kiln.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("furnace_iron", b_iron, m_iron)
    sc.add_part("bellows_copper", b_copper, m_copper)
    sc.add_part("core", b_kiln, m_kiln)
    sc.write_glb(OUT_DIR / "boss_lung.glb")


def build_boss_sovereign():
    """Act 4 Boss — The Rival Sovereign: Mirror-Blade Alchemist Duelist."""
    sc = GlbScene()
    m_mirror = sc.add_material("sov_mirror", (0.92, 0.94, 0.98, 1.0), metallic=0.98, roughness=0.08)
    m_gold = sc.add_material("sov_gold", (0.96, 0.78, 0.36, 1.0), metallic=0.96, roughness=0.16)
    m_core = sc.add_material("sov_amethyst", (0.98, 0.38, 0.96, 1.0), metallic=0.15, roughness=0.06,
                             emissive=(0.95, 0.28, 0.92))

    b_blades = MeshBuilder()
    b_gold = MeshBuilder()
    b_core = MeshBuilder()

    # Regal collared Venetian mask torso spire
    torso_prof = [
        (0.01, 0.05), (0.38, 0.14), (0.58, 0.46), (0.44, 0.88), (0.56, 1.12), (0.34, 1.32), (0.01, 1.42)
    ]
    p, idx, uv = make_lathe(torso_prof, segments=12, r_scale_fn=lambda t: 1.0 + 0.14 * math.cos(4 * t))
    b_mirror_pts = p
    b_blades.add_mesh(b_mirror_pts, idx, uv, flat=True)

    # 4 sweeping twin-edged mirror foil blades radiating in an X-formation
    for i in range(4):
        ang = i * math.pi / 2.0 + math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        blade_spine = [
            [ca * 0.45, 0.56, sa * 0.45],
            [ca * 1.05, 0.74, sa * 1.05],
            [ca * 1.52, 0.44, sa * 1.52],
            [ca * 1.72, 0.12, sa * 1.72],
        ]
        pb, ib, uvb = make_tube(blade_spine, [0.12, 0.14, 0.08, 0.015], radial_segs=6)
        b_blades.add_mesh(pb, ib, uvb)

        # Gold hilt guard bar
        pg, ig, uvg = make_beveled_bar(length=0.42, width=0.10, height=0.07, bevel=0.015)
        pg = transform_pts(pg, rot=rot_y(-ang + math.pi / 2), translate=[ca * 0.72, 0.64, sa * 0.72])
        b_gold.add_mesh(pg, ig, uvg, flat=True)

    # Halo crown ring tilted behind the Sovereign's visor
    pr, ir, uvr = make_torus_ring(major_r=0.92, minor_r=0.055, major_segs=36, minor_segs=8)
    pr = transform_pts(pr, rot=rot_x(0.45), translate=[0, 1.08, 0])
    b_gold.add_mesh(pr, ir, uvr)

    # Glowing sternum prism & crown crystal
    pc, ic, uvc = make_crystal(sides=6, radius=0.34, height_top=0.58, height_bot=0.34)
    pc = transform_pts(pc, translate=[0, 0.74, 0.34])
    b_core.add_mesh(pc, ic, uvc, flat=True)
    pc2, ic2, uvc2 = make_crystal(sides=6, radius=0.22, height_top=0.45, height_bot=0.20)
    pc2 = transform_pts(pc2, translate=[0, 1.48, 0.0])
    b_core.add_mesh(pc2, ic2, uvc2, flat=True)

    sc.add_part("ring_outer", b_blades, m_mirror)
    sc.add_part("ring_inner", b_gold, m_gold)
    sc.add_part("core", b_core, m_core)
    sc.write_glb(OUT_DIR / "boss_sovereign.glb")


def build_boss_absolute_zero():
    """Act 5 Final Boss — NEWTON BLACK: Absolute Zero Singularity Engine."""
    sc = GlbScene()
    m_void = sc.add_material("zero_obsidian", (0.04, 0.03, 0.07, 1.0), metallic=0.96, roughness=0.08)
    m_plat = sc.add_material("zero_platinum", (0.86, 0.88, 0.96, 1.0), metallic=0.98, roughness=0.14)
    m_halo = sc.add_material("zero_uv_halo", (0.82, 0.64, 1.0, 1.0), metallic=0.1, roughness=0.05,
                             emissive=(0.88, 0.56, 1.0))

    b_void = MeshBuilder()
    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_halo = MeshBuilder()

    # Central faceted obsidian singularity crystal
    pc, ic, uvc = make_crystal(sides=12, radius=0.68, height_top=0.88, height_bot=0.72, girdle=0.22)
    pc = transform_pts(pc, translate=[0, 0.85, 0])
    b_void.add_mesh(pc, ic, uvc, flat=True)

    # 8 cantilevered obsidian cathedral obelisk spires pointing radially inward
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        spire, is_, uvs = make_crystal(sides=4, radius=0.18, height_top=0.76, height_bot=0.22)
        spire = transform_pts(spire, rot=rot_y(-ang) @ rot_z(1.18),
                              translate=[ca * 1.48, 0.72, sa * 1.48])
        b_void.add_mesh(spire, is_, uvs, flat=True)

    # 3 nested event-horizon platinum/ultraviolet corona rings
    r1, i1, uv1 = make_torus_ring(major_r=1.54, minor_r=0.068, major_segs=48, minor_segs=8, bevel_aspect=1.5)
    r1 = transform_pts(r1, translate=[0, 0.82, 0])
    b_outer.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=1.18, minor_r=0.058, major_segs=42, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(0.85) @ rot_z(0.32), translate=[0, 0.85, 0])
    b_inner.add_mesh(r2, i2, uv2)

    r3, i3, uv3 = make_torus_ring(major_r=0.96, minor_r=0.048, major_segs=40, minor_segs=8)
    r3 = transform_pts(r3, rot=rot_x(-0.75) @ rot_z(-0.55), translate=[0, 0.85, 0])
    b_halo.add_mesh(r3, i3, uv3)

    # Incandescent white-violet crown halo & equatorial interference ring
    rh, ih, uvh = make_torus_ring(major_r=1.32, minor_r=0.028, major_segs=48, minor_segs=8)
    rh = transform_pts(rh, translate=[0, 0.82, 0])
    b_halo.add_mesh(rh, ih, uvh)

    sc.add_part("singularity", b_void, m_void)
    sc.add_part("ring_outer", b_outer, m_plat)
    sc.add_part("ring_inner", b_inner, m_plat)
    sc.add_part("core", b_halo, m_halo)
    sc.write_glb(OUT_DIR / "boss_absolute_zero.glb")


# =============================================================================
# Build All & Binary Verification
# =============================================================================

BUILDERS = [
    ("chamber_circle.glb", build_chamber_circle),
    ("chamber_hex.glb", build_chamber_hex),
    ("chamber_crown.glb", build_chamber_crown),
    ("chamber_split.glb", build_chamber_split),
    ("chamber_catenoid.glb", build_chamber_catenoid),
    ("chamber_crucible.glb", build_chamber_crucible),
    ("tension_pin.glb", build_tension_pin),
    ("cathedral_vault.glb", build_cathedral_vault),
    ("rotating_arm.glb", build_rotating_arm),
    ("dew_orb.glb", build_dew_orb),
    ("enemy_spider.glb", build_enemy_spider),
    ("enemy_leech.glb", build_enemy_leech),
    ("enemy_sentinel.glb", build_enemy_sentinel),
    ("enemy_skimmer.glb", build_enemy_skimmer),
    ("enemy_mite.glb", build_enemy_mite),
    ("boss_broodmother.glb", build_boss_broodmother),
    ("boss_helios.glb", build_boss_helios),
    ("boss_lung.glb", build_boss_lung),
    ("boss_sovereign.glb", build_boss_sovereign),
    ("boss_absolute_zero.glb", build_boss_absolute_zero),
]


def verify_glb(path: Path):
    data = path.read_bytes()
    assert len(data) > 100, f"{path.name}: too small ({len(data)} bytes)"
    magic, version, total_len = struct.unpack("<4sII", data[:12])
    assert magic == b"glTF", f"{path.name}: invalid magic {magic!r}"
    assert version == 2, f"{path.name}: invalid version {version}"
    assert total_len == len(data), f"{path.name}: length mismatch {total_len} != {len(data)}"
    json_len, json_type = struct.unpack("<II", data[12:20])
    assert json_type == 0x4E4F534A, f"{path.name}: invalid JSON chunk type"
    meta = json.loads(data[20:20 + json_len].decode("utf-8"))
    tri_count = 0
    for m in meta["meshes"]:
        for prim in m["primitives"]:
            acc = meta["accessors"][prim["indices"]]
            tri_count += acc["count"] // 3
    assert tri_count > 0, f"{path.name}: 0 triangles"
    return len(data), len(meta["nodes"]), len(meta["materials"]), tri_count


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Building {len(BUILDERS)} sculpted PBR .glb assets into {OUT_DIR} ...")
    total_bytes = 0
    total_tris = 0
    for fname, fn in BUILDERS:
        fn()
        size, nodes, mats, tris = verify_glb(OUT_DIR / fname)
        total_bytes += size
        total_tris += tris
        print(f"  [OK] {fname:<26s} {size/1024:6.1f} KB | {nodes:2d} nodes | {mats} mats | {tris:5d} tris")
    print(f"\nVerified all {len(BUILDERS)} GLB files cleanly! Total: {total_bytes/1024:.1f} KB, {total_tris} triangles.")


if __name__ == "__main__":
    main()
