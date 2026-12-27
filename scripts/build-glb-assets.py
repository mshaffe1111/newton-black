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
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=72, closed_profile=True, uv_u_scale=2.0)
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
                            y_fn=y_crown, r_scale_fn=r_crown, uv_u_scale=2.0)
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
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=72, closed_profile=True, uv_u_scale=2.0)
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

    # True 3D hyperbolic saddle curvature: y(theta) = 0.145 * cos(2 * theta)
    # Note: in world space x^2 - z^2 = r^2 * cos(2 * theta)!
    def y_saddle(theta):
        return 0.145 * math.cos(2.0 * theta)

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=80, closed_profile=True, y_fn=y_saddle, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    # Lower hourglass base ring + 8 curved hyperbolic strut ribs connecting saddle bezel to flat optical table
    base_prof = [(1.02, -0.34), (1.14, -0.34), (1.16, -0.28), (1.04, -0.28)]
    p, idx, uv = make_lathe(base_prof, segments=64, closed_profile=True, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    b_brass = MeshBuilder()
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        yt = y_saddle(ang) - 0.04
        spine = [
            [ca * 1.11, -0.29, sa * 1.11],
            [ca * 0.99, -0.17 + yt * 0.35, sa * 0.99],
            [ca * 1.12, yt, sa * 1.12],
        ]
        p, idx, uv = make_tube(spine, [0.028, 0.021, 0.028], radial_segs=8)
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
    p, idx, uv = make_lathe(crucible_prof, segments=72, closed_profile=True, uv_u_scale=2.0)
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
    Sunken darkroom optical observatory gallery cleanly BELOW the suspended copper chamber
    (y = -1.6 to -3.5). ZERO high overhead pipes/arches/struts behind the HUD!
    Uses seamless 32-sided terraced basalt masonry so basalt_albedo + basalt_normal wrap
    smoothly into exponential darkroom fog with zero polygonal black cutout gaps.
    """
    sc = GlbScene()
    m_basalt = sc.add_material("cathedral_basalt", (0.045, 0.036, 0.075, 1.0), metallic=0.15, roughness=0.85)
    m_bronze = sc.add_material("cathedral_bronze", (0.28, 0.17, 0.11, 1.0), metallic=0.85, roughness=0.34)
    m_brass = sc.add_material("cathedral_brass", (0.64, 0.44, 0.22, 1.0), metallic=0.92, roughness=0.26)

    b_stone = MeshBuilder()
    b_bronze = MeshBuilder()
    b_brass = MeshBuilder()

    # Wide seamless sunken circular basalt observatory gallery well (y = -1.62 down to -3.50)
    # Outer skirt drops gently down to -3.50 at r = 12.5 so NO edge seam or black cutout gap ever shows!
    gallery_prof = [
        (12.50, -3.50),
        (10.80, -2.35),
        (8.60,  -1.64),
        (7.10,  -1.64),
        (6.85,  -1.84),
        (5.55,  -1.84),
        (5.30,  -2.06),
        (4.25,  -2.06),
        (3.85,  -2.24),
        (3.55,  -2.24),
    ]
    p, idx, uv = make_lathe(gallery_prof, segments=32, uv_u_scale=8.0)
    b_stone.add_mesh(p, idx, uv, flat=False)

    # 8 low-slung cantilevered dark-bronze observatory plinths & floor ribs strictly BELOW y = -1.15
    for i in range(8):
        ang = i * math.pi / 4.0 + math.pi / 8.0
        ca, sa = math.cos(ang), math.sin(ang)

        # Low terraced stone pedestal buttress tucked below the gallery rim
        pp, ip, uvp = make_beveled_prism(sides=8, radius=0.36, height=0.42, bevel=0.05)
        pp = transform_pts(pp, rot=rot_y(ang), translate=[ca * 5.85, -1.78, sa * 5.85])
        b_stone.add_mesh(pp, ip, uvp, flat=True)

        # Low bronze radial floor rib sweeping inward beneath the suspended optical ring
        strut_pts = [
            [ca * 5.80, -1.68, sa * 5.80],
            [ca * 4.55, -1.72, sa * 4.55],
            [ca * 3.55, -1.24, sa * 3.55],
        ]
        pst, ist, uvst = make_tube(strut_pts, [0.095, 0.072, 0.055], radial_segs=8)
        b_bronze.add_mesh(pst, ist, uvst)

        # Recessed bronze compass boss on each gallery plinth
        pb, ib, uvb = make_beveled_prism(sides=6, radius=0.16, height=0.10, bevel=0.02)
        pb = transform_pts(pb, rot=rot_y(ang), translate=[ca * 5.85, -1.56, sa * 5.85])
        b_bronze.add_mesh(pb, ib, uvb, flat=True)

    # Lower machined horological brass astrolabe horizon ring cleanly below chamber at y = -1.22, r = 3.50
    pr, ir, uvr = make_torus_ring(major_r=3.50, minor_r=0.048, major_segs=64, minor_segs=8, bevel_aspect=1.35)
    pr = transform_pts(pr, translate=[0, -1.22, 0])
    b_brass.add_mesh(pr, ir, uvr)

    # Secondary wider graduated gallery trim ring embedded along the upper stone step at y = -1.63, r = 7.05
    pr2, ir2, uvr2 = make_torus_ring(major_r=7.05, minor_r=0.042, major_segs=64, minor_segs=8)
    pr2 = transform_pts(pr2, translate=[0, -1.63, 0])
    b_bronze.add_mesh(pr2, ir2, uvr2)

    sc.add_part("basalt_vault", b_stone, m_basalt)
    sc.add_part("bronze_arches", b_bronze, m_bronze)
    sc.add_part("astrolabe_ring", b_brass, m_brass)
    sc.write_glb(OUT_DIR / "cathedral_vault.glb")


# =============================================================================
# 3. FIVE ARTICULATED SCULPTED 3D ENEMIES (DARK OBSIDIAN / BRONZE SILHOUETTES)
# =============================================================================

def build_enemy_spider():
    """Capillary Spider: blackened-obsidian segmented carapace + patinated-bronze articulated legs + crimson ruby optics."""
    sc = GlbScene()
    m_shell = sc.add_material("spider_obsidian", (0.075, 0.055, 0.105, 1.0), metallic=0.86, roughness=0.22)
    m_bronze = sc.add_material("spider_bronze", (0.34, 0.21, 0.13, 1.0), metallic=0.90, roughness=0.24)
    m_eye = sc.add_material("spider_lens", (1.0, 0.22, 0.36, 1.0), metallic=0.15, roughness=0.06,
                            emissive=(1.0, 0.16, 0.28))

    b_shell = MeshBuilder()
    b_legs = MeshBuilder()
    b_eye = MeshBuilder()

    # Angular faceted cephalothorax (front body along +Z)
    ceph_prof = [
        (0.01, -0.14), (0.36, -0.10), (0.46, 0.08), (0.34, 0.24), (0.16, 0.32), (0.01, 0.34)
    ]
    p, idx, uv = make_lathe(ceph_prof, segments=12, r_scale_fn=lambda t: 1.0 + 0.12 * math.cos(6 * t))
    p = transform_pts(p, scale=[0.95, 0.90, 1.15], translate=[0, 0.22, 0.24])
    b_shell.add_mesh(p, idx, uv, flat=True)

    # 3 overlapping armored obsidian abdomen plates (tapered horological tergites along -Z)
    for k, (zc, scx, scy, scz) in enumerate([
        (-0.18, 0.92, 0.85, 0.60),
        (-0.46, 1.05, 0.96, 0.72),
        (-0.76, 0.72, 0.72, 0.65),
    ]):
        plate_prof = [
            (0.01, -0.14), (0.42, -0.08), (0.54, 0.08), (0.44, 0.28), (0.20, 0.38), (0.01, 0.40)
        ]
        pp, ip, uvp = make_lathe(plate_prof, segments=12, r_scale_fn=lambda t: 1.0 + 0.14 * math.cos(6 * t))
        pp = transform_pts(pp, rot=rot_x(-0.14 * k), scale=[scx, scy, scz], translate=[0, 0.26 + 0.03 * (1 - abs(k - 1)), zc])
        b_shell.add_mesh(pp, ip, uvp, flat=True)

    # Dorsal bronze spine keel + glowing crimson ruby optic cluster
    keel, ik, uvk = make_beveled_bar(length=0.78, width=0.10, height=0.14, bevel=0.022, taper=0.35)
    keel = transform_pts(keel, rot=rot_y(math.pi / 2), translate=[0, 0.56, -0.34])
    b_legs.add_mesh(keel, ik, uvk, flat=True)

    p, idx, uv = make_crystal(sides=6, radius=0.19, height_top=0.28, height_bot=0.12)
    p = transform_pts(p, rot=rot_x(0.45), translate=[0, 0.44, 0.40])
    b_eye.add_mesh(p, idx, uv, flat=True)
    for sx in (-0.18, 0.18):
        pe, ie, uve = make_crystal(sides=6, radius=0.10, height_top=0.15, height_bot=0.06)
        pe = transform_pts(pe, rot=rot_x(0.62), translate=[sx, 0.36, 0.52])
        b_eye.add_mesh(pe, ie, uve, flat=True)

    # 8 arched articulated patinated-bronze stiletto legs + twin sharp pincers
    leg_angles = [-0.64, -0.20, 0.22, 0.68]
    for side in (-1, 1):
        fang = [[side * 0.16, 0.22, 0.56], [side * 0.26, 0.18, 0.80], [side * 0.10, 0.08, 0.94]]
        pf, if_, uvf = make_tube(fang, [0.065, 0.048, 0.014], radial_segs=6)
        b_legs.add_mesh(pf, if_, uvf)

        for li, z_ang in enumerate(leg_angles):
            reach = 1.14 + (0.14 if li in (1, 2) else 0.0)
            ca = math.cos(z_ang)
            sa = math.sin(z_ang)
            p0 = [side * 0.26, 0.24, 0.18 + sa * 0.24]
            p1 = [side * (0.68 * ca + 0.18), 0.78, 0.12 + sa * 0.56]
            p2 = [side * (1.04 * ca + 0.10), 0.52, sa * 0.96]
            p3 = [side * (reach * ca), 0.0, sa * reach * 1.06]
            pl, il, uvl = make_curved_leg(p0, p1, p2, p3, r_start=0.072, r_mid=0.056, r_tip=0.015)
            b_legs.add_mesh(pl, il, uvl)

    sc.add_part("carapace", b_shell, m_shell)
    sc.add_part("legs", b_legs, m_bronze)
    sc.add_part("lens_core", b_eye, m_eye)
    sc.write_glb(OUT_DIR / "enemy_spider.glb")


def build_enemy_leech():
    """Meniscus Leech: deep obsidian 12-fluted siphon bell + patinated bronze ribs + electric-violet core."""
    sc = GlbScene()
    m_shell = sc.add_material("leech_obsidian", (0.085, 0.052, 0.135, 1.0), metallic=0.86, roughness=0.22)
    m_rim = sc.add_material("leech_bronze", (0.36, 0.22, 0.14, 1.0), metallic=0.90, roughness=0.24)
    m_core = sc.add_material("leech_siphon_core", (0.76, 0.34, 1.0, 1.0), metallic=0.1, roughness=0.08,
                             emissive=(0.72, 0.28, 1.0))

    b_shell = MeshBuilder()
    b_rim = MeshBuilder()
    b_core = MeshBuilder()

    # 12-fluted radial dark-obsidian siphon bell
    bell_prof = [
        (0.30, 0.0),
        (0.98, 0.04),
        (1.06, 0.16),
        (0.88, 0.36),
        (0.62, 0.54),
        (0.42, 0.64),
        (0.26, 0.50),
        (0.20, 0.24),
    ]
    p, idx, uv = make_lathe(bell_prof, segments=48, r_scale_fn=lambda t: 1.0 + 0.16 * math.cos(12 * t))
    b_shell.add_mesh(p, idx, uv)

    # 6 curved radial bronze siphon ribs arcing from skirt to crown with sharp claw tips
    for i in range(6):
        ang = i * math.pi / 3.0
        ca, sa = math.cos(ang), math.sin(ang)
        spine = [
            [ca * 1.12, 0.04, sa * 1.12],
            [ca * 0.94, 0.42, sa * 0.94],
            [ca * 0.50, 0.72, sa * 0.50],
            [ca * 0.30, 0.64, sa * 0.30],
        ]
        pr, ir, uvr = make_tube(spine, [0.052, 0.072, 0.052, 0.032], radial_segs=8)
        b_rim.add_mesh(pr, ir, uvr)

    pr2, ir2, uvr2 = make_torus_ring(major_r=0.38, minor_r=0.058, major_segs=24, minor_segs=8)
    pr2 = transform_pts(pr2, translate=[0, 0.64, 0])
    b_rim.add_mesh(pr2, ir2, uvr2)

    pc, ic, uvc = make_crystal(sides=8, radius=0.34, height_top=0.52, height_bot=0.22)
    pc = transform_pts(pc, translate=[0, 0.46, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("siphon_shell", b_shell, m_shell)
    sc.add_part("siphon_ribs", b_rim, m_rim)
    sc.add_part("siphon_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_leech.glb")


def build_enemy_sentinel():
    """Prism Sentinel: blackened-bronze & dark-mercury gyroscopic gimbal rings + molten-gold prism core."""
    sc = GlbScene()
    m_bronze = sc.add_material("sentinel_bronze", (0.34, 0.22, 0.14, 1.0), metallic=0.92, roughness=0.22)
    m_mercury = sc.add_material("sentinel_dark_mercury", (0.14, 0.13, 0.20, 1.0), metallic=0.94, roughness=0.18)
    m_prism = sc.add_material("sentinel_prism", (1.0, 0.72, 0.22, 1.0), metallic=0.12, roughness=0.06,
                              emissive=(1.0, 0.66, 0.14))

    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_core = MeshBuilder()

    # Outer chamfered blackened-bronze gimbal ring + 4 sculpted trunnion spikes
    p, idx, uv = make_torus_ring(major_r=0.96, minor_r=0.090, major_segs=36, minor_segs=8, bevel_aspect=1.45)
    p = transform_pts(p, translate=[0, 0.48, 0])
    b_outer.add_mesh(p, idx, uv)
    for i in range(4):
        ang = i * math.pi / 2.0
        pt, it, uvt = make_crystal(sides=4, radius=0.11, height_top=0.30, height_bot=0.12)
        pt = transform_pts(pt, rot=rot_y(-ang) @ rot_z(-math.pi / 2),
                           translate=[math.cos(ang) * 1.05, 0.48, math.sin(ang) * 1.05])
        b_outer.add_mesh(pt, it, uvt, flat=True)

    # Inner tilted orthogonal dark-mercury gimbal ring
    p2, idx2, uv2 = make_torus_ring(major_r=0.70, minor_r=0.072, major_segs=32, minor_segs=8)
    p2 = transform_pts(p2, rot=rot_x(math.pi * 0.34), translate=[0, 0.48, 0])
    b_inner.add_mesh(p2, idx2, uv2)

    # Elongated 6-faceted blazing molten-gold prism bipyramid core
    pc, ic, uvc = make_crystal(sides=6, radius=0.40, height_top=0.72, height_bot=0.54, girdle=0.12)
    pc = transform_pts(pc, translate=[0, 0.48, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("ring_outer", b_outer, m_bronze)
    sc.add_part("ring_inner", b_inner, m_mercury)
    sc.add_part("prism_core", b_core, m_prism)
    sc.write_glb(OUT_DIR / "enemy_sentinel.glb")


def build_enemy_skimmer():
    """Rival Skimmer: sleek blackened-obsidian & patinated-bronze Venetian stiletto catamaran + electric-violet core."""
    sc = GlbScene()
    m_blade = sc.add_material("skimmer_obsidian", (0.09, 0.07, 0.13, 1.0), metallic=0.92, roughness=0.18)
    m_bronze = sc.add_material("skimmer_bronze", (0.44, 0.28, 0.16, 1.0), metallic=0.92, roughness=0.22)
    m_core = sc.add_material("skimmer_wake_core", (0.76, 0.36, 1.0, 1.0), metallic=0.1, roughness=0.08,
                             emissive=(0.74, 0.28, 1.0))

    b_blade = MeshBuilder()
    b_bronze = MeshBuilder()
    b_core = MeshBuilder()

    # Twin razor obsidian pontoons (oriented nose toward +Z)
    for sx in (-0.44, 0.44):
        hull_spine = [
            [sx * 0.78, 0.08, -0.98],
            [sx * 1.08, 0.16, -0.25],
            [sx * 0.94, 0.14,  0.50],
            [sx * 0.30, 0.05,  1.22],
        ]
        ph, ih, uvh = make_tube(hull_spine, [0.065, 0.15, 0.115, 0.014], radial_segs=6)
        b_blade.add_mesh(ph, ih, uvh)

    # Swept bridged bronze deck + stiletto needle prow
    p, idx, uv = make_beveled_bar(length=1.10, width=0.46, height=0.10, bevel=0.024)
    p = transform_pts(p, translate=[0.0, 0.24, -0.10])
    b_bronze.add_mesh(p, idx, uv, flat=True)

    prow_spine = [
        [0.0, 0.26, -0.70],
        [0.0, 0.36,  0.05],
        [0.0, 0.22,  0.84],
        [0.0, 0.10,  1.38],
    ]
    pp, ip, uvp = make_tube(prow_spine, [0.095, 0.16, 0.085, 0.012], radial_segs=6)
    b_blade.add_mesh(pp, ip, uvp)

    # Swept dorsal stiletto tailfin
    fin_spine = [
        [0.0, 0.30, -0.24],
        [0.0, 0.62, -0.60],
        [0.0, 0.80, -0.98],
    ]
    pf, if_, uvf = make_tube(fin_spine, [0.068, 0.048, 0.014], radial_segs=6)
    b_bronze.add_mesh(pf, if_, uvf)

    # Glowing electric-violet wake crystal at stern/bridge
    pc, ic, uvc = make_crystal(sides=6, radius=0.23, height_top=0.36, height_bot=0.16)
    pc = transform_pts(pc, rot=rot_x(-0.55), translate=[0.0, 0.38, -0.32])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("twin_hulls", b_blade, m_blade)
    sc.add_part("gold_bridge", b_bronze, m_bronze)
    sc.add_part("wake_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_skimmer.glb")


def build_enemy_mite():
    """Thermal Mite: blackened-obsidian volcanic beetle + dark-bronze armor + crimson-amber magma spines."""
    sc = GlbScene()
    m_armor = sc.add_material("mite_obsidian", (0.095, 0.065, 0.085, 1.0), metallic=0.86, roughness=0.24)
    m_copper = sc.add_material("mite_bronze", (0.36, 0.19, 0.12, 1.0), metallic=0.90, roughness=0.24)
    m_magma = sc.add_material("mite_magma", (1.0, 0.36, 0.14, 1.0), metallic=0.1, roughness=0.10,
                              emissive=(1.0, 0.32, 0.12))

    b_armor = MeshBuilder()
    b_legs = MeshBuilder()
    b_magma = MeshBuilder()

    # Angular faceted volcanic obsidian carapace dome
    shell_prof = [
        (0.01, 0.02), (0.70, 0.06), (0.84, 0.24), (0.68, 0.48), (0.36, 0.62), (0.01, 0.66)
    ]
    p, idx, uv = make_lathe(shell_prof, segments=10, r_scale_fn=lambda t: 1.0 + 0.10 * math.cos(5 * t))
    p = transform_pts(p, scale=[0.94, 0.90, 1.18])
    b_armor.add_mesh(p, idx, uv, flat=True)

    # 7 protruding incandescent magma crystal dorsal spines
    spine_specs = [
        (0.0, 0.64, 0.0, 0.24, 0.52, 0.0, 0.0),
        (0.38, 0.46, 0.28, 0.16, 0.40, 0.35, -0.42),
        (-0.38, 0.46, 0.28, 0.16, 0.40, 0.35, 0.42),
        (0.42, 0.44, -0.24, 0.16, 0.42, -0.35, -0.45),
        (-0.42, 0.44, -0.24, 0.16, 0.42, -0.35, 0.45),
        (0.0, 0.44, -0.60, 0.18, 0.46, -0.55, 0.0),
        (0.0, 0.46, 0.58, 0.15, 0.36, 0.55, 0.0),
    ]
    for x, y, z, r, h, rx, rz in spine_specs:
        pc, ic, uvc = make_crystal(sides=5, radius=r, height_top=h, height_bot=0.14)
        pc = transform_pts(pc, rot=rot_x(rx) @ rot_z(rz), translate=[x, y, z])
        b_magma.add_mesh(pc, ic, uvc, flat=True)

    # Twin forward pincer mandibles + 6 armored bronze beetle legs
    for sx in (-1, 1):
        mand = [[sx * 0.26, 0.18, 0.68], [sx * 0.44, 0.16, 1.02], [sx * 0.16, 0.12, 1.22]]
        pm, im, uvm = make_tube(mand, [0.085, 0.062, 0.016], radial_segs=6)
        b_legs.add_mesh(pm, im, uvm)
        for lz in (-0.36, 0.04, 0.42):
            pl, il, uvl = make_curved_leg(
                [sx * 0.52, 0.20, lz],
                [sx * 0.88, 0.44, lz * 1.15],
                [sx * 1.06, 0.26, lz * 1.3],
                [sx * 1.10, 0.0, lz * 1.38],
                r_start=0.075, r_mid=0.058, r_tip=0.018, steps=10
            )
            b_legs.add_mesh(pl, il, uvl)

    sc.add_part("carapace", b_armor, m_armor)
    sc.add_part("legs", b_legs, m_copper)
    sc.add_part("magma_spines", b_magma, m_magma)
    sc.write_glb(OUT_DIR / "enemy_mite.glb")


# =============================================================================
# 4. FIVE COLOSSAL BOSSES (RAZOR-SHARP HOROLOGICAL / OBSIDIAN SILHOUETTES)
# =============================================================================

def build_boss_broodmother():
    """
    Act 1 Boss — The Capillary Broodmother:
    Sculpted dark obsidian-and-burnished-bronze arachnid matriarch with 5 segmented
    overlapping carapace plates, ornate dorsal brass crest, 8 multi-jointed curved
    bronze legs with sharp scythe claws, and glowing ruby-amber optic cluster.
    ZERO pale white dumpling!
    """
    sc = GlbScene()
    m_obsidian = sc.add_material("boss_obsidian", (0.075, 0.052, 0.105, 1.0), metallic=0.88, roughness=0.20)
    m_bronze = sc.add_material("boss_burnished_bronze", (0.48, 0.28, 0.14, 1.0), metallic=0.92, roughness=0.22)
    m_brass = sc.add_material("boss_dorsal_brass", (0.76, 0.52, 0.22, 1.0), metallic=0.95, roughness=0.18)
    m_core = sc.add_material("boss_ruby_amber", (1.0, 0.24, 0.34, 1.0), metallic=0.15, roughness=0.06,
                             emissive=(1.0, 0.22, 0.32))

    b_body = MeshBuilder()
    b_bronze = MeshBuilder()
    b_brass = MeshBuilder()
    b_core = MeshBuilder()

    # 5 overlapping segmented obsidian carapace tergite armor plates along tapered spine
    tergites = [
        (0.46, 0.34, 0.58, 0.44, 0.52, 0.14),   # armored cephalothorax brow
        (0.04, 0.42, 0.68, 0.52, 0.46, 0.04),   # waist thorax bridge
        (-0.34, 0.48, 0.86, 0.62, 0.58, -0.06), # main dorsal plate 1
        (-0.78, 0.46, 0.78, 0.56, 0.56, -0.18), # dorsal plate 2
        (-1.18, 0.36, 0.50, 0.40, 0.50, -0.32), # tapered spinneret tail plate
    ]
    for zc, yc, rx, ry, rz, pitch in tergites:
        plate_prof = [
            (0.01, -0.16), (0.64, -0.10), (0.98, 0.08), (0.86, 0.36), (0.46, 0.58), (0.01, 0.64)
        ]
        p, idx, uv = make_lathe(plate_prof, segments=14, r_scale_fn=lambda t: 1.0 + 0.14 * math.cos(7 * t))
        p = transform_pts(p, rot=rot_x(pitch), scale=[rx, ry, rz], translate=[0, yc, zc])
        b_body.add_mesh(p, idx, uv, flat=True)

        # Recessed bronze armor trim band beneath each tergite edge
        tr, itr, uvtr = make_torus_ring(major_r=rx * 0.82, minor_r=0.036, major_segs=24, minor_segs=6)
        tr = transform_pts(tr, rot=rot_x(pitch), scale=[1.0, 1.0, rz / max(rx, 0.1)], translate=[0, yc + 0.04, zc])
        b_bronze.add_mesh(tr, itr, uvtr)

    # Ornate dorsal brass filigree crown crest & vaulted horological spine ridge
    crest_spine = [
        [0.0, 0.62,  0.62],
        [0.0, 0.94,  0.18],
        [0.0, 1.10, -0.34],
        [0.0, 0.96, -0.86],
        [0.0, 0.62, -1.28],
    ]
    pk, ik, uvk = make_tube(crest_spine, [0.048, 0.075, 0.085, 0.068, 0.025], radial_segs=6)
    b_brass.add_mesh(pk, ik, uvk)

    # 5 arched dorsal brass crown ribs fanning vertically like Venetian clockwork filigree
    for i, (zr, hr, wr) in enumerate([
        (0.32, 0.88, 0.44), (0.0, 1.08, 0.58), (-0.36, 1.18, 0.68), (-0.72, 1.04, 0.56), (-1.04, 0.82, 0.38)
    ]):
        rib_pts = [
            [-wr, 0.48, zr],
            [-wr * 0.72, hr * 0.88, zr - 0.04],
            [0.0, hr, zr - 0.08],
            [wr * 0.72, hr * 0.88, zr - 0.04],
            [wr, 0.48, zr],
        ]
        pr, ir, uvr = make_tube(rib_pts, [0.026, 0.038, 0.046, 0.038, 0.026], radial_segs=6)
        b_brass.add_mesh(pr, ir, uvr)

    # Ornate tilted brass halo collar crowning the Broodmother's thorax
    ph, ih, uvh = make_torus_ring(major_r=0.76, minor_r=0.048, major_segs=36, minor_segs=8, bevel_aspect=1.4)
    ph = transform_pts(ph, rot=rot_x(0.32), translate=[0, 0.86, -0.18])
    b_brass.add_mesh(ph, ih, uvh)

    # Glowing 7-eye ruby-amber crescent optic cluster + dorsal spinneret jewel core
    for ex, ey, ez, er in [
        (0.0,   0.58, 0.88, 0.16),
        (-0.22, 0.54, 0.82, 0.11),
        (0.22,  0.54, 0.82, 0.11),
        (-0.38, 0.46, 0.68, 0.085),
        (0.38,  0.46, 0.68, 0.085),
        (-0.14, 0.68, 0.78, 0.075),
        (0.14,  0.68, 0.78, 0.075),
    ]:
        pe, ie, uve = make_crystal(sides=6, radius=er, height_top=er * 1.45, height_bot=er * 0.75)
        pe = transform_pts(pe, rot=rot_x(0.75), translate=[ex, ey, ez])
        b_core.add_mesh(pe, ie, uve, flat=True)

    # Dorsal ruby-amber filament furnace heart nested inside the brass crest
    pc, ic, uvc = make_crystal(sides=8, radius=0.30, height_top=0.46, height_bot=0.22)
    pc = transform_pts(pc, translate=[0, 1.06, -0.36])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    # 8 multi-jointed curved burnished-bronze legs with flanged knee spurs & sharp scythe claws + twin chelicerae
    for side in (-1, 1):
        # Twin curved obsidian-and-bronze chelicera fangs
        fang = [[side * 0.24, 0.34, 0.82], [side * 0.46, 0.28, 1.24], [side * 0.16, 0.06, 1.46]]
        pf, if_, uvf = make_tube(fang, [0.105, 0.074, 0.016], radial_segs=8)
        b_bronze.add_mesh(pf, if_, uvf)

        for li, z_ang in enumerate([-0.72, -0.26, 0.20, 0.68]):
            reach = 1.78 + (0.20 if li in (1, 2) else 0.0)
            ca, sa = math.cos(z_ang), math.sin(z_ang)
            knee_x = side * (1.06 * ca + 0.24)
            knee_y = 1.32 + (0.12 if li in (1, 2) else 0.0)
            knee_z = 0.14 + sa * 0.82

            # Main articulated curved bronze leg
            pl, il, uvl = make_curved_leg(
                [side * 0.42, 0.46, 0.18 + sa * 0.36],
                [knee_x, knee_y, knee_z],
                [side * (1.56 * ca + 0.14), 0.74, sa * 1.38],
                [side * (reach * ca), 0.0, sa * reach],
                r_start=0.11, r_mid=0.084, r_tip=0.018, steps=18
            )
            b_bronze.add_mesh(pl, il, uvl)

            # Sharp beveled obsidian knee armor spur cresting each joint
            ps, is_, uvs = make_crystal(sides=4, radius=0.09, height_top=0.28, height_bot=0.12)
            ps = transform_pts(ps, rot=rot_z(-side * 0.45), translate=[knee_x * 0.94, knee_y * 0.86, knee_z * 0.92])
            b_body.add_mesh(ps, is_, uvs, flat=True)

            # Sharp curved brass scythe claw blade at tarsus tip
            claw_pts = [
                [side * (reach * ca * 0.92), 0.20, sa * reach * 0.94],
                [side * (reach * ca * 1.03), 0.06, sa * reach * 1.03],
                [side * (reach * ca * 0.98), -0.02, sa * reach * 0.98],
            ]
            pcl, icl, uvcl = make_tube(claw_pts, [0.042, 0.026, 0.008], radial_segs=6)
            b_brass.add_mesh(pcl, icl, uvcl)

    sc.add_part("body", b_body, m_obsidian)
    sc.add_part("legs", b_bronze, m_bronze)
    sc.add_part("crest_brass", b_brass, m_brass)
    sc.add_part("core", b_core, m_core)
    sc.write_glb(OUT_DIR / "boss_broodmother.glb")


def build_boss_helios():
    """Act 2 Boss — Helios Refract: Blackened-Bronze & Obsidian Clockwork Kaleidoscope + Molten Gold Core."""
    sc = GlbScene()
    m_obsidian = sc.add_material("helios_obsidian", (0.09, 0.07, 0.13, 1.0), metallic=0.88, roughness=0.20)
    m_bronze = sc.add_material("helios_bronze", (0.46, 0.30, 0.16, 1.0), metallic=0.94, roughness=0.20)
    m_sun = sc.add_material("helios_sun_core", (1.0, 0.72, 0.18, 1.0), metallic=0.12, roughness=0.06,
                            emissive=(1.0, 0.66, 0.12))

    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_core = MeshBuilder()

    # Outer horizontal blackened-bronze solar astrolabe ring + 12 sculpted obsidian-and-bronze sun-ray blades
    p, idx, uv = make_torus_ring(major_r=1.34, minor_r=0.10, major_segs=48, minor_segs=8, bevel_aspect=1.45)
    p = transform_pts(p, translate=[0, 0.78, 0])
    b_outer.add_mesh(p, idx, uv)
    for i in range(12):
        ang = i * math.pi / 6.0
        ray_len = 0.62 if i % 2 == 0 else 0.38
        pr, ir, uvr = make_beveled_bar(length=ray_len, width=0.14, height=0.065, bevel=0.016, taper=0.78)
        r_center = 1.40 + ray_len * 0.42
        pr = transform_pts(pr, rot=rot_y(-ang), translate=[math.cos(ang) * r_center, 0.78, math.sin(ang) * r_center])
        b_outer.add_mesh(pr, ir, uvr, flat=True)

    # Two nested counter-tilted dark-obsidian kaleidoscope gimbal rings
    r1, i1, uv1 = make_torus_ring(major_r=1.04, minor_r=0.082, major_segs=40, minor_segs=8)
    r1 = transform_pts(r1, rot=rot_x(0.65) @ rot_z(0.35), translate=[0, 0.78, 0])
    b_inner.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=0.80, minor_r=0.070, major_segs=36, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(-0.78) @ rot_z(-0.42), translate=[0, 0.78, 0])
    b_inner.add_mesh(r2, i2, uv2)

    # Blazing molten-gold solar diamond core + 6 orbital prism lenses
    pc, ic, uvc = make_crystal(sides=10, radius=0.52, height_top=0.76, height_bot=0.66, girdle=0.16)
    pc = transform_pts(pc, translate=[0, 0.78, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)
    for i in range(6):
        ang = i * math.pi / 3.0
        pf, if_, uvf = make_crystal(sides=4, radius=0.15, height_top=0.34, height_bot=0.22)
        pf = transform_pts(pf, rot=rot_y(ang) @ rot_z(0.45),
                           translate=[math.cos(ang) * 0.88, 0.78, math.sin(ang) * 0.88])
        b_core.add_mesh(pf, if_, uvf, flat=True)

    sc.add_part("ring_outer", b_outer, m_bronze)
    sc.add_part("ring_inner", b_inner, m_obsidian)
    sc.add_part("core", b_core, m_sun)
    sc.write_glb(OUT_DIR / "boss_helios.glb")


def build_boss_lung():
    """Act 3 Boss — The Glassblower's Lung: Blackened-Iron & Patinated-Bronze Furnace Bellows Construct."""
    sc = GlbScene()
    m_iron = sc.add_material("lung_obsidian_iron", (0.10, 0.08, 0.12, 1.0), metallic=0.88, roughness=0.26)
    m_bronze = sc.add_material("lung_patinated_bronze", (0.42, 0.24, 0.14, 1.0), metallic=0.92, roughness=0.24)
    m_kiln = sc.add_material("lung_molten", (1.0, 0.34, 0.12, 1.0), metallic=0.1, roughness=0.08,
                             emissive=(1.0, 0.28, 0.10))

    b_iron = MeshBuilder()
    b_bronze = MeshBuilder()
    b_kiln = MeshBuilder()

    # Pleated glassblower's bellows drum (deep accordion ribs)
    drum_prof = [
        (0.01, 0.0), (0.76, 0.04), (0.96, 0.18), (0.74, 0.32),
        (1.00, 0.48), (0.76, 0.64), (0.98, 0.80), (0.74, 0.96),
        (0.56, 1.12), (0.34, 1.20), (0.01, 1.20)
    ]
    p, idx, uv = make_lathe(drum_prof, segments=32)
    b_bronze.add_mesh(p, idx, uv)

    # 3 heavy riveted blackened-iron furnace hoops + 8 vertical grate buttresses
    for hy in (0.18, 0.50, 0.82):
        pr, ir, uvr = make_torus_ring(major_r=1.00, minor_r=0.056, major_segs=32, minor_segs=8)
        pr = transform_pts(pr, translate=[0, hy, 0])
        b_iron.add_mesh(pr, ir, uvr)

    for i in range(8):
        ang = i * math.pi / 4.0
        pg, ig, uvg = make_beveled_bar(length=0.12, width=0.075, height=0.96, bevel=0.014)
        pg = transform_pts(pg, rot=rot_y(-ang), translate=[math.cos(ang) * 0.98, 0.54, math.sin(ang) * 0.98])
        b_iron.add_mesh(pg, ig, uvg, flat=True)

    # 4 flared exhaust bellows nozzles at 90 degrees
    for i in range(4):
        ang = i * math.pi / 2.0 + math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        noz_spine = [
            [ca * 0.78, 0.55, sa * 0.78],
            [ca * 1.22, 0.66, sa * 1.22],
            [ca * 1.52, 0.40, sa * 1.52],
        ]
        pn, in_, uvn = make_tube(noz_spine, [0.22, 0.16, 0.25], radial_segs=10)
        b_iron.add_mesh(pn, in_, uvn)
        pk, ik, uvk = make_crystal(sides=6, radius=0.18, height_top=0.30, height_bot=0.16)
        pk = transform_pts(pk, rot=rot_y(-ang) @ rot_z(-1.1), translate=[ca * 1.46, 0.44, sa * 1.46])
        b_kiln.add_mesh(pk, ik, uvk, flat=True)

    # Blazing furnace crown core erupting out the top flue
    pc, ic, uvc = make_crystal(sides=8, radius=0.46, height_top=0.72, height_bot=0.26)
    pc = transform_pts(pc, translate=[0, 1.20, 0])
    b_kiln.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("furnace_iron", b_iron, m_iron)
    sc.add_part("bellows_copper", b_bronze, m_bronze)
    sc.add_part("core", b_kiln, m_kiln)
    sc.write_glb(OUT_DIR / "boss_lung.glb")


def build_boss_sovereign():
    """
    Act 4 Boss — The Rival Sovereign:
    Ornate blackened-gold Venetian astrolabe-crown & twin crossed calligraphic
    stylus blades orbiting a faceted dark velvet obsidian void-gem.
    ZERO primitive white octahedron + cones!
    """
    sc = GlbScene()
    m_void_gem = sc.add_material("sov_velvet_void", (0.045, 0.028, 0.085, 1.0), metallic=0.92, roughness=0.12)
    m_black_gold = sc.add_material("sov_blackened_gold", (0.56, 0.39, 0.16, 1.0), metallic=0.95, roughness=0.18)
    m_dark_bronze = sc.add_material("sov_dark_bronze", (0.20, 0.14, 0.16, 1.0), metallic=0.90, roughness=0.22)
    m_core = sc.add_material("sov_violet_rune", (0.76, 0.38, 1.0, 1.0), metallic=0.12, roughness=0.06,
                             emissive=(0.74, 0.28, 1.0))

    b_gem = MeshBuilder()
    b_crown = MeshBuilder()   # ring_outer: ornate Venetian astrolabe-crown
    b_blades = MeshBuilder()  # ring_inner: twin crossed calligraphic stylus blades
    b_core = MeshBuilder()    # core: electric-violet rune equator & nib flames

    # Central dark velvet obsidian void-gem (elongated 10-faceted Venetian tear-gem)
    gem_prof = [
        (0.005, 0.12),
        (0.28,  0.34),
        (0.48,  0.66),
        (0.52,  0.86),
        (0.38,  1.14),
        (0.16,  1.38),
        (0.005, 1.54),
    ]
    pg, ig, uvg = make_lathe(gem_prof, segments=10, r_scale_fn=lambda t: 1.0 + 0.06 * math.cos(5 * t))
    b_gem.add_mesh(pg, ig, uvg, flat=True)

    # Ornate blackened-gold meridian filigree cage hugging the velvet void-gem
    for i in range(4):
        ang = i * math.pi / 4.0
        mer_pts = []
        for k in range(13):
            t = k / 12.0
            phi = -math.pi * 0.44 + t * math.pi * 0.88
            rr = 0.56 * math.cos(phi)
            yy = 0.84 + 0.66 * math.sin(phi)
            mer_pts.append([math.cos(ang) * rr, yy, math.sin(ang) * rr])
        pm, im, uvm = make_tube(mer_pts, 0.026, radial_segs=6)
        b_crown.add_mesh(pm, im, uvm)

    # Ornate Venetian Astrolabe-Crown (ring_outer): dual graduated rings + 8 curved Venetian crown fleurons
    r_eq, i_eq, uv_eq = make_torus_ring(major_r=1.18, minor_r=0.072, major_segs=48, minor_segs=8, bevel_aspect=1.5)
    r_eq = transform_pts(r_eq, translate=[0, 0.84, 0])
    b_crown.add_mesh(r_eq, i_eq, uv_eq)

    r_tilt, i_tilt, uv_tilt = make_torus_ring(major_r=1.02, minor_r=0.052, major_segs=42, minor_segs=8, bevel_aspect=1.3)
    r_tilt = transform_pts(r_tilt, rot=rot_x(0.48) @ rot_z(0.22), translate=[0, 0.84, 0])
    b_crown.add_mesh(r_tilt, i_tilt, uv_tilt)

    # 8 sculpted Venetian crown fleurons + cardinal alidade pointers around the astrolabe ring
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        is_card = (i % 2 == 0)
        tip_h = 1.48 if is_card else 1.24
        fleur_spine = [
            [ca * 1.18, 0.86, sa * 1.18],
            [ca * 1.28, 1.06, sa * 1.28],
            [ca * 1.22, tip_h - 0.08, sa * 1.22],
            [ca * 1.12, tip_h, sa * 1.12],
        ]
        pf, if_, uvf = make_tube(fleur_spine, [0.055, 0.044, 0.030, 0.012], radial_segs=6)
        b_crown.add_mesh(pf, if_, uvf)

        # Delicate horizontal alidade pointer fin
        if is_card:
            pa, ia, uva = make_beveled_bar(length=0.38, width=0.09, height=0.05, bevel=0.012, taper=0.72)
            pa = transform_pts(pa, rot=rot_y(-ang), translate=[ca * 1.38, 0.84, sa * 1.38])
            b_crown.add_mesh(pa, ia, uva, flat=True)

    # Twin Crossed Calligraphic Stylus Blades (ring_inner): long double-curved ornate fountain-nib sabers
    for idx_b, (yaw, tilt_x, tilt_z) in enumerate([
        (0.35,  0.42,  0.52),
        (0.35 + math.pi, -0.42, -0.52),
    ]):
        # Sweeping S-curved calligraphic blade spine from ornate pommel (-1.25) to razor ink-nib tip (+1.78)
        s_pts = [
            [-1.25,  0.12, -0.10],
            [-0.75,  0.04,  0.04],
            [-0.20,  0.00,  0.12],
            [ 0.45,  0.06,  0.06],
            [ 1.12,  0.14, -0.08],
            [ 1.78,  0.02, -0.22],
        ]
        s_rads = [0.042, 0.068, 0.115, 0.105, 0.062, 0.010]
        pb, ib, uvb = make_tube(s_pts, s_rads, radial_segs=6)
        rot_m = rot_y(yaw) @ rot_x(tilt_x) @ rot_z(tilt_z)
        pb = transform_pts(pb, rot=rot_m, translate=[0, 0.84, 0])
        b_blades.add_mesh(pb, ib, uvb)

        # Crossed calligraphic quill-guard collar at grip (-0.52)
        pguard, iguard, uvguard = make_beveled_bar(length=0.52, width=0.09, height=0.07, bevel=0.016, taper=0.3)
        pguard = transform_pts(pguard, rot=rot_m @ rot_y(math.pi / 2), translate=[0, 0.84, 0])
        # Shift guard along the blade's local -X axis
        offset = (np.array([-0.52, 0.03, 0.06], dtype=np.float32) @ rot_m.T)
        pguard += offset
        b_crown.add_mesh(pguard, iguard, uvguard, flat=True)

        # Glowing violet calligraphy ink-nib crystal near each blade tip
        pnib, inib, uvnib = make_crystal(sides=4, radius=0.10, height_top=0.38, height_bot=0.14)
        pnib = transform_pts(pnib, rot=rot_m @ rot_z(-math.pi / 2), translate=[0, 0.84, 0])
        tip_off = (np.array([1.56, 0.08, -0.17], dtype=np.float32) @ rot_m.T)
        pnib += tip_off
        b_core.add_mesh(pnib, inib, uvnib, flat=True)

    # Glowing electric-violet equatorial rune ring + crown apex star around the dark velvet void-gem
    rh, ih, uvh = make_torus_ring(major_r=0.60, minor_r=0.032, major_segs=36, minor_segs=8)
    rh = transform_pts(rh, translate=[0, 0.84, 0])
    b_core.add_mesh(rh, ih, uvh)
    pstar, istar, uvstar = make_crystal(sides=6, radius=0.18, height_top=0.36, height_bot=0.18)
    pstar = transform_pts(pstar, translate=[0, 1.62, 0])
    b_core.add_mesh(pstar, istar, uvstar, flat=True)

    sc.add_part("void_gem", b_gem, m_void_gem)
    sc.add_part("ring_outer", b_crown, m_black_gold)
    sc.add_part("ring_inner", b_blades, m_dark_bronze)
    sc.add_part("core", b_core, m_core)
    sc.write_glb(OUT_DIR / "boss_sovereign.glb")


def build_boss_absolute_zero():
    """Act 5 Final Boss — NEWTON BLACK: Absolute Zero Pitch-Obsidian Singularity & Electric-Violet Corona."""
    sc = GlbScene()
    m_void = sc.add_material("zero_obsidian", (0.035, 0.024, 0.065, 1.0), metallic=0.94, roughness=0.10)
    m_dark_plat = sc.add_material("zero_blackened_platinum", (0.18, 0.16, 0.24, 1.0), metallic=0.96, roughness=0.16)
    m_halo = sc.add_material("zero_uv_halo", (0.74, 0.42, 1.0, 1.0), metallic=0.1, roughness=0.05,
                             emissive=(0.72, 0.34, 1.0))

    b_void = MeshBuilder()
    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_halo = MeshBuilder()

    # Central faceted pitch-obsidian singularity prism
    pc, ic, uvc = make_crystal(sides=12, radius=0.68, height_top=0.92, height_bot=0.74, girdle=0.22)
    pc = transform_pts(pc, translate=[0, 0.88, 0])
    b_void.add_mesh(pc, ic, uvc, flat=True)

    # 8 cantilevered obsidian cathedral obelisk spires pointing radially inward
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        spire, is_, uvs = make_crystal(sides=4, radius=0.18, height_top=0.80, height_bot=0.24)
        spire = transform_pts(spire, rot=rot_y(-ang) @ rot_z(1.18),
                              translate=[ca * 1.50, 0.74, sa * 1.50])
        b_void.add_mesh(spire, is_, uvs, flat=True)

    # 3 nested blackened-platinum / electric-violet event-horizon rings
    r1, i1, uv1 = make_torus_ring(major_r=1.56, minor_r=0.072, major_segs=48, minor_segs=8, bevel_aspect=1.5)
    r1 = transform_pts(r1, translate=[0, 0.85, 0])
    b_outer.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=1.20, minor_r=0.062, major_segs=42, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(0.85) @ rot_z(0.32), translate=[0, 0.88, 0])
    b_inner.add_mesh(r2, i2, uv2)

    r3, i3, uv3 = make_torus_ring(major_r=0.98, minor_r=0.046, major_segs=40, minor_segs=8)
    r3 = transform_pts(r3, rot=rot_x(-0.75) @ rot_z(-0.55), translate=[0, 0.88, 0])
    b_halo.add_mesh(r3, i3, uv3)

    rh, ih, uvh = make_torus_ring(major_r=1.34, minor_r=0.030, major_segs=48, minor_segs=8)
    rh = transform_pts(rh, translate=[0, 0.85, 0])
    b_halo.add_mesh(rh, ih, uvh)

    sc.add_part("singularity", b_void, m_void)
    sc.add_part("ring_outer", b_outer, m_dark_plat)
    sc.add_part("ring_inner", b_inner, m_dark_plat)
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
