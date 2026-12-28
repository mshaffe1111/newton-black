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
# Machined Optical Aperture Molding Profile (inner edge flush at r = 1.0)
# Leica / Zeiss optical barrel aesthetic: crisp multi-bevels, titanium baffle
# channel, raised champagne-bronze micrometer collar, and platinum meniscus lip.
# =============================================================================

CHAMBER_MOLDING = [
    (0.992, -0.056),  # inner underside bevel
    (1.022, -0.086),  # underside seating transition
    (1.040, -0.094),  # flat underside seating flange
    (1.126, -0.094),  # underside outer flange
    (1.148, -0.082),  # rounded bottom-outer bevel A (kills dark 1px silhouette seam!)
    (1.162, -0.058),  # rounded bottom-outer bevel B
    (1.166, -0.022),  # machined outer barrel lower
    (1.160,  0.016),  # precision cylindrical outer barrel upper
    (1.148,  0.038),  # smooth upper-outer bevel A
    (1.132,  0.056),  # smooth upper-outer bevel B
    (1.098,  0.072),  # micrometer graduation shoulder
    (1.074,  0.054),  # recessed vernier groove
    (1.050,  0.068),  # inner optical retaining crown
    (1.018,  0.048),  # stepped inner chamfer
    (0.996,  0.014),  # razor-clean inner optical lip
    (0.986, -0.018),  # subtle inner meniscus catch bevel
]

# CW offset profile for make_polygon_sweep (which sweeps outward with [a, b, d])
CHAMBER_OFFSET_MOLDING = [(r - 1.0, y) for (r, y) in reversed(CHAMBER_MOLDING)]


def add_micrometer_ticks(builder: MeshBuilder, count: int, radius: float, y: float,
                         tick_len=0.030, tick_w=0.0085, tick_h=0.010, angle_offset=0.0, y_fn=None):
    """Precision radial micrometer graduation hash marks around optical aperture."""
    for i in range(count):
        ang = angle_offset + (i / count) * 2.0 * math.pi
        is_major = (i % 4 == 0)
        tl = tick_len * (1.42 if is_major else 0.92)
        tw = tick_w * (1.35 if is_major else 0.85)
        yy = y + (y_fn(ang) if y_fn else 0.0)
        p, idx, uv = make_beveled_bar(length=tl, width=tw, height=tick_h, bevel=0.0025)
        p = transform_pts(p, rot=rot_y(-ang), translate=[math.cos(ang) * radius, yy, math.sin(ang) * radius])
        builder.add_mesh(p, idx, uv, flat=True)


def add_rivets(builder: MeshBuilder, count: int, radius: float, y: float,
               rivet_r=0.018, rivet_h=0.018, angle_offset=0.0, y_fn=None):
    for i in range(count):
        ang = angle_offset + (i / count) * 2.0 * math.pi
        yy = y + (y_fn(ang) if y_fn else 0.0)
        p, idx, uv = make_beveled_prism(sides=6, radius=rivet_r, height=rivet_h, bevel=rivet_r * 0.3)
        p = transform_pts(p, rot=rot_y(ang), translate=[math.cos(ang) * radius, yy, math.sin(ang) * radius])
        builder.add_mesh(p, idx, uv, flat=True)


def add_cardinal_brackets(bezel_b: MeshBuilder, trim_b: MeshBuilder, count=4,
                          radius=1.145, angle_offset=0.0, y_fn=None):
    """Precision machined glass-lens retention clamps with recessed hex micrometer screws."""
    for i in range(count):
        ang = angle_offset + (i / count) * 2.0 * math.pi
        ca, sa = math.cos(ang), math.sin(ang)
        yy = y_fn(ang) if y_fn else 0.0
        # Sculpted optical lens clamp saddle
        p, idx, uv = make_beveled_bar(length=0.14, width=0.145, height=0.095, bevel=0.020, taper=0.14)
        p = transform_pts(p, rot=rot_y(-ang), translate=[ca * radius, yy - 0.004, sa * radius])
        bezel_b.add_mesh(p, idx, uv, flat=True)
        # Retaining bridge tongue gripping the optical shoulder
        pt, it, uvt = make_beveled_bar(length=0.11, width=0.072, height=0.032, bevel=0.008)
        pt = transform_pts(pt, rot=rot_y(-ang), translate=[ca * (radius - 0.045), yy + 0.056, sa * (radius - 0.045)])
        trim_b.add_mesh(pt, it, uvt, flat=True)
        # Knurled satin-champagne micrometer screw cap
        p2, idx2, uv2 = make_beveled_prism(sides=12, radius=0.038, height=0.052, bevel=0.010)
        p2 = transform_pts(p2, translate=[ca * (radius + 0.012), yy + 0.048, sa * (radius + 0.012)])
        trim_b.add_mesh(p2, idx2, uv2, flat=True)


# =============================================================================
# 1. SIX MUSEUM-GRADE OPTICAL APERTURE CHAMBERS
#    (Machined Satin-Champagne-Bronze & Brushed-Titanium — ZERO rusty brown!)
# =============================================================================

def build_chamber_circle():
    sc = GlbScene()
    m_titanium = sc.add_material("bezel_titanium", (0.64, 0.67, 0.72, 1.0), metallic=0.92, roughness=0.22)
    m_champagne = sc.add_material("accent_brass", (0.86, 0.78, 0.64, 1.0), metallic=0.94, roughness=0.18)
    m_glow = sc.add_material("inner_ring_emissive", (0.88, 0.92, 0.98, 1.0), metallic=0.45, roughness=0.16,
                             emissive=(0.24, 0.30, 0.42))

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=128, closed_profile=True, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    b_trim = MeshBuilder()
    # Recessed satin-champagne vernier scale ring sitting inside the micrometer channel
    p, idx, uv = make_torus_ring(major_r=1.074, minor_r=0.011, major_segs=128, minor_segs=10)
    p = transform_pts(p, translate=[0, 0.060, 0])
    b_trim.add_mesh(p, idx, uv)
    # 36 precision radial micrometer graduation hash marks
    add_micrometer_ticks(b_trim, 36, 1.106, 0.072)
    # 4 precision glass-lens retention clamps at 45-degree diagonals
    add_cardinal_brackets(b_main, b_trim, count=4, radius=1.148, angle_offset=math.pi / 4.0)

    b_glow = MeshBuilder()
    p, idx, uv = make_torus_ring(major_r=0.996, minor_r=0.008, major_segs=128, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.017, 0])
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_titanium)
    sc.add_part("brass_trim", b_trim, m_champagne)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_circle.glb")


def build_chamber_hex():
    sc = GlbScene()
    m_titanium = sc.add_material("bezel_titanium", (0.64, 0.67, 0.72, 1.0), metallic=0.92, roughness=0.22)
    m_champagne = sc.add_material("accent_brass", (0.87, 0.79, 0.64, 1.0), metallic=0.94, roughness=0.18)
    m_glow = sc.add_material("inner_ring_emissive", (0.88, 0.92, 0.98, 1.0), metallic=0.45, roughness=0.16,
                             emissive=(0.24, 0.32, 0.44))

    # Circumradius R_hex so inscribed circle matches ~0.92 and vertices reach ~1.06 (matching shader hex SDF!)
    r_hex = 1.055
    verts = [(math.cos(i * math.pi / 3.0) * r_hex, math.sin(i * math.pi / 3.0) * r_hex) for i in range(6)]
    b_main = MeshBuilder()
    p, idx, uv = make_polygon_sweep(verts, CHAMBER_OFFSET_MOLDING + [CHAMBER_OFFSET_MOLDING[0]], closed_loop=True)
    b_main.add_mesh(p, idx, uv, flat=False)

    b_trim = MeshBuilder()
    for i in range(6):
        ang = i * math.pi / 3.0
        vx, vz = math.cos(ang) * (r_hex + 0.088), math.sin(ang) * (r_hex + 0.088)
        # Corner octagonal optical prism-clamp housing
        p, idx, uv = make_beveled_prism(sides=8, radius=0.082, height=0.16, bevel=0.020)
        p = transform_pts(p, rot=rot_y(ang), translate=[vx, 0.012, vz])
        b_main.add_mesh(p, idx, uv, flat=True)
        # Satin-champagne vernier turret cap
        p2, idx2, uv2 = make_beveled_prism(sides=6, radius=0.048, height=0.052, bevel=0.012)
        p2 = transform_pts(p2, rot=rot_y(ang), translate=[vx, 0.108, vz])
        b_trim.add_mesh(p2, idx2, uv2, flat=True)
        # Mid-edge graduation ticks & alignment pin
        ang_mid = ang + math.pi / 6.0
        r_mid = r_hex * math.cos(math.pi / 6.0) + 0.095
        p3, idx3, uv3 = make_beveled_bar(length=0.036, width=0.012, height=0.014, bevel=0.003)
        p3 = transform_pts(p3, rot=rot_y(-ang_mid), translate=[math.cos(ang_mid) * r_mid, 0.075, math.sin(ang_mid) * r_mid])
        b_trim.add_mesh(p3, idx3, uv3, flat=True)

    b_glow = MeshBuilder()
    glow_prof = [(-0.007, 0.010), (0.005, 0.010), (0.005, 0.024), (-0.007, 0.024), (-0.007, 0.010)]
    p, idx, uv = make_polygon_sweep(verts, glow_prof, closed_loop=True)
    b_glow.add_mesh(p, idx, uv)

    # Machined dark-obsidian circular adapter flange seating the Hex aperture flush into the circular bench well
    # (Eliminates any green caustic well sliver leaking below the flat hex sides + adds Leica mechanical grounding!)
    m_baffle = sc.add_material("hex_obsidian_adapter", (0.04, 0.05, 0.08, 1.0), metallic=0.82, roughness=0.34)
    b_baffle = MeshBuilder()
    # Flat stepped dark-obsidian adapter ring bridging hex outer underside (r ~ 0.92..1.05) out to well lip (r = 1.26)
    hex_inner_skirt = [(math.cos(i * math.pi / 3.0) * (r_hex + 0.02), math.sin(i * math.pi / 3.0) * (r_hex + 0.02)) for i in range(6)]
    # Build 6 triangular/trapezoidal bridge webs from each hex flat edge to outer circular adapter rim r = 1.24
    segs_per_edge = 8
    r_outer_adapter = 1.24
    y_top_ad = -0.072
    y_bot_ad = -0.22
    pos_ad = []
    idx_ad = []
    for edge_i in range(6):
        a0 = edge_i * math.pi / 3.0
        a1 = (edge_i + 1) * math.pi / 3.0
        v0 = np.array(hex_inner_skirt[edge_i], dtype=np.float32)
        v1 = np.array(hex_inner_skirt[(edge_i + 1) % 6], dtype=np.float32)
        base_v = len(pos_ad)
        for s in range(segs_per_edge + 1):
            t = s / segs_per_edge
            ang = a0 + (a1 - a0) * t
            inner_xz = v0 * (1.0 - t) + v1 * t
            outer_xz = np.array([math.cos(ang) * r_outer_adapter, math.sin(ang) * r_outer_adapter], dtype=np.float32)
            pos_ad.append([inner_xz[0], y_top_ad, inner_xz[1]])
            pos_ad.append([outer_xz[0], y_top_ad - 0.045, outer_xz[1]])
            pos_ad.append([outer_xz[0], y_bot_ad, outer_xz[1]])
        for s in range(segs_per_edge):
            i0 = base_v + s * 3
            i1 = base_v + (s + 1) * 3
            # Top sloped dark-obsidian adapter deck (upward normal)
            idx_ad.append([i0, i0 + 1, i1])
            idx_ad.append([i1, i0 + 1, i1 + 1])
            # Outer vertical skirt wall
            idx_ad.append([i0 + 1, i0 + 2, i1 + 1])
            idx_ad.append([i1 + 1, i0 + 2, i1 + 2])
    b_baffle.add_mesh(np.array(pos_ad, dtype=np.float32), np.array(idx_ad, dtype=np.uint32), flat=True)

    sc.add_part("bezel", b_main, m_titanium)
    sc.add_part("hex_adapter", b_baffle, m_baffle)
    sc.add_part("brass_trim", b_trim, m_champagne)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_hex.glb")


def build_chamber_crown():
    sc = GlbScene()
    m_titanium = sc.add_material("bezel_titanium", (0.66, 0.69, 0.74, 1.0), metallic=0.92, roughness=0.20)
    m_champagne = sc.add_material("accent_brass", (0.89, 0.80, 0.65, 1.0), metallic=0.95, roughness=0.16)
    m_glow = sc.add_material("inner_ring_emissive", (0.90, 0.94, 1.0, 1.0), metallic=0.4, roughness=0.16,
                             emissive=(0.28, 0.34, 0.48))

    # 8-fold gently scalloped optical crown radius matching shader mask (1.0 + 0.045 * cos(8*theta))
    def r_crown(theta):
        return 1.0 + 0.045 * math.cos(8.0 * theta)

    def y_crown(theta):
        return 0.022 * math.cos(8.0 * theta)

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=96, closed_profile=True,
                            y_fn=y_crown, r_scale_fn=r_crown, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    b_trim = MeshBuilder()
    # 8 precision curved optical caliper prongs rising cleanly on each lobe
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        spine = [
            [ca * 1.13, 0.03, sa * 1.13],
            [ca * 1.17, 0.10, sa * 1.17],
            [ca * 1.19, 0.17, sa * 1.19],
            [ca * 1.15, 0.22, sa * 1.15],
        ]
        p, idx, uv = make_tube(spine, [0.034, 0.026, 0.018, 0.009], radial_segs=8)
        b_trim.add_mesh(p, idx, uv)
        # Faceted optical quartz finial on tip of each caliper prong
        pc, ic, uvc = make_crystal(sides=6, radius=0.028, height_top=0.048, height_bot=0.030)
        pc = transform_pts(pc, translate=[ca * 1.15, 0.235, sa * 1.15])
        b_trim.add_mesh(pc, ic, uvc, flat=True)

    add_micrometer_ticks(b_trim, 32, 1.105, 0.072, y_fn=y_crown)

    b_glow = MeshBuilder()
    glow_prof = [(0.992, 0.010), (1.005, 0.017), (0.996, 0.026), (0.986, 0.017)]
    p, idx, uv = make_lathe(glow_prof, segments=96, closed_profile=True, y_fn=y_crown, r_scale_fn=r_crown)
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_titanium)
    sc.add_part("brass_trim", b_trim, m_champagne)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_crown.glb")


def build_chamber_split():
    sc = GlbScene()
    m_titanium = sc.add_material("bezel_titanium", (0.64, 0.67, 0.72, 1.0), metallic=0.92, roughness=0.22)
    m_champagne = sc.add_material("accent_brass", (0.87, 0.79, 0.64, 1.0), metallic=0.95, roughness=0.16)
    m_glow = sc.add_material("inner_ring_emissive", (0.88, 0.92, 0.98, 1.0), metallic=0.45, roughness=0.16,
                             emissive=(0.26, 0.32, 0.44))

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=128, closed_profile=True, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    b_trim = MeshBuilder()
    add_micrometer_ticks(b_trim, 36, 1.105, 0.072)
    add_cardinal_brackets(b_main, b_trim, count=4, radius=1.148, angle_offset=math.pi / 4.0)

    # Sculpted Twin-Vessel Gilded Brass Optical Aqueduct Bridge spanning North-South (along Z)
    # 2 abutment piers (z = +-0.98) + 2 inner arch piers (z = +-0.34) with octagonal brass capitals
    for pz, prad, ph in [(-0.98, 0.056, 0.13), (-0.34, 0.048, 0.115), (0.34, 0.048, 0.115), (0.98, 0.056, 0.13)]:
        pb, ib, uvb = make_beveled_prism(sides=8, radius=prad, height=ph, bevel=0.012)
        pb = transform_pts(pb, translate=[0.0, ph * 0.42, pz])
        b_main.add_mesh(pb, ib, uvb, flat=True)
        pc, ic, uvc = make_beveled_prism(sides=8, radius=prad * 1.18, height=0.024, bevel=0.006)
        pc = transform_pts(pc, translate=[0.0, ph * 0.96, pz])
        b_trim.add_mesh(pc, ic, uvc, flat=True)

    # Twin flanking parabolic aqueduct arch spans (North & South) + twin gilded aqueduct deck rails
    for side in (-1.0, 1.0):
        z_a, z_b = side * 0.34, side * 0.98
        for rail_x in (-0.028, 0.028):
            arch_pts = []
            for k in range(13):
                t = k / 12.0
                zz = z_a + (z_b - z_a) * t
                yy = 0.068 + 0.088 * math.sin(t * math.pi)
                arch_pts.append([rail_x, yy, zz])
            pa, ia, uva = make_tube(arch_pts, 0.015, radial_segs=8)
            b_trim.add_mesh(pa, ia, uva)
        # Upper deck chord bar linking abutment to central pier
        pd, id_, uvd = make_beveled_bar(length=0.64, width=0.072, height=0.022, bevel=0.006)
        pd = transform_pts(pd, rot=rot_y(math.pi / 2.0), translate=[0.0, 0.152, side * 0.66])
        b_trim.add_mesh(pd, id_, uvd, flat=True)

    # Soaring central interferometer crown arch (z in [-0.34, +0.34]) + miniature astrolabe oculus ring
    for rail_x in (-0.026, 0.026):
        c_pts = []
        for k in range(17):
            t = k / 16.0
            zz = -0.34 + 0.68 * t
            yy = 0.082 + 0.165 * math.sin(t * math.pi)
            c_pts.append([rail_x, yy, zz])
        pc, ic, uvc = make_tube(c_pts, 0.016, radial_segs=8)
        b_trim.add_mesh(pc, ic, uvc)

    po, io, uvo = make_torus_ring(major_r=0.086, minor_r=0.014, major_segs=32, minor_segs=8)
    po = transform_pts(po, rot=rot_z(math.pi / 2.0), translate=[0.0, 0.255, 0.0])
    b_trim.add_mesh(po, io, uvo)

    b_glow = MeshBuilder()
    p, idx, uv = make_torus_ring(major_r=0.996, minor_r=0.008, major_segs=128, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.017, 0])
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_titanium)
    sc.add_part("brass_trim", b_trim, m_champagne)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_split.glb")


def build_chamber_catenoid():
    sc = GlbScene()
    m_titanium = sc.add_material("bezel_titanium", (0.64, 0.67, 0.74, 1.0), metallic=0.93, roughness=0.20)
    m_champagne = sc.add_material("accent_brass", (0.88, 0.78, 0.66, 1.0), metallic=0.95, roughness=0.16)
    m_glow = sc.add_material("inner_ring_emissive", (0.86, 0.68, 1.0, 1.0), metallic=0.4, roughness=0.18,
                             emissive=(0.38, 0.22, 0.52))

    # Exaggerated sculpted 3D hyperbolic saddle curvature: y(theta) = 0.22 * cos(2 * theta)
    # Matches thinFilmShader.ts (0.22 * uArenaRadius * (x^2 - y^2)) to the millimeter!
    def y_saddle(theta):
        return 0.22 * math.cos(2.0 * theta)

    b_main = MeshBuilder()
    p, idx, uv = make_lathe(CHAMBER_MOLDING, segments=128, closed_profile=True, y_fn=y_saddle, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    # Lower hourglass base ring + 8 sculptural hyperbolic strut ribs connecting saddle bezel to optical table
    base_prof = [(1.02, -0.42), (1.14, -0.42), (1.16, -0.35), (1.04, -0.35)]
    p, idx, uv = make_lathe(base_prof, segments=64, closed_profile=True, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    b_trim = MeshBuilder()
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        yt = y_saddle(ang) - 0.04
        spine = [
            [ca * 1.12, -0.36, sa * 1.12],
            [ca * 0.96, -0.18 + yt * 0.38, sa * 0.96],
            [ca * 1.12, yt, sa * 1.12],
        ]
        p, idx, uv = make_tube(spine, [0.028, 0.021, 0.028], radial_segs=8)
        b_trim.add_mesh(p, idx, uv)

    add_micrometer_ticks(b_trim, 32, 1.105, 0.072, y_fn=y_saddle)

    b_glow = MeshBuilder()
    glow_prof = [(0.992, 0.010), (1.005, 0.017), (0.996, 0.026), (0.986, 0.017)]
    p, idx, uv = make_lathe(glow_prof, segments=84, closed_profile=True, y_fn=y_saddle)
    b_glow.add_mesh(p, idx, uv)

    sc.add_part("bezel", b_main, m_titanium)
    sc.add_part("brass_trim", b_trim, m_champagne)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_catenoid.glb")


def build_chamber_crucible():
    sc = GlbScene()
    m_titanium = sc.add_material("bezel_titanium", (0.58, 0.62, 0.68, 1.0), metallic=0.92, roughness=0.22)
    m_obsidian = sc.add_material("kiln_obsidian", (0.14, 0.16, 0.22, 1.0), metallic=0.84, roughness=0.20)
    m_champagne = sc.add_material("accent_brass", (0.88, 0.78, 0.62, 1.0), metallic=0.95, roughness=0.16)
    m_glow = sc.add_material("inner_ring_emissive", (0.98, 0.72, 0.42, 1.0), metallic=0.35, roughness=0.18,
                             emissive=(0.48, 0.28, 0.14))

    crucible_prof = [
        (0.992, -0.062),
        (1.030, -0.118),
        (1.138, -0.118),
        (1.168, -0.104),
        (1.188, -0.076),
        (1.192, -0.032),
        (1.182,  0.014),
        (1.168,  0.044),
        (1.154,  0.066),
        (1.120,  0.088),
        (1.088,  0.058),
        (1.058,  0.082),
        (1.020,  0.060),
        (0.998,  0.018),
        (0.985, -0.022),
    ]
    b_main = MeshBuilder()
    p, idx, uv = make_lathe(crucible_prof, segments=128, closed_profile=True, uv_u_scale=2.0)
    b_main.add_mesh(p, idx, uv)

    b_obs = MeshBuilder()
    b_trim = MeshBuilder()
    # 16 radial precision thermal-baffle fins around the crucible rim
    for i in range(16):
        ang = i * math.pi / 8.0
        p, idx, uv = make_beveled_bar(length=0.14, width=0.032, height=0.135, bevel=0.007, taper=0.2)
        p = transform_pts(p, rot=rot_y(-ang), translate=[math.cos(ang) * 1.165, -0.004, math.sin(ang) * 1.165])
        b_obs.add_mesh(p, idx, uv, flat=True)

    # 4 heavy diagonal optical-clamp buttress lugs with satin-champagne micrometer bolts
    for i in range(4):
        ang = math.pi / 4.0 + i * math.pi / 2.0
        ca, sa = math.cos(ang), math.sin(ang)
        p, idx, uv = make_beveled_prism(sides=6, radius=0.115, height=0.195, bevel=0.022)
        p = transform_pts(p, rot=rot_y(ang), translate=[ca * 1.16, 0.01, sa * 1.16])
        b_obs.add_mesh(p, idx, uv, flat=True)
        p2, idx2, uv2 = make_beveled_prism(sides=6, radius=0.050, height=0.068, bevel=0.013)
        p2 = transform_pts(p2, rot=rot_y(ang), translate=[ca * 1.16, 0.125, sa * 1.16])
        b_trim.add_mesh(p2, idx2, uv2, flat=True)

    b_glow = MeshBuilder()
    p, idx, uv = make_torus_ring(major_r=1.088, minor_r=0.012, major_segs=80, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.064, 0])
    b_glow.add_mesh(p, idx, uv)
    p2, idx2, uv2 = make_torus_ring(major_r=0.996, minor_r=0.009, major_segs=80, minor_segs=8)
    p2 = transform_pts(p2, translate=[0, 0.020, 0])
    b_glow.add_mesh(p2, idx2, uv2)

    sc.add_part("bezel", b_main, m_titanium)
    sc.add_part("obsidian_armor", b_obs, m_obsidian)
    sc.add_part("brass_trim", b_trim, m_champagne)
    sc.add_part("rim_glow", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "chamber_crucible.glb")


# =============================================================================
# 2. FOUR ARCHITECTURAL & GAMEPLAY PROPS
# =============================================================================

def build_tension_pin():
    """Machined dark-obsidian collar + brushed champagne-gold optical tension cap (zero flat white push-pin!)."""
    sc = GlbScene()
    m_obs = sc.add_material("pin_obsidian", (0.06, 0.08, 0.12, 1.0), metallic=0.90, roughness=0.18)
    m_champ = sc.add_material("pin_champagne", (0.76, 0.62, 0.40, 1.0), metallic=0.95, roughness=0.18)
    m_crystal = sc.add_material("pin_quartz", (0.16, 0.10, 0.04, 1.0), metallic=0.25, roughness=0.06,
                                emissive=(0.12, 0.08, 0.02))

    b_body = MeshBuilder()
    prof = [
        (0.01, -0.36),
        (0.46, -0.34),
        (0.54, -0.20),
        (0.36, -0.04),
        (0.50,  0.05),
        (0.32,  0.16),
        (0.26,  0.34),
        (0.42,  0.46),
        (0.34,  0.54),
        (0.01,  0.54),
    ]
    p, idx, uv = make_lathe(prof, segments=28)
    b_body.add_mesh(p, idx, uv)

    b_champ = MeshBuilder()
    # Sculpted brushed champagne-gold meniscus collar + crown bezel framing the optical pin lens
    p, idx, uv = make_torus_ring(major_r=0.48, minor_r=0.062, major_segs=28, minor_segs=8)
    p = transform_pts(p, translate=[0, 0.05, 0])
    b_champ.add_mesh(p, idx, uv)
    p2, idx2, uv2 = make_torus_ring(major_r=0.35, minor_r=0.058, major_segs=28, minor_segs=8)
    p2 = transform_pts(p2, translate=[0, 0.52, 0])
    b_champ.add_mesh(p2, idx2, uv2)
    for i in range(6):
        ang = i * math.pi / 3.0
        pf, if_, uvf = make_beveled_bar(length=0.11, width=0.055, height=0.28, bevel=0.012)
        pf = transform_pts(pf, rot=rot_y(ang), translate=[math.cos(ang) * 0.28, 0.28, math.sin(ang) * 0.28])
        b_champ.add_mesh(pf, if_, uvf, flat=True)

    b_crys = MeshBuilder()
    # Smooth recessed obsidian-champagne optical cabochon lens cap
    cap_prof = [
        (0.01, 0.48), (0.28, 0.50), (0.30, 0.56), (0.24, 0.65), (0.12, 0.71), (0.01, 0.73)
    ]
    pc, ic, uvc = make_lathe(cap_prof, segments=28)
    b_crys.add_mesh(pc, ic, uvc, flat=False)

    sc.add_part("spindle", b_body, m_obs)
    sc.add_part("collar", b_champ, m_champ)
    sc.add_part("crystal_tip", b_crys, m_crystal)
    sc.write_glb(OUT_DIR / "tension_pin.glb")


def build_rotating_arm():
    """Machined burnished champagne-gold & mirror-obsidian horological sweeper arm (zero pale white!)."""
    sc = GlbScene()
    m_champ = sc.add_material("arm_champagne", (0.72, 0.58, 0.36, 1.0), metallic=0.95, roughness=0.20)
    m_obs = sc.add_material("arm_obsidian", (0.06, 0.08, 0.13, 1.0), metallic=0.90, roughness=0.18)
    m_glow = sc.add_material("arm_edge_glow", (0.86, 0.68, 0.36, 1.0), metallic=0.5, roughness=0.16,
                             emissive=(0.24, 0.16, 0.05))

    b_champ = MeshBuilder()
    b_ti = MeshBuilder()
    b_glow = MeshBuilder()

    p, idx, uv = make_beveled_prism(sides=16, radius=0.14, height=0.12, bevel=0.02)
    p = transform_pts(p, translate=[0, 0.05, 0])
    b_ti.add_mesh(p, idx, uv, flat=True)
    p2, idx2, uv2 = make_beveled_prism(sides=8, radius=0.085, height=0.08, bevel=0.015)
    p2 = transform_pts(p2, translate=[0, 0.13, 0])
    b_champ.add_mesh(p2, idx2, uv2, flat=True)

    pb, ib, uvb = make_beveled_bar(length=0.98, width=0.085, height=0.055, bevel=0.015, taper=0.42)
    pb = transform_pts(pb, translate=[0.50, 0.045, 0.0])
    b_champ.add_mesh(pb, ib, uvb, flat=True)

    pr, ir, uvr = make_beveled_bar(length=0.82, width=0.032, height=0.042, bevel=0.008, taper=0.45)
    pr = transform_pts(pr, translate=[0.44, 0.082, 0.0])
    b_ti.add_mesh(pr, ir, uvr, flat=True)

    pt, it, uvt = make_beveled_bar(length=0.26, width=0.10, height=0.06, bevel=0.015, taper=-0.2)
    pt = transform_pts(pt, translate=[-0.15, 0.045, 0.0])
    b_ti.add_mesh(pt, it, uvt, flat=True)
    pc, ic, uvc = make_beveled_prism(sides=8, radius=0.068, height=0.075, bevel=0.014)
    pc = transform_pts(pc, translate=[-0.27, 0.045, 0.0])
    b_champ.add_mesh(pc, ic, uvc, flat=True)

    tip_spine = [
        [0.92, 0.05, -0.06],
        [1.00, 0.02, 0.0],
        [0.92, 0.05, 0.06],
    ]
    pv, iv, uvv = make_tube(tip_spine, [0.016, 0.026, 0.016], radial_segs=8)
    b_glow.add_mesh(pv, iv, uvv)

    sc.add_part("blade", b_champ, m_champ)
    sc.add_part("hub_copper", b_ti, m_obs)
    sc.add_part("plow_tip", b_glow, m_glow)
    sc.write_glb(OUT_DIR / "rotating_arm.glb")


def build_dew_orb():
    sc = GlbScene()
    m_plat = sc.add_material("dew_filigree", (0.88, 0.90, 0.95, 1.0), metallic=0.96, roughness=0.12)
    m_core = sc.add_material("dew_core", (0.98, 0.96, 0.88, 1.0), metallic=0.12, roughness=0.05,
                             emissive=(0.82, 0.78, 0.56))

    b_core = MeshBuilder()
    pc, ic, uvc = make_crystal(sides=10, radius=0.64, height_top=0.84, height_bot=0.74, girdle=0.18)
    b_core.add_mesh(pc, ic, uvc, flat=True)

    b_plat = MeshBuilder()
    r1, i1, uv1 = make_torus_ring(major_r=0.94, minor_r=0.052, major_segs=32, minor_segs=8)
    r1 = transform_pts(r1, rot=rot_x(0.75) @ rot_z(0.45))
    b_plat.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=0.94, minor_r=0.052, major_segs=32, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(-0.75) @ rot_z(-0.45))
    b_plat.add_mesh(r2, i2, uv2)

    sc.add_part("dew_core", b_core, m_core)
    sc.add_part("dew_cage", b_plat, m_plat)
    sc.write_glb(OUT_DIR / "dew_orb.glb")


def build_cathedral_vault():
    """
    SUSPENDED SCULPTURAL 3D OPTICAL VESSEL CHALICE & DEEP SUBMERGED ASTROLABE WELL
    (r <= 3.16m ONLY — ZERO giant dark dish blocking @env-architect's 5 full-screen worlds,
    ZERO ugly road-stripe pillar blocks, ZERO grey-blue suction feet!)
    - Deep multi-tiered 3D optical vessel interior descending from y = -0.10 down to y = -1.86m
      with 12 fluted vertical brass/titanium ribs & 3 submerged luminous depth calibration rings.
    - Sculpted tapered outer chalice astrolabe hull (y = -0.10 -> -1.94) suspending the vessel
      cleanly in mid-air over each Act's breathtaking architectural world!
    - 4 minimal, elegant beveled gimbal pivot trunnions around r = 3.06m.
    - Sculpted 3D multi-lens sapphire condenser basin resting at y = -1.84m.
    """
    sc = GlbScene()
    m_hull = sc.add_material("vessel_hull", (0.14, 0.16, 0.22, 1.0), metallic=0.82, roughness=0.28)
    m_titanium = sc.add_material("workbench_titanium", (0.36, 0.42, 0.50, 1.0), metallic=0.90, roughness=0.24)
    m_champagne = sc.add_material("workbench_champagne", (0.76, 0.62, 0.38, 1.0), metallic=0.94, roughness=0.18)
    m_glass = sc.add_material("condenser_glass", (0.20, 0.42, 0.62, 1.0), metallic=0.20, roughness=0.06,
                              emissive=(0.10, 0.24, 0.38))
    m_well_glow = sc.add_material("well_depth_ring", (0.94, 0.80, 0.52, 1.0), metallic=0.75, roughness=0.16,
                                  emissive=(0.55, 0.42, 0.22))

    b_hull = MeshBuilder()
    b_titanium = MeshBuilder()
    b_champagne = MeshBuilder()
    b_glass = MeshBuilder()
    b_well_glow = MeshBuilder()

    # 1. Suspended Sculpted Outer Chalice Hull & Deep Fluted Inner Vessel Wall (r <= 3.12m!)
    #    Silky 128-segment revolved profile with smooth rounded chamfers so zero 1px dark rim-aliasing occurs!
    chalice_prof = [
        (2.42, -1.86),  # inner floor collar opening (caustics disc sits cleanly at y = -1.85m!)
        (2.58, -1.82),  # inner lower vessel wall
        (2.67, -1.16),  # inner mid vessel wall
        (2.74, -0.44),  # inner upper vessel wall
        (2.82, -0.20),  # inner top seating bevel tucked smoothly under chamber bezel
        (2.98, -0.19),  # upper shoulder inner
        (3.07, -0.22),  # rounded outer shoulder A
        (3.12, -0.32),  # rounded outer shoulder B
        (3.11, -0.48),  # sculpted upper chalice curve
        (3.02, -0.86),  # tapered sculpted chalice mid hull
        (2.86, -1.36),  # tapered sculpted chalice lower hull
        (2.64, -1.80),  # rounded underside curve A
        (2.54, -1.91),  # rounded underside curve B
        (2.42, -1.94),  # underside inner rim
    ]
    p, idx, uv = make_lathe(chalice_prof, segments=128, closed_profile=True, uv_u_scale=4.0)
    b_hull.add_mesh(p, idx, uv, flat=False)

    # 2. DEEP 3D VESSEL INTERIOR ARCHITECTURE (visible straight through the translucent soap film!)
    #    - 12 fluted vertical brass & brushed-titanium interior ribs descending y = -0.16 -> -1.82m
    for i in range(12):
        ang = i * (2.0 * math.pi / 12.0)
        ca, sa = math.cos(ang), math.sin(ang)
        rib_pts = [
            [ca * 2.74, -0.16, sa * 2.74],
            [ca * 2.70, -0.68, sa * 2.70],
            [ca * 2.64, -1.26, sa * 2.64],
            [ca * 2.48, -1.82, sa * 2.48],
        ]
        pr, ir, uvr = make_tube(rib_pts, [0.052, 0.064, 0.060, 0.048], radial_segs=6)
        (b_champagne if i % 3 == 0 else b_titanium).add_mesh(pr, ir, uvr)

    #    - 3 Luminous Submerged Graduation Depth Rings descending inside the vessel wall
    for ry, rrad, minor_r in [
        (-0.52, 2.70, 0.026),
        (-1.12, 2.64, 0.028),
        (-1.70, 2.52, 0.032),
    ]:
        pg, ig, uvg = make_torus_ring(major_r=rrad, minor_r=minor_r, major_segs=64, minor_segs=8)
        pg = transform_pts(pg, translate=[0, ry, 0])
        b_well_glow.add_mesh(pg, ig, uvg)

    #    - Sculpted 3D Multi-Lens Condenser Basin Hardware resting at y = -1.84m (bottom of well!)
    for r_lens, mr_lens in [(2.18, 0.048), (1.38, 0.038), (0.62, 0.030)]:
        plb, ilb, uvlb = make_torus_ring(major_r=r_lens, minor_r=mr_lens, major_segs=56, minor_segs=8, bevel_aspect=0.75)
        plb = transform_pts(plb, translate=[0, -1.82, 0])
        b_champagne.add_mesh(plb, ilb, uvlb)

    basin_lens_prof = [
        (0.01, -1.85), (0.58, -1.84), (0.56, -1.78), (0.36, -1.72), (0.01, -1.69)
    ]
    pbl, ibl, uvbl = make_lathe(basin_lens_prof, segments=36)
    b_glass.add_mesh(pbl, ibl, uvbl, flat=False)

    for i in range(4):
        ang = i * math.pi / 2.0 + math.pi / 4.0
        pv, iv, uvv = make_beveled_bar(length=1.54, width=0.045, height=0.035, bevel=0.008)
        pv = transform_pts(pv, rot=rot_y(-ang), translate=[math.cos(ang) * 1.40, -1.82, math.sin(ang) * 1.40])
        b_titanium.add_mesh(pv, iv, uvv, flat=True)

    # 3. Sleek Outer Astrolabe Gimbal Ring & 4 Elegant Cardinal Gimbal Trunnion Bearings (r = 3.16m)
    pr_out, ir_out, uvr_out = make_torus_ring(major_r=3.14, minor_r=0.044, major_segs=128, minor_segs=12, bevel_aspect=1.15)
    pr_out = transform_pts(pr_out, translate=[0, -0.28, 0])
    b_champagne.add_mesh(pr_out, ir_out, uvr_out)

    for i in range(4):
        ang = i * math.pi / 2.0 + math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        pj, ij, uvj = make_beveled_prism(sides=8, radius=0.14, height=0.18, bevel=0.028)
        pj = transform_pts(pj, rot=rot_y(ang), translate=[ca * 3.22, -0.24, sa * 3.22])
        b_champagne.add_mesh(pj, ij, uvj, flat=True)
        # Sleek external brass rib curving under the chalice hull
        ext_rib = [
            [ca * 3.18, -0.32, sa * 3.18],
            [ca * 3.06, -0.92, sa * 3.06],
            [ca * 2.68, -1.78, sa * 2.68],
        ]
        per, ier, uver = make_tube(ext_rib, [0.056, 0.046, 0.038], radial_segs=8)
        b_champagne.add_mesh(per, ier, uver)

    sc.add_part("vessel_hull", b_hull, m_hull)
    sc.add_part("workbench_titanium", b_titanium, m_titanium)
    sc.add_part("workbench_champagne", b_champagne, m_champagne)
    sc.add_part("condenser_glass", b_glass, m_glass)
    sc.add_part("well_depth_ring", b_well_glow, m_well_glow)
    sc.write_glb(OUT_DIR / "cathedral_vault.glb")


# =============================================================================
# 3. FIVE ARTICULATED SCULPTED 3D ENEMIES (CRISP OBSIDIAN / TITANIUM SILHOUETTES)
# =============================================================================

def build_enemy_spider():
    """Capillary Spider: obsidian segmented carapace + alternating articulated stepping legs_a/legs_b + ruby optics."""
    sc = GlbScene()
    m_shell = sc.add_material("spider_obsidian", (0.085, 0.095, 0.145, 1.0), metallic=0.88, roughness=0.18)
    m_titanium = sc.add_material("spider_titanium", (0.58, 0.62, 0.70, 1.0), metallic=0.92, roughness=0.20)
    m_eye = sc.add_material("spider_lens", (1.0, 0.24, 0.40, 1.0), metallic=0.15, roughness=0.06,
                            emissive=(1.0, 0.18, 0.34))

    b_shell = MeshBuilder()
    b_legs_a = MeshBuilder()
    b_legs_b = MeshBuilder()
    b_eye = MeshBuilder()

    # Angular faceted cephalothorax (front body along +Z)
    ceph_prof = [
        (0.01, -0.14), (0.38, -0.10), (0.48, 0.08), (0.36, 0.26), (0.16, 0.34), (0.01, 0.36)
    ]
    p, idx, uv = make_lathe(ceph_prof, segments=12, r_scale_fn=lambda t: 1.0 + 0.12 * math.cos(6 * t))
    p = transform_pts(p, scale=[0.98, 0.94, 1.18], translate=[0, 0.24, 0.24])
    b_shell.add_mesh(p, idx, uv, flat=True)

    # 3 overlapping armored obsidian abdomen plates
    for k, (zc, scx, scy, scz) in enumerate([
        (-0.18, 0.94, 0.88, 0.62),
        (-0.48, 1.08, 1.00, 0.74),
        (-0.78, 0.74, 0.74, 0.66),
    ]):
        plate_prof = [
            (0.01, -0.14), (0.44, -0.08), (0.56, 0.08), (0.46, 0.30), (0.20, 0.40), (0.01, 0.42)
        ]
        pp, ip, uvp = make_lathe(plate_prof, segments=12, r_scale_fn=lambda t: 1.0 + 0.14 * math.cos(6 * t))
        pp = transform_pts(pp, rot=rot_x(-0.14 * k), scale=[scx, scy, scz], translate=[0, 0.28 + 0.03 * (1 - abs(k - 1)), zc])
        b_shell.add_mesh(pp, ip, uvp, flat=True)

    # Dorsal titanium spine keel + twin forward chelicera pincers
    keel, ik, uvk = make_beveled_bar(length=0.82, width=0.11, height=0.15, bevel=0.024, taper=0.35)
    keel = transform_pts(keel, rot=rot_y(math.pi / 2), translate=[0, 0.60, -0.34])
    b_shell.add_mesh(keel, ik, uvk, flat=True)

    p, idx, uv = make_crystal(sides=6, radius=0.20, height_top=0.30, height_bot=0.12)
    p = transform_pts(p, rot=rot_x(0.45), translate=[0, 0.46, 0.42])
    b_eye.add_mesh(p, idx, uv, flat=True)
    for sx in (-0.19, 0.19):
        pe, ie, uve = make_crystal(sides=6, radius=0.11, height_top=0.16, height_bot=0.06)
        pe = transform_pts(pe, rot=rot_x(0.62), translate=[sx, 0.38, 0.54])
        b_eye.add_mesh(pe, ie, uve, flat=True)

    # 8 arched articulated brushed-titanium stiletto legs split into alternating gait pairs (legs_a / legs_b)
    leg_angles = [-0.66, -0.20, 0.22, 0.68]
    for side in (-1, 1):
        fang = [[side * 0.16, 0.24, 0.58], [side * 0.28, 0.19, 0.84], [side * 0.10, 0.08, 0.98]]
        pf, if_, uvf = make_tube(fang, [0.070, 0.050, 0.015], radial_segs=6)
        b_legs_a.add_mesh(pf, if_, uvf)

        for li, z_ang in enumerate(leg_angles):
            reach = 1.24 + (0.16 if li in (1, 2) else 0.0)
            ca = math.cos(z_ang)
            sa = math.sin(z_ang)
            p0 = [side * 0.28, 0.26, 0.18 + sa * 0.24]
            p1 = [side * (0.74 * ca + 0.18), 0.86, 0.12 + sa * 0.58]
            p2 = [side * (1.12 * ca + 0.10), 0.56, sa * 1.00]
            p3 = [side * (reach * ca), 0.0, sa * reach * 1.08]
            pl, il, uvl = make_curved_leg(p0, p1, p2, p3, r_start=0.076, r_mid=0.058, r_tip=0.016)
            # Alternating diagonal tripod gait grouping!
            target_legs = b_legs_a if ((li + (0 if side < 0 else 1)) % 2 == 0) else b_legs_b
            target_legs.add_mesh(pl, il, uvl)

    sc.add_part("carapace", b_shell, m_shell)
    sc.add_part("legs_a", b_legs_a, m_titanium)
    sc.add_part("legs_b", b_legs_b, m_titanium)
    sc.add_part("lens_core", b_eye, m_eye)
    sc.write_glb(OUT_DIR / "enemy_spider.glb")


def build_enemy_leech():
    """Meniscus Leech: deep obsidian 12-fluted siphon bell + satin-platinum ribs + pulsing violet prism core."""
    sc = GlbScene()
    m_shell = sc.add_material("leech_obsidian", (0.095, 0.082, 0.165, 1.0), metallic=0.88, roughness=0.18)
    m_rim = sc.add_material("leech_platinum", (0.64, 0.68, 0.76, 1.0), metallic=0.92, roughness=0.20)
    m_core = sc.add_material("leech_siphon_core", (0.78, 0.36, 1.0, 1.0), metallic=0.12, roughness=0.06,
                             emissive=(0.74, 0.30, 1.0))

    b_shell = MeshBuilder()
    b_rim = MeshBuilder()
    b_core = MeshBuilder()

    bell_prof = [
        (0.32, 0.0),
        (1.02, 0.04),
        (1.10, 0.18),
        (0.92, 0.40),
        (0.64, 0.58),
        (0.44, 0.68),
        (0.28, 0.54),
        (0.22, 0.26),
    ]
    p, idx, uv = make_lathe(bell_prof, segments=48, r_scale_fn=lambda t: 1.0 + 0.18 * math.cos(12 * t))
    b_shell.add_mesh(p, idx, uv)

    for i in range(6):
        ang = i * math.pi / 3.0
        ca, sa = math.cos(ang), math.sin(ang)
        spine = [
            [ca * 1.18, 0.04, sa * 1.18],
            [ca * 0.98, 0.46, sa * 0.98],
            [ca * 0.52, 0.78, sa * 0.52],
            [ca * 0.30, 0.68, sa * 0.30],
        ]
        pr, ir, uvr = make_tube(spine, [0.054, 0.076, 0.054, 0.032], radial_segs=8)
        b_rim.add_mesh(pr, ir, uvr)

    # Sculpted dark-chrome optical aperture bezel gripping the recessed violet prism core
    pr2, ir2, uvr2 = make_torus_ring(major_r=0.42, minor_r=0.068, major_segs=28, minor_segs=8, bevel_aspect=1.25)
    pr2 = transform_pts(pr2, translate=[0, 0.66, 0])
    b_rim.add_mesh(pr2, ir2, uvr2)

    pc, ic, uvc = make_crystal(sides=10, radius=0.32, height_top=0.38, height_bot=0.22, girdle=0.10)
    pc = transform_pts(pc, translate=[0, 0.56, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("siphon_shell", b_shell, m_shell)
    sc.add_part("siphon_ribs", b_rim, m_rim)
    sc.add_part("siphon_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_leech.glb")


def build_enemy_sentinel():
    """Prism Sentinel: brushed-champagne & dark-mercury gyroscopic gimbal rings + pulsing refractive prism core."""
    sc = GlbScene()
    m_champ = sc.add_material("sentinel_champagne", (0.76, 0.72, 0.64, 1.0), metallic=0.94, roughness=0.18)
    m_mercury = sc.add_material("sentinel_dark_mercury", (0.16, 0.19, 0.28, 1.0), metallic=0.95, roughness=0.15)
    m_prism = sc.add_material("sentinel_prism", (0.48, 0.92, 1.0, 1.0), metallic=0.12, roughness=0.05,
                              emissive=(0.32, 0.80, 1.0))

    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_core = MeshBuilder()

    p, idx, uv = make_torus_ring(major_r=1.00, minor_r=0.095, major_segs=36, minor_segs=8, bevel_aspect=1.45)
    p = transform_pts(p, translate=[0, 0.52, 0])
    b_outer.add_mesh(p, idx, uv)
    for i in range(4):
        ang = i * math.pi / 2.0
        pt, it, uvt = make_crystal(sides=4, radius=0.12, height_top=0.34, height_bot=0.12)
        pt = transform_pts(pt, rot=rot_y(-ang) @ rot_z(-math.pi / 2),
                           translate=[math.cos(ang) * 1.10, 0.52, math.sin(ang) * 1.10])
        b_outer.add_mesh(pt, it, uvt, flat=True)

    # Twin tilted optical vernier gimbal rings cradling a cut 10-faceted sapphire-diamond prism
    p2, idx2, uv2 = make_torus_ring(major_r=0.74, minor_r=0.072, major_segs=36, minor_segs=8)
    p2 = transform_pts(p2, rot=rot_x(math.pi * 0.34), translate=[0, 0.52, 0])
    b_inner.add_mesh(p2, idx2, uv2)

    p3, idx3, uv3 = make_torus_ring(major_r=0.58, minor_r=0.044, major_segs=32, minor_segs=8)
    p3 = transform_pts(p3, rot=rot_x(-math.pi * 0.36) @ rot_z(0.55), translate=[0, 0.52, 0])
    b_inner.add_mesh(p3, idx3, uv3)

    pc, ic, uvc = make_crystal(sides=10, radius=0.38, height_top=0.66, height_bot=0.52, girdle=0.14)
    pc = transform_pts(pc, translate=[0, 0.52, 0])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("ring_outer", b_outer, m_champ)
    sc.add_part("ring_inner", b_inner, m_mercury)
    sc.add_part("prism_core", b_core, m_prism)
    sc.write_glb(OUT_DIR / "enemy_sentinel.glb")


def build_enemy_skimmer():
    """Rival Skimmer: dark-chrome obsidian stiletto catamaran + orbiting dark-chrome skimmer blades + violet core."""
    sc = GlbScene()
    m_blade = sc.add_material("skimmer_dark_chrome", (0.12, 0.14, 0.21, 1.0), metallic=0.95, roughness=0.14)
    m_plat = sc.add_material("skimmer_platinum", (0.72, 0.76, 0.84, 1.0), metallic=0.94, roughness=0.18)
    m_core = sc.add_material("skimmer_wake_core", (0.86, 0.36, 1.0, 1.0), metallic=0.10, roughness=0.06,
                             emissive=(0.82, 0.28, 1.0))

    b_blade = MeshBuilder()
    b_plat = MeshBuilder()
    b_orbit_blades = MeshBuilder()
    b_core = MeshBuilder()

    for sx in (-0.46, 0.46):
        hull_spine = [
            [sx * 0.78, 0.08, -1.02],
            [sx * 1.08, 0.17, -0.25],
            [sx * 0.94, 0.15,  0.52],
            [sx * 0.30, 0.05,  1.28],
        ]
        ph, ih, uvh = make_tube(hull_spine, [0.068, 0.155, 0.12, 0.014], radial_segs=6)
        b_blade.add_mesh(ph, ih, uvh)

    p, idx, uv = make_beveled_bar(length=1.14, width=0.48, height=0.10, bevel=0.024)
    p = transform_pts(p, translate=[0.0, 0.25, -0.10])
    b_plat.add_mesh(p, idx, uv, flat=True)

    prow_spine = [
        [0.0, 0.28, -0.72],
        [0.0, 0.38,  0.05],
        [0.0, 0.24,  0.88],
        [0.0, 0.10,  1.44],
    ]
    pp, ip, uvp = make_tube(prow_spine, [0.098, 0.165, 0.088, 0.012], radial_segs=6)
    b_blade.add_mesh(pp, ip, uvp)

    fin_spine = [
        [0.0, 0.32, -0.24],
        [0.0, 0.66, -0.62],
        [0.0, 0.86, -1.02],
    ]
    pf, if_, uvf = make_tube(fin_spine, [0.070, 0.050, 0.014], radial_segs=6)
    b_plat.add_mesh(pf, if_, uvf)

    # 3 orbiting dark-chrome skimmer scythe blades (animated in NewtonRenderer!)
    for i in range(3):
        ang = i * (2.0 * math.pi / 3.0)
        ca, sa = math.cos(ang), math.sin(ang)
        pb, ib, uvb = make_beveled_bar(length=0.68, width=0.11, height=0.036, bevel=0.008, taper=0.72)
        pb = transform_pts(pb, rot=rot_y(-ang + math.pi * 0.5), translate=[ca * 1.05, 0.32, sa * 1.05])
        b_orbit_blades.add_mesh(pb, ib, uvb, flat=True)

    pc, ic, uvc = make_crystal(sides=6, radius=0.25, height_top=0.38, height_bot=0.18)
    pc = transform_pts(pc, rot=rot_x(-0.55), translate=[0.0, 0.40, -0.32])
    b_core.add_mesh(pc, ic, uvc, flat=True)

    sc.add_part("twin_hulls", b_blade, m_blade)
    sc.add_part("gold_bridge", b_plat, m_plat)
    sc.add_part("skimmer_blades", b_orbit_blades, m_blade)
    sc.add_part("wake_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_skimmer.glb")


def build_enemy_mite():
    """Thermal Mite: blackened-obsidian volcanic beetle + brushed-titanium alternating legs + amber-crimson spines."""
    sc = GlbScene()
    m_armor = sc.add_material("mite_obsidian", (0.10, 0.11, 0.15, 1.0), metallic=0.88, roughness=0.20)
    m_titanium = sc.add_material("mite_titanium", (0.56, 0.58, 0.66, 1.0), metallic=0.92, roughness=0.22)
    m_magma = sc.add_material("mite_magma", (1.0, 0.38, 0.16, 1.0), metallic=0.1, roughness=0.08,
                              emissive=(1.0, 0.34, 0.12))

    b_armor = MeshBuilder()
    b_legs_a = MeshBuilder()
    b_legs_b = MeshBuilder()
    b_magma = MeshBuilder()

    shell_prof = [
        (0.01, 0.02), (0.72, 0.06), (0.86, 0.25), (0.70, 0.50), (0.38, 0.64), (0.01, 0.68)
    ]
    p, idx, uv = make_lathe(shell_prof, segments=10, r_scale_fn=lambda t: 1.0 + 0.10 * math.cos(5 * t))
    p = transform_pts(p, scale=[0.96, 0.92, 1.20])
    b_armor.add_mesh(p, idx, uv, flat=True)

    spine_specs = [
        (0.0, 0.66, 0.0, 0.25, 0.55, 0.0, 0.0),
        (0.38, 0.48, 0.28, 0.17, 0.42, 0.35, -0.42),
        (-0.38, 0.48, 0.28, 0.17, 0.42, 0.35, 0.42),
        (0.42, 0.46, -0.24, 0.17, 0.44, -0.35, -0.45),
        (-0.42, 0.46, -0.24, 0.17, 0.44, -0.35, 0.45),
        (0.0, 0.46, -0.62, 0.19, 0.48, -0.55, 0.0),
        (0.0, 0.48, 0.60, 0.16, 0.38, 0.55, 0.0),
    ]
    for x, y, z, r, h, rx, rz in spine_specs:
        pc, ic, uvc = make_crystal(sides=5, radius=r, height_top=h, height_bot=0.14)
        pc = transform_pts(pc, rot=rot_x(rx) @ rot_z(rz), translate=[x, y, z])
        b_magma.add_mesh(pc, ic, uvc, flat=True)

    for sx in (-1, 1):
        mand = [[sx * 0.26, 0.18, 0.70], [sx * 0.46, 0.16, 1.06], [sx * 0.16, 0.12, 1.26]]
        pm, im, uvm = make_tube(mand, [0.088, 0.064, 0.016], radial_segs=6)
        b_legs_a.add_mesh(pm, im, uvm)
        for li, lz in enumerate((-0.38, 0.04, 0.44)):
            pl, il, uvl = make_curved_leg(
                [sx * 0.54, 0.22, lz],
                [sx * 0.92, 0.48, lz * 1.15],
                [sx * 1.12, 0.28, lz * 1.32],
                [sx * 1.18, 0.0, lz * 1.40],
                r_start=0.078, r_mid=0.060, r_tip=0.018, steps=10
            )
            target_legs = b_legs_a if ((li + (0 if sx < 0 else 1)) % 2 == 0) else b_legs_b
            target_legs.add_mesh(pl, il, uvl)

    sc.add_part("carapace", b_armor, m_armor)
    sc.add_part("legs_a", b_legs_a, m_titanium)
    sc.add_part("legs_b", b_legs_b, m_titanium)
    sc.add_part("magma_spines", b_magma, m_magma)
    sc.write_glb(OUT_DIR / "enemy_mite.glb")


# =============================================================================
# 4. FIVE COLOSSAL BOSSES (CRISP OBSIDIAN / TITANIUM / CHAMPAGNE SILHOUETTES)
# =============================================================================

def build_boss_broodmother():
    """
    Act 1 Boss — The Capillary Broodmother:
    Sculpted dark obsidian-and-brushed-titanium arachnid matriarch with champagne filigree crest,
    8 multi-jointed curved legs with sharp scythe claws, and glowing ruby-crimson optic cluster.
    """
    sc = GlbScene()
    m_obsidian = sc.add_material("boss_obsidian", (0.05, 0.06, 0.10, 1.0), metallic=0.88, roughness=0.22)
    m_titanium = sc.add_material("boss_titanium", (0.34, 0.38, 0.45, 1.0), metallic=0.90, roughness=0.26)
    m_champ = sc.add_material("boss_champagne", (0.64, 0.54, 0.38, 1.0), metallic=0.92, roughness=0.22)
    m_core = sc.add_material("boss_ruby_amber", (1.0, 0.24, 0.36, 1.0), metallic=0.15, roughness=0.06,
                             emissive=(1.0, 0.20, 0.34))

    b_body = MeshBuilder()
    b_ti = MeshBuilder()
    b_champ = MeshBuilder()
    b_core = MeshBuilder()

    tergites = [
        (0.46, 0.34, 0.58, 0.44, 0.52, 0.14),
        (0.04, 0.42, 0.68, 0.52, 0.46, 0.04),
        (-0.34, 0.48, 0.86, 0.62, 0.58, -0.06),
        (-0.78, 0.46, 0.78, 0.56, 0.56, -0.18),
        (-1.18, 0.36, 0.50, 0.40, 0.50, -0.32),
    ]
    for zc, yc, rx, ry, rz, pitch in tergites:
        plate_prof = [
            (0.01, -0.16), (0.64, -0.10), (0.98, 0.08), (0.86, 0.36), (0.46, 0.58), (0.01, 0.64)
        ]
        p, idx, uv = make_lathe(plate_prof, segments=14, r_scale_fn=lambda t: 1.0 + 0.14 * math.cos(7 * t))
        p = transform_pts(p, rot=rot_x(pitch), scale=[rx, ry, rz], translate=[0, yc, zc])
        b_body.add_mesh(p, idx, uv, flat=True)

        tr, itr, uvtr = make_torus_ring(major_r=rx * 0.82, minor_r=0.036, major_segs=24, minor_segs=6)
        tr = transform_pts(tr, rot=rot_x(pitch), scale=[1.0, 1.0, rz / max(rx, 0.1)], translate=[0, yc + 0.04, zc])
        b_ti.add_mesh(tr, itr, uvtr)

    crest_spine = [
        [0.0, 0.62,  0.62],
        [0.0, 0.94,  0.18],
        [0.0, 1.10, -0.34],
        [0.0, 0.96, -0.86],
        [0.0, 0.62, -1.28],
    ]
    pk, ik, uvk = make_tube(crest_spine, [0.048, 0.075, 0.085, 0.068, 0.025], radial_segs=6)
    b_champ.add_mesh(pk, ik, uvk)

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
        b_champ.add_mesh(pr, ir, uvr)

    ph, ih, uvh = make_torus_ring(major_r=0.76, minor_r=0.048, major_segs=36, minor_segs=8, bevel_aspect=1.4)
    ph = transform_pts(ph, rot=rot_x(0.32), translate=[0, 0.86, -0.18])
    b_champ.add_mesh(ph, ih, uvh)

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

    # Recessed machined optical iris aperture collar housing the Broodmother's dorsal ruby prism lens
    piris, iiris, uviris = make_torus_ring(major_r=0.36, minor_r=0.056, major_segs=32, minor_segs=8, bevel_aspect=1.35)
    piris = transform_pts(piris, translate=[0, 1.02, -0.36])
    b_champ.add_mesh(piris, iiris, uviris)

    # Recessed smooth blown-glass dichroic ruby optical cabochon lens nested inside the machined iris collar
    ruby_prof = [
        (0.01, -0.10), (0.24, -0.06), (0.30, 0.04), (0.27, 0.14), (0.18, 0.21), (0.08, 0.24), (0.01, 0.25)
    ]
    pc, ic, uvc = make_lathe(ruby_prof, segments=32)
    pc = transform_pts(pc, translate=[0, 1.02, -0.36])
    b_core.add_mesh(pc, ic, uvc, flat=False)

    for side in (-1, 1):
        fang = [[side * 0.24, 0.34, 0.82], [side * 0.46, 0.28, 1.24], [side * 0.16, 0.06, 1.46]]
        pf, if_, uvf = make_tube(fang, [0.105, 0.074, 0.016], radial_segs=8)
        b_ti.add_mesh(pf, if_, uvf)

        for li, z_ang in enumerate([-0.72, -0.26, 0.20, 0.68]):
            reach = 1.78 + (0.20 if li in (1, 2) else 0.0)
            ca, sa = math.cos(z_ang), math.sin(z_ang)
            knee_x = side * (1.06 * ca + 0.24)
            knee_y = 1.32 + (0.12 if li in (1, 2) else 0.0)
            knee_z = 0.14 + sa * 0.82

            pl, il, uvl = make_curved_leg(
                [side * 0.42, 0.46, 0.18 + sa * 0.36],
                [knee_x, knee_y, knee_z],
                [side * (1.56 * ca + 0.14), 0.74, sa * 1.38],
                [side * (reach * ca), 0.0, sa * reach],
                r_start=0.11, r_mid=0.084, r_tip=0.018, steps=18
            )
            b_ti.add_mesh(pl, il, uvl)

            ps, is_, uvs = make_crystal(sides=4, radius=0.09, height_top=0.28, height_bot=0.12)
            ps = transform_pts(ps, rot=rot_z(-side * 0.45), translate=[knee_x * 0.94, knee_y * 0.86, knee_z * 0.92])
            b_body.add_mesh(ps, is_, uvs, flat=True)

            claw_pts = [
                [side * (reach * ca * 0.92), 0.20, sa * reach * 0.94],
                [side * (reach * ca * 1.03), 0.06, sa * reach * 1.03],
                [side * (reach * ca * 0.98), -0.02, sa * reach * 0.98],
            ]
            pcl, icl, uvcl = make_tube(claw_pts, [0.042, 0.026, 0.008], radial_segs=6)
            b_champ.add_mesh(pcl, icl, uvcl)

    sc.add_part("body", b_body, m_obsidian)
    sc.add_part("legs", b_ti, m_titanium)
    sc.add_part("crest_brass", b_champ, m_champ)
    sc.add_part("core", b_core, m_core)
    sc.write_glb(OUT_DIR / "boss_broodmother.glb")


def build_boss_helios():
    """Act 2 Boss — Helios Refract: Satin-Champagne & Obsidian Clockwork Kaleidoscope + Solar Prism Core."""
    sc = GlbScene()
    m_obsidian = sc.add_material("helios_obsidian", (0.09, 0.10, 0.16, 1.0), metallic=0.90, roughness=0.18)
    m_champ = sc.add_material("helios_champagne", (0.82, 0.74, 0.58, 1.0), metallic=0.94, roughness=0.18)
    m_sun = sc.add_material("helios_sun_core", (1.0, 0.78, 0.30, 1.0), metallic=0.12, roughness=0.05,
                            emissive=(1.0, 0.72, 0.22))

    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_core = MeshBuilder()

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

    r1, i1, uv1 = make_torus_ring(major_r=1.04, minor_r=0.082, major_segs=40, minor_segs=8)
    r1 = transform_pts(r1, rot=rot_x(0.65) @ rot_z(0.35), translate=[0, 0.78, 0])
    b_inner.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=0.80, minor_r=0.070, major_segs=36, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(-0.78) @ rot_z(-0.42), translate=[0, 0.78, 0])
    b_inner.add_mesh(r2, i2, uv2)

    # Recessed multi-tiered obsidian & champagne optical iris housing around Helios's central prism lens
    cradle_prof = [
        (0.32, 0.56), (0.58, 0.64), (0.64, 0.78), (0.56, 0.90),
        (0.46, 0.94), (0.38, 0.86), (0.36, 0.72), (0.32, 0.56)
    ]
    pcr, icr, uvcr = make_lathe(cradle_prof, segments=24)
    b_inner.add_mesh(pcr, icr, uvcr)

    # 8 precision iris shutter blades framing the recessed dichroic solar prism
    for i in range(8):
        ang = i * math.pi / 4.0
        ca, sa = math.cos(ang), math.sin(ang)
        pbl, ibl, uvbl = make_beveled_bar(length=0.26, width=0.095, height=0.042, bevel=0.010, taper=0.35)
        pbl = transform_pts(pbl, rot=rot_y(-ang + 0.52), translate=[ca * 0.44, 0.92, sa * 0.44])
        b_outer.add_mesh(pbl, ibl, uvbl, flat=True)

    # Smooth high-subdivision blown-glass solar dichroic optical lens recessed inside the 8-blade iris
    lens_prof = [
        (0.01, -0.22), (0.24, -0.16), (0.35, 0.0), (0.32, 0.16), (0.21, 0.28), (0.09, 0.34), (0.01, 0.35)
    ]
    pc, ic, uvc = make_lathe(lens_prof, segments=40)
    pc = transform_pts(pc, translate=[0, 0.78, 0])
    b_core.add_mesh(pc, ic, uvc, flat=False)
    for i in range(6):
        ang = i * math.pi / 3.0
        pf, if_, uvf = make_crystal(sides=8, radius=0.09, height_top=0.28, height_bot=0.18)
        pf = transform_pts(pf, rot=rot_y(ang) @ rot_z(0.45),
                           translate=[math.cos(ang) * 0.90, 0.78, math.sin(ang) * 0.90])
        b_core.add_mesh(pf, if_, uvf, flat=False)

    sc.add_part("ring_outer", b_outer, m_champ)
    sc.add_part("ring_inner", b_inner, m_obsidian)
    sc.add_part("core", b_core, m_sun)
    sc.write_glb(OUT_DIR / "boss_helios.glb")


def build_boss_lung():
    """Act 3 Boss — The Glassblower's Lung: Dark-Titanium & Satin-Slate Furnace Bellows Construct."""
    sc = GlbScene()
    m_iron = sc.add_material("lung_obsidian_iron", (0.11, 0.12, 0.17, 1.0), metallic=0.90, roughness=0.22)
    m_ti = sc.add_material("lung_titanium", (0.58, 0.62, 0.68, 1.0), metallic=0.92, roughness=0.22)
    m_kiln = sc.add_material("lung_molten", (1.0, 0.36, 0.14, 1.0), metallic=0.1, roughness=0.08,
                             emissive=(1.0, 0.30, 0.12))

    b_iron = MeshBuilder()
    b_ti = MeshBuilder()
    b_kiln = MeshBuilder()

    drum_prof = [
        (0.01, 0.0), (0.76, 0.04), (0.96, 0.18), (0.74, 0.32),
        (1.00, 0.48), (0.76, 0.64), (0.98, 0.80), (0.74, 0.96),
        (0.56, 1.12), (0.34, 1.20), (0.01, 1.20)
    ]
    p, idx, uv = make_lathe(drum_prof, segments=32)
    b_ti.add_mesh(p, idx, uv)

    for hy in (0.18, 0.50, 0.82):
        pr, ir, uvr = make_torus_ring(major_r=1.00, minor_r=0.056, major_segs=32, minor_segs=8)
        pr = transform_pts(pr, translate=[0, hy, 0])
        b_iron.add_mesh(pr, ir, uvr)

    for i in range(8):
        ang = i * math.pi / 4.0
        pg, ig, uvg = make_beveled_bar(length=0.12, width=0.075, height=0.96, bevel=0.014)
        pg = transform_pts(pg, rot=rot_y(-ang), translate=[math.cos(ang) * 0.98, 0.54, math.sin(ang) * 0.98])
        b_iron.add_mesh(pg, ig, uvg, flat=True)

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

    # Recessed furnace iris collar around the Lung's molten core prism
    pfcol, ifcol, uvfcol = make_torus_ring(major_r=0.44, minor_r=0.068, major_segs=28, minor_segs=8, bevel_aspect=1.2)
    pfcol = transform_pts(pfcol, translate=[0, 1.16, 0])
    b_iron.add_mesh(pfcol, ifcol, uvfcol)

    # Smooth blown-glass furnace dome core nested inside the blackened-iron iris collar
    kiln_prof = [
        (0.01, -0.14), (0.28, -0.08), (0.36, 0.06), (0.31, 0.22), (0.19, 0.34), (0.08, 0.40), (0.01, 0.42)
    ]
    pc, ic, uvc = make_lathe(kiln_prof, segments=36)
    pc = transform_pts(pc, translate=[0, 1.18, 0])
    b_kiln.add_mesh(pc, ic, uvc, flat=False)

    sc.add_part("furnace_iron", b_iron, m_iron)
    sc.add_part("bellows_copper", b_ti, m_ti)
    sc.add_part("core", b_kiln, m_kiln)
    sc.write_glb(OUT_DIR / "boss_lung.glb")


def build_boss_sovereign():
    """
    Act 4 Boss — The Rival Sovereign:
    Satin-champagne astrolabe-crown & twin crossed dark-chrome calligraphic stylus blades
    orbiting a faceted dark velvet obsidian void-gem.
    """
    sc = GlbScene()
    m_void_gem = sc.add_material("sov_velvet_void", (0.045, 0.045, 0.095, 1.0), metallic=0.90, roughness=0.16)
    m_champ = sc.add_material("sov_champagne_gold", (0.62, 0.54, 0.38, 1.0), metallic=0.92, roughness=0.22)
    m_dark_chrome = sc.add_material("sov_dark_chrome", (0.16, 0.19, 0.26, 1.0), metallic=0.90, roughness=0.22)
    m_core = sc.add_material("sov_violet_rune", (0.78, 0.40, 1.0, 1.0), metallic=0.12, roughness=0.06,
                             emissive=(0.76, 0.30, 1.0))

    b_gem = MeshBuilder()
    b_crown = MeshBuilder()   # ring_outer: ornate Venetian astrolabe-crown
    b_blades = MeshBuilder()  # ring_inner: twin crossed calligraphic stylus blades
    b_core = MeshBuilder()    # core: electric-violet rune equator & nib flames

    # Smooth sculpted obsidian-velvet tear-drop optical lens core (high subdivision, zero low-poly facets!)
    gem_prof = [
        (0.01, 0.14),
        (0.24, 0.30),
        (0.44, 0.56),
        (0.50, 0.80),
        (0.44, 1.04),
        (0.28, 1.28),
        (0.11, 1.44),
        (0.01, 1.50),
    ]
    pg, ig, uvg = make_lathe(gem_prof, segments=40)
    b_gem.add_mesh(pg, ig, uvg, flat=False)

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

    # Glowing electric-violet equatorial rune ring + recessed optical crown collar around the dark velvet void-gem
    rh, ih, uvh = make_torus_ring(major_r=0.60, minor_r=0.032, major_segs=36, minor_segs=8)
    rh = transform_pts(rh, translate=[0, 0.84, 0])
    b_core.add_mesh(rh, ih, uvh)

    rcol, icol, uvcol = make_torus_ring(major_r=0.30, minor_r=0.048, major_segs=28, minor_segs=8)
    rcol = transform_pts(rcol, translate=[0, 1.48, 0])
    b_crown.add_mesh(rcol, icol, uvcol)

    pstar, istar, uvstar = make_crystal(sides=10, radius=0.20, height_top=0.34, height_bot=0.18, girdle=0.08)
    pstar = transform_pts(pstar, translate=[0, 1.54, 0])
    b_core.add_mesh(pstar, istar, uvstar, flat=True)

    sc.add_part("void_gem", b_gem, m_void_gem)
    sc.add_part("ring_outer", b_crown, m_champ)
    sc.add_part("ring_inner", b_blades, m_dark_chrome)
    sc.add_part("core", b_core, m_core)
    sc.write_glb(OUT_DIR / "boss_sovereign.glb")


def build_boss_absolute_zero():
    """
    Act 5 Final Boss — NEWTON BLACK:
    Terrifying 3D Event Horizon Gravitational Funnel plunging DOWN into the liquid membrane,
    crowned by a razor-smooth pitch-black Singularity Sphere, inclined 3D orbital accretion shards,
    and cantilevered blackened-platinum relativistic lens rings (ZERO flat 2D Saturn clipart!).
    """
    sc = GlbScene()
    m_void = sc.add_material("zero_obsidian", (0.02, 0.02, 0.04, 1.0), metallic=0.94, roughness=0.08)
    m_dark_plat = sc.add_material("zero_blackened_platinum", (0.16, 0.18, 0.26, 1.0), metallic=0.96, roughness=0.16)
    m_halo = sc.add_material("zero_uv_halo", (0.76, 0.52, 1.0, 1.0), metallic=0.15, roughness=0.06,
                             emissive=(0.68, 0.42, 1.0))

    b_void = MeshBuilder()
    b_outer = MeshBuilder()
    b_inner = MeshBuilder()
    b_halo = MeshBuilder()

    # High-subdivision razor-smooth Event Horizon Singularity Sphere hovering at y = 0.94
    sing_prof = []
    for k in range(21):
        phi = -math.pi * 0.5 + (k / 20.0) * math.pi
        rr = max(0.004, 0.64 * math.cos(phi))
        yy = 0.62 * math.sin(phi)
        sing_prof.append((rr, yy))
    pc, ic, uvc = make_lathe(sing_prof, segments=48)
    pc = transform_pts(pc, translate=[0, 0.94, 0])
    b_void.add_mesh(pc, ic, uvc, flat=False)

    # Pure Floating Relativistic Singularity (solid brass bowl deleted so Boss 5 Relic floats cleanly
    # inside its open champagne-gold orbital rings while the GPU shader warps the 3D gravity funnel!)
    # 16 Staggered 3D Inclined Orbital Accretion Shards spiraling around the singularity in dramatic 3D perspective!
    for i in range(16):
        ang = i * (2.0 * math.pi / 16.0)
        ca, sa = math.cos(ang), math.sin(ang)
        rad = 1.08 + (i % 3) * 0.24
        yy = 0.62 + math.sin(ang * 2.0 + 0.4) * 0.34 + (i % 2) * 0.14
        shard_len = 0.34 + (i % 3) * 0.12
        ps, is_, uvs = make_crystal(sides=4, radius=0.075, height_top=shard_len, height_bot=0.14)
        ps = transform_pts(ps, rot=rot_y(-ang + 0.35) @ rot_z(1.22 + (i % 2) * 0.25),
                           translate=[ca * rad, yy, sa * rad])
        (b_inner if i % 2 == 0 else b_outer).add_mesh(ps, is_, uvs, flat=True)

    # 2 Steeply Inclined Relativistic Accretion Gyro-Rings (dramatic oblique 3D cross-silhouette)
    r1, i1, uv1 = make_torus_ring(major_r=1.46, minor_r=0.054, major_segs=48, minor_segs=8, bevel_aspect=1.4)
    r1 = transform_pts(r1, rot=rot_x(0.42) @ rot_z(-0.24), translate=[0, 0.88, 0])
    b_outer.add_mesh(r1, i1, uv1)

    r2, i2, uv2 = make_torus_ring(major_r=1.14, minor_r=0.048, major_segs=42, minor_segs=8)
    r2 = transform_pts(r2, rot=rot_x(-0.88) @ rot_z(0.48), translate=[0, 0.92, 0])
    b_inner.add_mesh(r2, i2, uv2)

    # Glowing relativistic photon-sphere ring grazing the singularity
    rh, ih, uvh = make_torus_ring(major_r=0.86, minor_r=0.026, major_segs=48, minor_segs=8)
    rh = transform_pts(rh, rot=rot_x(0.68) @ rot_z(-0.42), translate=[0, 0.94, 0])
    b_halo.add_mesh(rh, ih, uvh)

    # Blazing 3D Tilted Relativistic White-Gold Accretion Disk wrapping around the singularity!
    b_disk = MeshBuilder()
    disk_prof = [(0.74, 0.0), (1.02, 0.022), (1.42, 0.012), (1.88, 0.0), (1.42, -0.012), (1.02, -0.022)]
    pdk, idk, uvdk = make_lathe(disk_prof, segments=64, closed_profile=True, uv_u_scale=1.0)
    pdk = transform_pts(pdk, rot=rot_x(0.42) @ rot_z(-0.24), translate=[0, 0.92, 0])
    b_disk.add_mesh(pdk, idk, uvdk, flat=False)

    sc.add_part("singularity", b_void, m_void)
    sc.add_part("ring_outer", b_outer, m_dark_plat)
    sc.add_part("ring_inner", b_inner, m_dark_plat)
    sc.add_part("core", b_halo, m_halo)
    sc.add_part("accretion_disk", b_disk, m_halo)
    sc.write_glb(OUT_DIR / "boss_absolute_zero.glb")


def build_enemy_manta():
    """Wave-Surfer Manta: sleek gilded-sapphire origami manta ray with articulated flapping wing_left & wing_right."""
    sc = GlbScene()
    m_body = sc.add_material("manta_sapphire", (0.08, 0.24, 0.76, 1.0), metallic=0.62, roughness=0.16)
    m_gold = sc.add_material("manta_gold", (0.94, 0.78, 0.36, 1.0), metallic=0.95, roughness=0.14)
    m_core = sc.add_material("manta_prism", (0.20, 0.92, 1.0, 1.0), metallic=0.15, roughness=0.05,
                             emissive=(0.14, 0.76, 0.96))

    b_body = MeshBuilder()
    b_left = MeshBuilder()
    b_right = MeshBuilder()
    b_core = MeshBuilder()

    # Sleek diamond-chevron aerodynamic fuselage oriented forward along +Z
    hull_prof = [
        (0.01, -0.14), (0.30, -0.09), (0.44, 0.02), (0.34, 0.16), (0.16, 0.24), (0.01, 0.27)
    ]
    ph, ih, uvh = make_lathe(hull_prof, segments=10, uv_u_scale=2.0)
    ph = transform_pts(ph, scale=[0.88, 0.85, 1.48], translate=[0, 0.22, 0.08])
    b_body.add_mesh(ph, ih, uvh, flat=False)

    # Dual cephalic front feeding fins + sleek sweeping whip tail along -Z
    for side in (-1.0, 1.0):
        cep_pts = [
            [side * 0.18, 0.20, 0.52],
            [side * 0.28, 0.18, 0.78],
            [side * 0.20, 0.22, 0.98],
        ]
        pc, ic, uvc = make_tube(cep_pts, [0.068, 0.048, 0.018], radial_segs=6)
        b_body.add_mesh(pc, ic, uvc)

    tail_pts = [
        [0.0, 0.21, -0.46],
        [0.0, 0.24, -0.92],
        [0.0, 0.19, -1.36],
        [0.0, 0.22, -1.72],
    ]
    pt, it, uvt = make_tube(tail_pts, [0.088, 0.052, 0.026, 0.010], radial_segs=6)
    b_body.add_mesh(pt, it, uvt)

    # Articulated Origami Swept Delta Wingtips (wing_left & wing_right) with gilded leading edge!
    def build_origami_wing(builder: MeshBuilder, side: float):
        # 3-segment swept origami wing blade from shoulder x=0.22 out to tip x=1.42
        wing_specs = [
            (0.46, 0.22, 0.08, 0.72, 0.44, 0.085, 0.12),
            (0.84, 0.24, -0.06, 0.56, 0.34, 0.068, 0.20),
            (1.22, 0.28, -0.24, 0.48, 0.22, 0.048, 0.28),
        ]
        for wx, wy, wz, wlen, wwid, wh, yaw in wing_specs:
            pw, iw, uvw = make_beveled_bar(length=wlen, width=wwid, height=wh, bevel=0.018, taper=0.35)
            pw = transform_pts(pw, rot=rot_y(-side * yaw) @ rot_z(side * 0.06), translate=[side * wx, wy, wz])
            builder.add_mesh(pw, iw, uvw, flat=True)
        # Gilded origami spine rib along leading edge
        rib_pts = [
            [side * 0.24, 0.24, 0.36],
            [side * 0.76, 0.27, 0.14],
            [side * 1.44, 0.31, -0.28],
        ]
        pr, ir, uvr = make_tube(rib_pts, [0.042, 0.032, 0.014], radial_segs=6)
        builder.add_mesh(pr, ir, uvr)

    build_origami_wing(b_left, -1.0)
    build_origami_wing(b_right, 1.0)

    # Dorsal inlaid diamond prism crystal core
    pcr, icr, uvcr = make_crystal(sides=6, radius=0.26, height_top=0.20, height_bot=0.10, girdle=0.05)
    pcr = transform_pts(pcr, scale=[0.95, 1.0, 1.35], translate=[0, 0.38, 0.08])
    b_core.add_mesh(pcr, icr, uvcr, flat=True)

    sc.add_part("body", b_body, m_body)
    sc.add_part("wing_left", b_left, m_gold)
    sc.add_part("wing_right", b_right, m_gold)
    sc.add_part("prism_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_manta.glb")


def build_enemy_weaver():
    """Silk Weaver: sculpted jade-and-gold mechanical loom-spider with rotating spinneret_crown."""
    sc = GlbScene()
    m_jade = sc.add_material("weaver_jade", (0.06, 0.48, 0.34, 1.0), metallic=0.45, roughness=0.16)
    m_gold = sc.add_material("weaver_gold", (0.94, 0.78, 0.38, 1.0), metallic=0.95, roughness=0.16)
    m_core = sc.add_material("weaver_prism", (1.0, 0.88, 0.36, 1.0), metallic=0.18, roughness=0.06,
                             emissive=(0.90, 0.72, 0.22))

    b_body = MeshBuilder()
    b_legs_a = MeshBuilder()
    b_legs_b = MeshBuilder()
    b_crown = MeshBuilder()
    b_core = MeshBuilder()

    # Fluted octagonal jade loom carapace + tapered spinneret abdomen
    body_prof = [
        (0.01, 0.06), (0.36, 0.10), (0.50, 0.26), (0.46, 0.44), (0.28, 0.54), (0.01, 0.56)
    ]
    pb, ib, uvb = make_lathe(body_prof, segments=8, uv_u_scale=2.0)
    pb = transform_pts(pb, scale=[0.92, 0.92, 1.24])
    b_body.add_mesh(pb, ib, uvb, flat=False)

    # 6 slender gilded mechanical caliper legs (alternating legs_a / legs_b tripod gait)
    leg_angles = [-0.55, 0.0, 0.55]
    for side_idx, side in enumerate((-1.0, 1.0)):
        for li, a_off in enumerate(leg_angles):
            ca = math.cos(a_off)
            sa = math.sin(a_off)
            p0 = [side * 0.36, 0.28, sa * 0.34]
            p1 = [side * 0.68, 0.54, sa * 0.52]
            p2 = [side * 0.96, 0.26, sa * 0.68]
            p3 = [side * 1.12, 0.02, sa * 0.76]
            pl, il, uvl = make_curved_leg(p0, p1, p2, p3, r_start=0.056, r_mid=0.040, r_tip=0.014, steps=12)
            target = b_legs_a if ((side_idx + li) % 2 == 0) else b_legs_b
            target.add_mesh(pl, il, uvl)

    # Rotating golden 6-spoke loom spinneret crown perched atop the carapace
    rc, irc, uvrc = make_torus_ring(major_r=0.38, minor_r=0.036, major_segs=32, minor_segs=8)
    rc = transform_pts(rc, translate=[0, 0.58, -0.06])
    b_crown.add_mesh(rc, irc, uvrc)
    for k in range(6):
        ang = k * math.pi / 3.0
        ps, is_, uvs = make_beveled_bar(length=0.38, width=0.042, height=0.034, bevel=0.008)
        ps = transform_pts(ps, rot=rot_y(ang), translate=[math.cos(ang) * 0.19, 0.58, -0.06 + math.sin(ang) * 0.19])
        b_crown.add_mesh(ps, is_, uvs, flat=True)

    # Luminous golden silk prism lens inside the loom crown
    pcr, icr, uvcr = make_crystal(sides=8, radius=0.22, height_top=0.28, height_bot=0.14, girdle=0.06)
    pcr = transform_pts(pcr, translate=[0, 0.56, -0.06])
    b_core.add_mesh(pcr, icr, uvcr, flat=True)

    sc.add_part("body", b_body, m_jade)
    sc.add_part("legs_a", b_legs_a, m_gold)
    sc.add_part("legs_b", b_legs_b, m_gold)
    sc.add_part("spinneret_crown", b_crown, m_gold)
    sc.add_part("prism_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_weaver.glb")


def build_enemy_mimic():
    """Dew Mimic: disguised golden Dew Orb shell that dramatically splits open into ruby crystalline jaws."""
    sc = GlbScene()
    m_gold = sc.add_material("mimic_gold_shell", (0.94, 0.78, 0.36, 1.0), metallic=0.95, roughness=0.14)
    m_ruby = sc.add_material("mimic_ruby_jaws", (0.82, 0.08, 0.24, 1.0), metallic=0.45, roughness=0.12)
    m_core = sc.add_material("mimic_eye_core", (1.0, 0.20, 0.38, 1.0), metallic=0.15, roughness=0.05,
                             emissive=(0.95, 0.14, 0.32))

    b_upper = MeshBuilder()
    b_lower = MeshBuilder()
    b_jaws = MeshBuilder()
    b_core = MeshBuilder()

    # Upper sculpted golden Dew shell hemisphere + filigree meridian arc
    up_prof = [(0.56, 0.02), (0.54, 0.18), (0.44, 0.38), (0.24, 0.54), (0.01, 0.60)]
    pu, iu, uvu = make_lathe(up_prof, segments=12, uv_u_scale=2.0)
    b_upper.add_mesh(pu, iu, uvu, flat=False)
    ru, iru, uvru = make_torus_ring(major_r=0.62, minor_r=0.042, major_segs=28, minor_segs=8)
    ru = transform_pts(ru, translate=[0, 0.05, 0])
    b_upper.add_mesh(ru, iru, uvru)

    # Lower sculpted golden Dew shell hemisphere + lower filigree ring
    lo_prof = [(0.01, -0.56), (0.24, -0.50), (0.44, -0.34), (0.54, -0.16), (0.56, -0.02)]
    pl, il, uvl = make_lathe(lo_prof, segments=12, uv_u_scale=2.0)
    b_lower.add_mesh(pl, il, uvl, flat=False)
    rl, irl, uvrl = make_torus_ring(major_r=0.62, minor_r=0.042, major_segs=28, minor_segs=8)
    rl = transform_pts(rl, translate=[0, -0.05, 0])
    b_lower.add_mesh(rl, irl, uvrl)

    # 8 Faceted Ruby Crystalline Jaws ringing the inner maw (revealed explosively when sprung!)
    for i in range(8):
        ang = i * (2.0 * math.pi / 8.0)
        ca, sa = math.cos(ang), math.sin(ang)
        pf, if_, uvf = make_crystal(sides=4, radius=0.082, height_top=0.26, height_bot=0.06, girdle=0.03)
        y_dir = 1.0 if i % 2 == 0 else -1.0
        pf = transform_pts(
            pf,
            rot=rot_y(-ang) @ rot_z(y_dir * 0.45),
            translate=[ca * 0.44, y_dir * 0.14, sa * 0.44],
        )
        b_jaws.add_mesh(pf, if_, uvf, flat=True)

    # Burning crimson-ruby predator eye core nested inside the maw
    pcr, icr, uvcr = make_crystal(sides=10, radius=0.34, height_top=0.36, height_bot=0.34, girdle=0.09)
    b_core.add_mesh(pcr, icr, uvcr, flat=False)

    sc.add_part("shell_upper", b_upper, m_gold)
    sc.add_part("shell_lower", b_lower, m_gold)
    sc.add_part("jaws_ruby", b_jaws, m_ruby)
    sc.add_part("prism_core", b_core, m_core)
    sc.write_glb(OUT_DIR / "enemy_mimic.glb")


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
    ("enemy_manta.glb", build_enemy_manta),
    ("enemy_weaver.glb", build_enemy_weaver),
    ("enemy_mimic.glb", build_enemy_mimic),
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
