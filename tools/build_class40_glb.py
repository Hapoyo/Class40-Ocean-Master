#!/usr/bin/env python3
"""Genera src/assets/class40.glb: scafo, coperta, appendici e attrezzatura di un Class40 moderno.

Unica sorgente del modello 3D del gioco. Le vele non sono qui: sono superfici
parametriche calcolate in src/render/sails.js, perché cambiano a ogni regolazione.

Convenzioni: metri, Y in alto, prua verso +Z, sinistra verso +X, galleggiamento a Y = 0.
Uso:  python tools/build_class40_glb.py [file.glb]
"""
from __future__ import annotations

import json
import math
import struct
import sys
from pathlib import Path

import numpy as np
import trimesh

sys.path.insert(0, str(Path(__file__).resolve().parent))
from crew import sailor  # noqa: E402

OUT = Path(__file__).resolve().parents[1] / "src" / "assets" / "class40.glb"

# Limiti di stazza Class40 2026 V1 (art. 202-204, 208, 210, 213).
LOA, BEAM_MAX, DRAFT_MAX, AIR_DRAFT_MAX = 12.19, 4.50, 3.00, 19.0
BOWSPRIT_MAX, WIDTH_AT_2M = 2.0, 3.15
BOW, STERN = LOA / 2, -LOA / 2
MAST_Z, MAST_TOP = 0.60, 18.85
COCKPIT_Z, COCKPIT_HALF, COCKPIT_FLOOR = -2.0, 1.32, 0.60

# nome: (colore sRGB, rugosità, metallicità). Il colore dei vertici moltiplica quello del materiale.
MATERIALS: dict[str, tuple[tuple[int, int, int], float, float]] = {
    "hull": ((255, 255, 255), 0.20, 0.0),
    "deck": ((226, 228, 226), 0.38, 0.0),
    "nonskid": ((164, 170, 173), 0.93, 0.0),
    "paint": ((255, 255, 255), 0.42, 0.0),
    "matte": ((255, 255, 255), 0.88, 0.0),
    "carbon": ((30, 32, 35), 0.34, 0.0),
    "metal": ((202, 204, 205), 0.34, 1.0),
    "glass": ((9, 14, 18), 0.05, 0.0),
    "accent": ((232, 116, 59), 0.40, 0.0),
    "solar": ((14, 20, 38), 0.16, 0.0),
    "suit": ((232, 116, 59), 0.80, 0.0),
    "wire": ((206, 210, 212), 0.35, 0.6),
    "port": ((220, 30, 30), 0.3, 0.0),
    "starboard": ((20, 190, 80), 0.3, 0.0),
    "keel": ((52, 57, 63), 0.45, 0.0),
}
# Tinte (lineari) per «paint» e «matte».
BLACK, DARK, GREY, WHITE = (0.016, 0.018, 0.021), (0.045, 0.05, 0.056), (0.28, 0.30, 0.32), (0.78, 0.79, 0.78)
RED, BLUE, GREEN, YELLOW, CREAM = (0.52, 0.035, 0.03), (0.03, 0.13, 0.42), (0.04, 0.30, 0.10), (0.85, 0.50, 0.03), (0.66, 0.62, 0.50)


def curve(points: list[tuple[float, float]], x: float) -> float:
    """Interpolazione cubica monotona (PCHIP) su punti ordinati."""
    xs, ys = np.array([p[0] for p in points]), np.array([p[1] for p in points])
    x = float(np.clip(x, xs[0], xs[-1]))
    h, d = np.diff(xs), np.diff(ys) / np.diff(xs)
    m = np.zeros_like(ys)
    m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(xs) - 1):
        if d[i - 1] * d[i] > 0:
            w1, w2 = 2 * h[i] + h[i - 1], h[i] + 2 * h[i - 1]
            m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i])
    i = min(len(xs) - 2, max(0, int(np.searchsorted(xs, x, side="right")) - 1))
    t = (x - xs[i]) / h[i]
    return float((2 * t**3 - 3 * t**2 + 1) * ys[i] + (t**3 - 2 * t**2 + t) * h[i] * m[i]
                 + (-2 * t**3 + 3 * t**2) * ys[i + 1] + (t**3 - t**2) * h[i] * m[i + 1])


# Linee di scafo originali: prua piena, baglio massimo arretrato, specchio largo.
HALF_BEAM = [(STERN, 2.06), (-4.6, 2.17), (-2.5, 2.23), (-0.5, 2.235), (1.2, 2.17), (2.6, 2.0), (4.095, 1.56), (5.1, 1.0),
             (5.895, 0.222), (BOW, 0.05)]
SHEER = [(STERN, 1.06), (-3.0, 1.12), (0.0, 1.21), (3.0, 1.33), (BOW, 1.45)]
BOTTOM = [(STERN, 0.10), (-4.6, -0.10), (-2.0, -0.34), (0.5, -0.41), (2.5, -0.30), (4.2, -0.02), (5.3, 0.27), (BOW, 0.62)]
FULLNESS = [(STERN, 4.2), (-2.0, 3.3), (1.5, 2.7), (4.0, 2.3), (BOW, 2.0)]


def half_beam(z: float) -> float: return curve(HALF_BEAM, z)
def sheer(z: float) -> float: return curve(SHEER, z)


def deck_at(x: float, z: float) -> float:
    return sheer(z) + 0.07 * (1 - min(1.0, abs(x) / half_beam(z)) ** 2)


def grid(points: np.ndarray, flip: bool = False) -> trimesh.Trimesh:
    """Superficie da una matrice righe x colonne x 3."""
    rows, cols = points.shape[:2]
    a = np.arange(rows * cols).reshape(rows, cols)
    q = np.stack([a[:-1, :-1], a[1:, :-1], a[1:, 1:], a[:-1, 1:]], -1).reshape(-1, 4)
    f = np.vstack([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
    return trimesh.Trimesh(points.reshape(-1, 3), f[:, ::-1] if flip else f, process=False)


def merge(parts: list[trimesh.Trimesh]) -> trimesh.Trimesh:
    """Unisce le parti conservando UV e tinta."""
    off, v, f, uv, tint = 0, [], [], [], []
    for m in parts:
        n = len(m.vertices)
        v.append(m.vertices); f.append(m.faces + off); off += n
        uv.append(m.metadata.get("uv", np.zeros((n, 2))))
        t = np.asarray(m.metadata.get("tint", (1.0, 1.0, 1.0)), float)
        tint.append(np.broadcast_to(t, (n, 3)))
    out = trimesh.Trimesh(np.vstack(v), np.vstack(f), process=False)
    out.metadata.update(uv=np.vstack(uv), tint=np.vstack(tint))
    return out


def tinted(color, *meshes: trimesh.Trimesh) -> trimesh.Trimesh:
    for m in meshes:
        m.metadata["tint"] = color
    return merge(list(meshes))


def box(size, center, rot=None, bevel: float = 0.0) -> trimesh.Trimesh:
    """Parallelepipedo, con spigoli smussati se `bevel` > 0."""
    h = np.array(size, float) / 2
    if bevel > 0:
        b = min(bevel, h.min() * 0.9)
        pts = [np.array(c) * (h - b) + np.eye(3)[k] * c[k] * b for c in np.array(np.meshgrid([-1, 1], [-1, 1], [-1, 1])).T.reshape(-1, 3) for k in range(3)]
        m = trimesh.convex.convex_hull(np.array(pts))
    else:
        m = trimesh.creation.box(extents=size)
    if rot is not None:
        m.apply_transform(trimesh.transformations.euler_matrix(*rot))
    m.apply_translation(center)
    return trimesh.Trimesh(m.vertices, m.faces, process=False)


def tube(points, r, sections: int = 8, closed: bool = False, smooth: int = 0) -> trimesh.Trimesh:
    """Tubo lungo una spezzata; `smooth` arrotonda le curve con la regola di Chaikin. r può variare punto per punto."""
    p = np.array(points, float)
    for _ in range(smooth):
        a, b = p[:-1], p[1:]
        q = np.empty((2 * len(a), 3)); q[0::2] = a * 0.75 + b * 0.25; q[1::2] = a * 0.25 + b * 0.75
        p = np.vstack([p[:1], q, p[-1:]])
    if closed:
        p = np.vstack([p, p[:1]])
    d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1)[:, None] + 1e-12
    if closed:
        d[0] = d[-1] = (d[0] + d[-1]) / np.linalg.norm(d[0] + d[-1])
    u = np.cross(d[0], [0, 1, 0] if abs(d[0][1]) < 0.9 else [1, 0, 0]); u /= np.linalg.norm(u)
    radii = np.broadcast_to(np.interp(np.linspace(0, 1, len(p)), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)), len(p))
    rows, ang = [], np.linspace(0, 2 * math.pi, sections + 1)
    for q, t, k in zip(p, d, radii):
        u = u - t * u.dot(t); u /= np.linalg.norm(u)
        w = np.cross(t, u)
        rows.append(q + k * (np.cos(ang)[:, None] * u + np.sin(ang)[:, None] * w))
    body = grid(np.array(rows), flip=True)
    if closed:
        return body
    caps = [trimesh.Trimesh(np.vstack([row[:-1], [c]]), [(sections, (i + 1) % sections, i)[::s] for i in range(sections)], process=False) for row, c, s in ((rows[0], p[0], 1), (rows[-1], p[-1], -1))]
    return merge([body, *caps])


def rod(a, b, r, sections: int = 8) -> trimesh.Trimesh:
    return tube([a, b], r, sections)


def lathe(profile, x, y, z, sections: int = 20, tilt: float = 0.0) -> trimesh.Trimesh:
    """Solido di rotazione con asse verticale: coppie (raggio, quota)."""
    ang = np.linspace(0, 2 * math.pi, sections + 1)
    m = grid(np.array([[(r * math.cos(a), h, r * math.sin(a)) for a in ang] for r, h in profile]), flip=False)
    if tilt:
        m.apply_transform(trimesh.transformations.rotation_matrix(tilt, [0, 0, 1]))
    m.apply_translation((x, y, z))
    return m


def drum(x, y, z, r, h, sections=20) -> trimesh.Trimesh:
    return lathe([(0, 0), (r, 0), (r, h), (0, h)], x, y, z, sections)


def panel(corners, y_at, lift: float = 0.004, n: int = 10, round_: float = 0.06) -> trimesh.Trimesh:
    """Riquadro di antisdrucciolo appoggiato alla coperta. `corners(v)` dà i due bordi x a ogni z."""
    z0, z1, left, right = corners
    zs = np.unique(np.concatenate([np.linspace(z0, z0 + round_, 5), np.linspace(z0, z1, n), np.linspace(z1 - round_, z1, 5)]))
    rows = []
    for z in zs:
        e = min(z - z0, z1 - z, round_)
        cut = round_ - math.sqrt(max(0.0, round_**2 - (round_ - e) ** 2))  # angoli tondi
        a, b = left(z) + cut, right(z) - cut
        rows.append([(x, y_at(x, z) + lift, z) for x in np.linspace(a, b, 9)])
    return grid(np.array(rows))


WINCH = [(0.0, 0.0), (1.02, 0.0), (1.02, 0.10), (0.86, 0.14), (0.72, 0.30), (0.70, 0.62), (0.78, 0.86), (0.98, 0.92), (1.0, 0.99), (0.84, 1.02), (0.84, 1.08),
         (1.0, 1.10), (1.0, 1.20), (0.62, 1.27), (0.30, 1.29), (0.28, 1.20), (0.0, 1.20)]


def winch(x, y, z, r) -> tuple[trimesh.Trimesh, trimesh.Trimesh]:
    """Verricello self-tailing: tamburo in metallo e piattello scuro con le scotte avvolte."""
    body = lathe([(a * r, h * r * 1.15) for a, h in WINCH], x, y, z, 26)
    turns = [(x + 0.80 * r * math.cos(a), y + r * (0.42 + 0.052 * a / math.pi), z + 0.80 * r * math.sin(a)) for a in np.linspace(0, 6 * math.pi, 46)]
    return body, tube(turns, 0.0065, 6)


def coil(x, y, z, r, turns=5, rope=0.007, axis="y", seed=0) -> trimesh.Trimesh:
    """Cima raccolta a doglia, un po' irregolare."""
    rnd = np.random.default_rng(seed)
    a = np.linspace(0, 2 * math.pi * turns, turns * 18)
    wob = np.interp(a, np.linspace(0, a[-1], turns * 3), rnd.uniform(-1, 1, turns * 3))
    rr, hh = r * (1 + 0.10 * wob), rope * 1.2 * (a / (2 * math.pi)) * 0.8 + 0.01 * np.interp(a, np.linspace(0, a[-1], turns * 4), rnd.uniform(-1, 1, turns * 4))
    p = np.stack([rr * np.cos(a), hh, rr * 0.62 * np.sin(a)], 1) if axis == "y" else np.stack([hh, rr * 1.35 * np.sin(a), rr * 0.6 * np.cos(a)], 1)
    return tube(p + np.array((x, y, z)), rope, 5)


def section(z: float, n_low: int = 22, n_high: int = 7) -> tuple[np.ndarray, np.ndarray]:
    """Semisezione (x, y): carena dalla chiglia allo spigolo, poi fianco fino al bordo."""
    b, n, s, k = half_beam(z), curve(FULLNESS, z), sheer(z), curve(BOTTOM, z)
    hard = curve([(STERN, 1.0), (0.0, 0.95), (2.8, 0.55), (4.6, 0.0), (BOW, 0.0)], z)  # quanto è vivo lo spigolo
    knuckle = k + (s - k) * curve([(STERN, 0.40), (0.0, 0.50), (3.0, 0.56), (BOW, 0.55)], z)
    u = np.sin(np.linspace(0, math.pi / 2, n_low))
    chine_x = b - 0.055 * hard
    low_hard = np.stack([chine_x * u, k + (knuckle - k) * u**2.6], 1)
    t_mid = math.acos(min(1.0, ((s - knuckle) / (s - k)) ** (n / 2)))
    t = np.linspace(0, t_mid, n_low)
    low_soft = np.stack([b * np.sin(t) ** (2 / n), s - (s - k) * np.cos(t) ** (2 / n)], 1)
    t = np.linspace(t_mid, math.pi / 2, n_high)
    high_soft = np.stack([b * np.sin(t) ** (2 / n), s - (s - k) * np.cos(t) ** (2 / n)], 1)
    v = np.linspace(0, 1, n_high)
    high_hard = np.stack([chine_x + (b - chine_x) * v, knuckle + (s - knuckle) * v], 1)
    return low_soft * (1 - hard) + low_hard * hard, high_soft * (1 - hard) + high_hard * hard


def hull() -> list[trimesh.Trimesh]:
    """Fianchi e carena; UV = profilo laterale, metà bassa della texture a dritta e metà alta a sinistra."""
    zs = np.concatenate([np.linspace(STERN, 4.0, 46), np.linspace(4.0, BOW, 22)[1:]])
    parts = []
    for side in (1, -1):
        for k in (0, 1):
            pts = np.array([[(side * x, y, z) for x, y in section(z)[k]] for z in zs])
            v = np.clip((pts[..., 1] + 0.5) / 2.0, 0, 1) * 0.498 + (0.501 if side > 0 else 0.001)
            m = grid(pts, flip=side > 0)
            m.metadata["uv"] = np.stack([(pts[..., 2] - STERN) / LOA, v], -1).reshape(-1, 2)
            parts.append(m)
    return parts


def transom() -> trimesh.Trimesh:
    outline = np.vstack(section(STERN))
    xs = np.unique(np.concatenate([np.linspace(-half_beam(STERN), half_beam(STERN), 49), [-COCKPIT_HALF, COCKPIT_HALF]]))
    rows = []
    for x in xs:
        low = float(np.interp(abs(x), outline[:, 0], outline[:, 1]))
        top = COCKPIT_FLOOR if abs(x) < COCKPIT_HALF - 1e-6 else deck_at(x, STERN)
        rows.append([(x, low + (max(top, low) - low) * f, STERN) for f in (0, 0.5, 1)])
    return grid(np.array(rows), flip=True)


def deck() -> list[trimesh.Trimesh]:
    """Coperta con pozzetto aperto a poppa: passavanti, pareti del pozzetto e prodiero."""
    def strip(zs, x0, x1, n=13):
        return grid(np.array([[(x, deck_at(x, z), z) for x in np.linspace(x0(z), x1(z), n)] for z in zs]))
    aft, fore = np.linspace(STERN, COCKPIT_Z, 34), np.concatenate([np.linspace(COCKPIT_Z, 4, 48), np.linspace(4, BOW, 16)[1:]])
    parts = [strip(aft, lambda z: COCKPIT_HALF, half_beam), strip(aft, lambda z: -half_beam(z), lambda z: -COCKPIT_HALF),
             strip(fore, lambda z: -half_beam(z), half_beam, 31)]
    for s in (1, -1):
        parts.append(grid(np.array([[(s * COCKPIT_HALF, COCKPIT_FLOOR + (deck_at(COCKPIT_HALF, z) - COCKPIT_FLOOR) * f, z) for f in np.linspace(0, 1, 5)] for z in aft]), flip=s < 0))
    xs = np.linspace(-COCKPIT_HALF, COCKPIT_HALF, 17)
    parts.append(grid(np.array([[(x, COCKPIT_FLOOR + (deck_at(x, COCKPIT_Z) - COCKPIT_FLOOR) * f, COCKPIT_Z) for f in np.linspace(0, 1, 5)] for x in xs]), flip=True))
    return parts


ROOF_HALF = [(-2.7, 1.30), (-1.0, 1.27), (0.8, 1.08), (2.0, 0.74), (2.9, 0.30)]
ROOF_HEIGHT = [(-2.7, 0.62), (-1.0, 0.60), (0.8, 0.46), (2.0, 0.24), (2.9, 0.01)]


def roof_point(z: float, t: float, grow: float = 0.0) -> tuple[float, float, float]:
    """t da 0 (base sinistra) a 1 (base dritta)."""
    a = math.pi * t
    w, h = curve(ROOF_HALF, z) + grow, curve(ROOF_HEIGHT, z) + grow
    c, s = math.cos(a), math.sin(a)
    y0 = deck_at(w, max(z, COCKPIT_Z)) - 0.03
    return (w * math.copysign(abs(c) ** 0.55, c), y0 + h * s**0.55, z)


def coachroof():
    zs = np.linspace(-2.7, 2.9, 44)
    shell = grid(np.array([[roof_point(z, t) for t in np.linspace(0, 1, 41)] for z in zs]), flip=True)
    rim = tube([roof_point(-2.7, t, -0.025) for t in np.linspace(0, 1, 41)], 0.027, 8)
    inner = grid(np.array([[roof_point(z, t, -0.05) for t in np.linspace(0, 1, 25)] for z in np.linspace(-2.69, -1.9, 4)]))
    windows = []
    for lo, hi in ((0.055, 0.205), (0.795, 0.945)):
        windows.append(grid(np.array([[roof_point(z, t, 0.006) for t in np.linspace(lo, hi, 8)] for z in np.linspace(-1.5, 1.5, 22)]), flip=True))
    windows.append(grid(np.array([[roof_point(z, t, 0.006) for t in np.linspace(0.27, 0.73, 12)] for z in np.linspace(1.15, 1.95, 8)]), flip=True))
    bulkhead = [roof_point(COCKPIT_Z - 0.025, t, -0.02) for t in np.linspace(0, 1, 25)]
    wall = grid(np.array([[(x, COCKPIT_FLOOR + (y - COCKPIT_FLOOR) * f, z) for f in np.linspace(0, 1, 7)] for x, y, z in bulkhead]))
    return merge([shell, rim]), inner, merge(windows), wall


def foil(root, tip, chord_root, chord_tip, thickness, rows=10) -> trimesh.Trimesh:
    """Appendice lungo l'asse root-tip con profilo simmetrico e bordo d'attacco verso prua."""
    u = (1 - np.cos(np.linspace(0, math.pi, 15))) / 2
    half = 5 * thickness * (0.2969 * np.sqrt(u) - 0.126 * u - 0.3516 * u**2 + 0.2843 * u**3 - 0.1036 * u**4)
    loop = np.concatenate([np.stack([half, 0.3 - u], 1), np.stack([-half, 0.3 - u], 1)[::-1]])
    pts = []
    for f in np.linspace(0, 1, rows):
        c, o = chord_root + (chord_tip - chord_root) * f, np.array(root) + (np.array(tip) - np.array(root)) * f
        pts.append([(o[0] + p[0] * c, o[1], o[2] + p[1] * c) for p in loop])
    body = grid(np.array(pts))
    n = len(loop)
    cap = grid(np.array([[pts[-1][i], pts[-1][n - 1 - i]] for i in range(n // 2)]), flip=True)
    return merge([body, cap])


def bulb(center, length, radius) -> trimesh.Trimesh:
    u = np.linspace(0, 1, 22)
    r = radius * 2.6 * np.sqrt(u) * (1 - u) ** 0.75
    r = r / r.max() * radius
    pts = [[(center[0] + ri * math.cos(a) * 1.1, center[1] + ri * math.sin(a), center[2] + length * (0.42 - ui))
            for a in np.linspace(0, 2 * math.pi, 21)] for ui, ri in zip(u, r)]
    return grid(np.array(pts))


def spar(y0, y1, rx, rz, z, taper=0.62) -> trimesh.Trimesh:
    pts = []
    for y in np.linspace(y0, y1, 20):
        f = max(0.0, (y - y0) / (y1 - y0) - 0.55) / 0.45
        k = 1 - (1 - taper) * f
        pts.append([(rx * k * math.cos(a), y, z + rz * k * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 21)])
    return grid(np.array(pts))


def smooth_normals(mesh: trimesh.Trimesh, degrees: float = 38.0) -> tuple[np.ndarray, ...]:
    """Normali medie fra facce vicine, spigoli vivi oltre l'angolo dato. Restituisce vertici già suddivisi."""
    v, f = np.asarray(mesh.vertices), np.asarray(mesh.faces)
    area = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    size = np.linalg.norm(area, axis=1)
    keep = size > 1e-11
    f, area, size = f[keep], area[keep], size[keep]
    unit = area / size[:, None]
    _, weld = np.unique(np.round(v, 5), axis=0, return_inverse=True)
    corner_v, corner_f = f.reshape(-1), np.repeat(np.arange(len(f)), 3)
    key = weld.reshape(-1)[corner_v]
    order = np.argsort(key, kind="stable")
    starts = np.flatnonzero(np.r_[True, np.diff(key[order]) != 0, True])
    out, limit = np.empty((len(corner_v), 3)), math.cos(math.radians(degrees))
    for a, b in zip(starts[:-1], starts[1:]):
        c = order[a:b]
        faces = corner_f[c]
        n = unit[faces]
        out[c] = ((n @ n.T) > limit) @ area[faces]
    size = np.linalg.norm(out, axis=1)[:, None]
    out = np.where(size > 1e-14, out / np.maximum(size, 1e-14), unit[corner_f])
    given = mesh.metadata.get("normals")
    if given is not None:
        known = ~np.isnan(given[corner_v][:, 0])
        out[known] = given[corner_v][known]
    uv, tint = mesh.metadata["uv"][corner_v], mesh.metadata["tint"][corner_v]
    rows = np.hstack([np.round(v[corner_v], 5), np.round(out, 2), np.round(uv, 5), np.round(tint, 3)])
    _, first, index = np.unique(rows, axis=0, return_index=True, return_inverse=True)
    return v[corner_v][first], out[first], uv[first], tint[first], index.reshape(-1)


def occlusion(points, normals, blockers: trimesh.Trimesh, reach: float = 1.5, rays: int = 72) -> np.ndarray:
    """Quanta luce diffusa arriva a ogni vertice: 1 all'aperto, meno negli angoli."""
    i = np.arange(rays) + 0.5
    z, a = np.sqrt(1 - i / rays), i * 2.399963
    local = np.stack([np.sqrt(1 - z * z) * np.cos(a), np.sqrt(1 - z * z) * np.sin(a), z], 1)
    result = np.ones(len(points))
    for lo in range(0, len(points), 4000):
        p, n = points[lo:lo + 4000], normals[lo:lo + 4000]
        u = np.cross(n, np.where(np.abs(n[:, [1]]) < 0.9, [[0.0, 1.0, 0.0]], [[1.0, 0.0, 0.0]]))
        u /= np.linalg.norm(u, axis=1)[:, None]
        w = np.cross(n, u)
        d = local[None, :, 0, None] * u[:, None] + local[None, :, 1, None] * w[:, None] + local[None, :, 2, None] * n[:, None]
        o = np.repeat(p + n * 0.012, rays, 0)
        hit, ray, _ = blockers.ray.intersects_location(o, d.reshape(-1, 3), multiple_hits=False)
        block = np.zeros(len(o))
        block[ray] = np.clip(1 - np.linalg.norm(hit - o[ray], axis=1) / reach, 0, 1) ** 0.7
        result[lo:lo + 4000] = 1 - block.reshape(len(p), rays).mean(1)
    return result


class Model:
    """Raccoglie le parti per nodo e materiale ed esporta un GLB compatto."""

    def __init__(self) -> None:
        self.parts: dict[tuple[str, str], list[trimesh.Trimesh]] = {}
        self.nodes: dict[str, np.ndarray] = {"BASE": np.eye(4), "DETAIL": np.eye(4)}

    def node(self, name: str, matrix: np.ndarray | None = None) -> None:
        self.nodes[name] = np.eye(4) if matrix is None else matrix

    def add(self, node: str, material: str, *meshes: trimesh.Trimesh) -> None:
        self.parts.setdefault((node, material), []).extend(meshes)

    def export(self, path: Path) -> None:
        merged = {}
        for key, meshes in self.parts.items():
            normals = [m.metadata.get("normals", np.full((len(m.vertices), 3), np.nan)) for m in meshes]
            mesh = merge(meshes)
            mesh.metadata["normals"] = np.vstack(normals)
            merged[key] = smooth_normals(mesh, 80.0 if key[1] == "wire" else 38.0)  # i cavi si allargano lungo la normale: serve radiale
        fixed, own = [], {}
        for (node, material), (v, _, _, _, index) in merged.items():
            world = trimesh.transform_points(v, self.nodes[node])
            m = trimesh.Trimesh(world, index.reshape(-1, 3), process=False)
            if node in ("BASE", "DETAIL") and material not in ("wire", "glass"):
                fixed.append(m)
            elif node not in ("BASE", "DETAIL"):
                own.setdefault(node, []).append(m)
        hull_and_deck = trimesh.util.concatenate(fixed)
        blob, views, accessors, nodes, materials = bytearray(), [], [], [], []

        def put(data: np.ndarray, kind: str, component: int, normalized=False, target=34962, bounds=False) -> int:
            while len(blob) % 4:
                blob.append(0)
            raw = data.tobytes()
            views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(raw), "target": target, **({"byteStride": data.strides[0]} if target == 34962 else {})})
            blob.extend(raw)
            acc = {"bufferView": len(views) - 1, "componentType": component, "count": len(data), "type": kind}
            if normalized:
                acc["normalized"] = True
            if bounds:
                acc.update(min=data.min(0).tolist(), max=data.max(0).tolist())
            accessors.append(acc)
            return len(accessors) - 1

        names = list(MATERIALS)
        linear = lambda c: round(((c / 255 + 0.055) / 1.055) ** 2.4 if c > 10 else c / 255 / 12.92, 5)
        for name in names:
            color, rough, metal = MATERIALS[name]
            materials.append({"name": name, "doubleSided": name == "glass", "pbrMetallicRoughness": {"baseColorFactor": [*map(linear, color), 1], "roughnessFactor": rough, "metallicFactor": metal}})
        meshes, children = [], {n: [] for n in self.nodes}
        for (node, material), (v, n, uv, tint, index) in merged.items():
            world = trimesh.transform_points(v, self.nodes[node])
            world_n = n @ self.nodes[node][:3, :3].T
            blockers = hull_and_deck if node in ("BASE", "DETAIL") else trimesh.util.concatenate(own[node])
            ao = np.ones(len(v)) if material == "wire" else occlusion(world, world_n, blockers)
            attributes = {"POSITION": put(v.astype("<f4"), "VEC3", 5126, bounds=True)}
            packed = np.zeros((len(v), 4), np.int8); packed[:, :3] = np.round(n * 127)
            attributes["NORMAL"] = put(packed, "VEC3", 5120, True)
            color = np.round(np.column_stack([np.clip(tint, 0, 1), ao]) * 255).astype(np.uint8)
            attributes["COLOR_0"] = put(color, "VEC4", 5121, True)
            if material == "hull":
                attributes["TEXCOORD_0"] = put(np.round(np.clip(uv * (1, -1) + (0, 1), 0, 1) * 65535).astype("<u2"), "VEC2", 5123, True)
            small = len(v) < 65536
            indices = put(index.astype("<u2" if small else "<u4"), "SCALAR", 5123 if small else 5125, target=34963)
            label = f"{node}_{material}".upper()
            meshes.append({"name": label, "primitives": [{"attributes": attributes, "indices": indices, "material": names.index(material)}]})
            nodes.append({"name": label, "mesh": len(meshes) - 1}); children[node].append(len(nodes) - 1)
        roots = []
        for name, matrix in self.nodes.items():
            nodes.append({"name": name, "matrix": matrix.T.flatten().round(6).tolist(), "children": children[name]}); roots.append(len(nodes) - 1)
        while len(blob) % 4:
            blob.append(0)
        doc = {"asset": {"version": "2.0", "generator": "build_class40_glb.py"}, "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"],
               "scene": 0, "scenes": [{"nodes": roots}], "nodes": nodes, "meshes": meshes, "materials": materials, "accessors": accessors, "bufferViews": views, "buffers": [{"byteLength": len(blob)}]}
        text = json.dumps(doc, separators=(",", ":")).encode()
        text += b" " * (-len(text) % 4)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(struct.pack("<4sII", b"glTF", 2, 28 + len(text) + len(blob)) + struct.pack("<I4s", len(text), b"JSON") + text + struct.pack("<I4s", len(blob), b"BIN\0") + bytes(blob))
        bounds = {k: (trimesh.transform_points(v, self.nodes[k[0]]).min(0), trimesh.transform_points(v, self.nodes[k[0]]).max(0)) for k, (v, *_) in merged.items()}
        self.report = check(bounds, sum(len(i) // 3 for *_, i in merged.values()))


def edge(z: float, inset: float = 0.07) -> tuple[float, float]:
    """Posizione (x, y) sul bordo di coperta."""
    x = max(0.02, half_beam(z) - inset)
    return x, deck_at(x, z)


def roof_y(x: float, z: float) -> float:
    """Quota della tuga a distanza x dall'asse."""
    w, h = curve(ROOF_HALF, z), curve(ROOF_HEIGHT, z)
    c = min(1.0, abs(x) / w) ** (1 / 0.55)
    return deck_at(w, max(z, COCKPIT_Z)) - 0.03 + h * math.sqrt(max(0.0, 1 - c * c)) ** 0.55


def padeye(x, y, z, size=0.035) -> trimesh.Trimesh:
    return tube([(x, y, z - size), (x, y + size * 1.3, z - size * 0.7), (x, y + size * 1.3, z + size * 0.7), (x, y, z + size)], 0.006, 6, smooth=2)


def block(x, y, z, r=0.04, tilt=0.0) -> trimesh.Trimesh:
    """Bozzello: due guance scure."""
    parts = []
    for s in (1, -1):
        m = lathe([(0, -0.006), (r, -0.006), (r, 0.006), (0, 0.006)], 0, 0, 0, 16)
        m.apply_transform(trimesh.transformations.rotation_matrix(math.pi / 2, [0, 0, 1])); m.apply_translation((s * 0.014, 0, 0))
        parts.append(m)
    out = merge(parts)
    if tilt:
        out.apply_transform(trimesh.transformations.rotation_matrix(tilt, [0, 1, 0]))
    out.apply_translation((x, y, z))
    return out


def build() -> Model:
    m = Model()
    m.add("BASE", "hull", *hull())
    m.add("BASE", "deck", *deck())
    m.add("BASE", "accent", transom())
    floor_z = np.linspace(STERN, COCKPIT_Z, 34)
    m.add("BASE", "deck", grid(np.array([[(x, COCKPIT_FLOOR, z) for x in np.linspace(-COCKPIT_HALF, COCKPIT_HALF, 25)] for z in floor_z])))
    shell, inner, windows, wall = coachroof()
    m.add("BASE", "deck", shell)
    m.add("BASE", "matte", tinted(DARK, inner), tinted(GREY, wall))
    m.add("BASE", "glass", windows)

    # Pinna, bulbo e timoni gemelli inclinati.
    m.add("BASE", "keel", foil((0, -0.35, 0.15), (0, -2.72, 0.02), 0.78, 0.62, 0.12), bulb((0, -2.70, -0.05), 2.7, 0.27))
    for side, name in ((1, "RUDDER_PORT"), (-1, "RUDDER_STARBOARD")):
        matrix = trimesh.transformations.euler_matrix(0, 0, side * math.radians(12))
        matrix[:3, 3] = (side * 1.42, 1.16, -5.72)
        m.node(name, matrix)
        m.add(name, "keel", foil((0, -0.75, 0), (0, -2.95, 0), 0.42, 0.26, 0.13, 8), rod((0, 0.05, 0), (0, -0.9, 0), 0.03))
        m.add(name, "carbon", tube([(0, 0.06, -0.06), (0, 0.10, 0.10), (side * -0.05, 0.16, 0.6), (side * -0.10, 0.17, 1.22)], [0.034, 0.030, 0.022, 0.017], 10, smooth=2),
              tube([(side * -0.10, 0.20, 1.16), (side * -0.30, 0.34, 1.24), (side * -0.52, 0.47, 1.34)], 0.0105, 8), lathe([(0, 0), (0.05, 0), (0.05, 0.05), (0.03, 0.08), (0, 0.08)], 0, 0.05, 0))
        m.add(name, "matte", tinted(BLACK, tube([(side * -0.50, 0.458, 1.333), (side * -0.60, 0.515, 1.373)], 0.016, 8)))

    # Albero, crocette e sartie.
    m.add("BASE", "carbon", spar(1.60, MAST_TOP, 0.085, 0.13, MAST_Z))
    m.add("BASE", "matte", tinted(GREY, box((0.022, 16.2, 0.012), (0, 10.6, MAST_Z - 0.133))))
    tips = []
    for y, w in ((6.4, 1.15), (10.6, 0.98), (14.6, 0.72)):
        for s in (1, -1):
            tip = np.array((s * w, y + 0.05, MAST_Z - 0.42 * w))
            root = np.array((s * 0.06, y, MAST_Z - 0.02))
            ring = [[root + (tip - root) * f + np.array((0, 0.016 * math.sin(a) * (1 - 0.35 * f), (0.065 - 0.030 * f) * math.cos(a))) for a in np.linspace(0, 2 * math.pi, 13)] for f in np.linspace(0, 1, 5)]
            m.add("BASE", "carbon", grid(np.array(ring), flip=s > 0))
            tips.append((s, tuple(tip)))
            m.add("DETAIL", "metal", rod(tip - (0, 0.03, 0), tip + (0, 0.05, 0), 0.016, 8))
    for s in (1, -1):
        cx, cy = edge(0.0, 0.10)
        route = [(s * cx, cy, 0.0)] + [t for side, t in tips if side == s] + [(s * 0.05, 17.6, MAST_Z)]
        m.add("BASE", "wire", *[rod(a, b, 0.0085, 6) for a, b in zip(route[:-1], route[1:])],
              *[rod((s * cx, cy, 0.0) if i == 0 else tips[(i - 1) * 2 + (0 if s > 0 else 1)][1], (s * 0.06, y, MAST_Z), 0.0075, 6) for i, y in enumerate((6.3, 10.5, 14.5))])
        rx, ry = edge(-5.5, 0.12)
        m.add("BASE", "wire", rod((s * rx, ry, -5.5), (0, 17.6, MAST_Z - 0.1), 0.0065, 6))
        # Lande e arridatoi.
        m.add("DETAIL", "metal", box((0.014, 0.10, 0.16), (s * cx, cy + 0.04, 0.0), bevel=0.006), rod((s * cx, cy + 0.06, 0.0), (s * (cx - 0.018), cy + 0.34, -0.01), 0.015), padeye(s * rx, ry, -5.5, 0.045))
        m.add("DETAIL", "matte", tinted(BLACK, block(s * (rx - 0.01), ry + 0.12, -5.44, 0.05)))
    m.add("BASE", "wire", rod((0, deck_at(0, 5.55), 5.55), (0, 17.5, MAST_Z + 0.12), 0.0095, 6))

    # Bompresso e prua.
    m.add("BASE", "carbon", tube([(0, 1.30, 4.6), (0, 1.38, BOW), (0, 1.44, BOW + 1.9)], [0.062, 0.060, 0.046], 14))
    m.add("DETAIL", "wire", *[rod((s * 0.05, 1.44, BOW + 1.85), (s * 0.60, 1.16, 5.40), 0.006, 6) for s in (1, -1)], rod((0, 1.40, BOW + 1.85), (0, 0.72, BOW - 0.01), 0.008, 6))
    m.add("DETAIL", "metal", lathe([(0, 0), (0.052, 0), (0.052, 0.05), (0, 0.05)], 0, 1.415, BOW + 1.86, 16), padeye(0, 1.48, BOW + 1.80, 0.04), box((0.05, 0.07, 0.05), (0, 0.72, BOW), bevel=0.01))
    drum_profile = [(0, 0), (0.095, 0), (0.095, 0.012), (0.045, 0.02), (0.045, 0.085), (0.095, 0.093), (0.095, 0.105), (0.04, 0.12), (0.028, 0.22), (0, 0.22)]
    m.add("DETAIL", "matte", tinted(BLACK, lathe(drum_profile, 0, deck_at(0, 5.55) + 0.05, 5.55, 22), lathe(drum_profile, 0, 1.50, BOW + 1.80, 22)),
          tinted(CREAM, tube([(0.045, 1.51 + 0.006 * i, 5.55) for i in range(2)] + [(0.30, 1.48, 5.0), (0.95, 1.45, 4.0), (1.62, 1.42, 2.6), (1.95, 1.36, 0.6), (2.02, 1.28, -1.6), (1.92, 1.25, -2.8)], 0.0055, 6, smooth=2)))

    # Boma: nodo con perno sulla trozza.
    pivot = np.eye(4)
    pivot[:3, 3] = (0, 2.42, MAST_Z - 0.16)
    m.node("BOOM", pivot)
    sections = []
    for z in np.linspace(0, -5.55, 14):
        h = 0.13 * (1 - 0.25 * abs(z + 2.7) / 2.8)
        sections.append([(0.07 * math.cos(a), h * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 21)])
    m.add("BOOM", "carbon", grid(np.array(sections)), grid(np.array([[(p[0] * f, p[1] * f, p[2]) for p in sections[-1]] for f in (1, 0.5, 0.01)])), tube([(0, -0.62, 0.02), (0, -0.10, -1.55)], [0.030, 0.026], 10))
    m.add("BOOM", "metal", rod((0, 0, 0.05), (0, 0, -0.04), 0.05, 12), rod((0, -0.40, -0.65), (0, -0.14, -1.42), 0.015, 8), box((0.10, 0.03, 0.06), (0, -0.095, -4.62), bevel=0.01), box((0.10, 0.03, 0.06), (0, -0.095, -3.9), bevel=0.01))
    m.add("BOOM", "matte", tinted(BLACK, block(0, -0.15, -4.62, 0.045), block(0, -0.15, -3.9, 0.04), box((0.15, 0.06, 0.10), (0, 0.0, -5.56), bevel=0.02)),
          *[tinted(c, tube([(x, 0.06, -5.50), (x * 1.15, -0.02, -4.2 + 0.4 * i), (x * 1.05, -0.04, -2.0), (x, -0.05, -0.12)], 0.0065, 6, smooth=1)) for i, (x, c) in enumerate(((0.072, RED), (-0.072, BLUE), (0.074, GREEN)))])

    cockpit(m); deck_gear(m); stern_gear(m)

    # Testa d'albero: stazione del vento, segnavento, luce tricolore.
    m.add("DETAIL", "matte", tinted(BLACK, tube([(0, MAST_TOP, MAST_Z), (0, MAST_TOP + 0.05, MAST_Z + 0.25), (0, MAST_TOP + 0.07, MAST_Z + 0.75)], 0.008, 6, smooth=1), rod((0, MAST_TOP + 0.06, MAST_Z + 0.70), (0, MAST_TOP + 0.14, MAST_Z + 0.70), 0.006, 6)),
          tinted(BLACK, *[lathe([(0, -0.02), (0.022, -0.006), (0.022, 0.006), (0, 0.02)], 0.06 * math.cos(a), MAST_TOP + 0.05, MAST_Z + 0.72 + 0.06 * math.sin(a), 8) for a in (0, 2.09, 4.19)]),
          tinted(WHITE, lathe([(0, 0), (0.035, 0), (0.035, 0.07), (0, 0.08)], 0, MAST_TOP + 0.005, MAST_Z - 0.06, 12)))
    m.add("DETAIL", "accent", grid(np.array([[(0, MAST_TOP + 0.10, MAST_Z + 0.82), (0, MAST_TOP + 0.10, MAST_Z + 0.60)], [(0, MAST_TOP + 0.115, MAST_Z + 0.80), (0, MAST_TOP + 0.14, MAST_Z + 0.58)]])))
    # Drizze lungo l'albero.
    for i, (x, z, c) in enumerate(((0.05, 0.145, CREAM), (-0.05, 0.145, BLUE), (0.088, 0.05, RED), (-0.088, 0.05, GREEN))):
        m.add("DETAIL", "matte", tinted(c, tube([(x * 1.5, 2.0, MAST_Z + z), (x, 2.8, MAST_Z + z), (x * 0.8, 17.2, MAST_Z + z * 0.8)], 0.0055, 5)))

    for name, pose in (("HELM", "helm"), ("CREW", "pit")):
        m.node(name)
        for mesh, suit in sailor(pose):
            m.add(name, "suit" if suit else "matte", mesh)
    return m


def cockpit(m: Model) -> None:
    """Pozzetto: verricelli, stopper, schermi, cime e punti d'appoggio."""
    f = COCKPIT_FLOOR
    for x0, x1 in ((-1.24, -0.50), (-0.44, 0.44), (0.50, 1.24)):
        for z0, z1 in ((-5.95, -4.75) if abs(x0 + x1) > 0.2 else (-4.72, -4.70), (-4.62, -3.35), (-3.28, -2.10)):
            if z1 - z0 > 0.1:
                m.add("DETAIL", "nonskid", panel((z0, z1, lambda z, a=x0: a, lambda z, b=x1: b), lambda x, z: f))
    for s in (1, -1):
        inner, outer = lambda z: COCKPIT_HALF + 0.05, lambda z: half_beam(z) - 0.17
        for z0, z1 in ((-5.95, -4.72), (-4.62, -3.40), (-3.30, -2.10)):
            left, right = (inner, outer) if s > 0 else (lambda z: -outer(z), lambda z: -inner(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=14))
        for x, z, r in ((1.62, -3.05, 0.105), (1.60, -4.22, 0.088)):
            body, turns = winch(s * x, deck_at(x, z), z, r)
            m.add("DETAIL", "metal", body)
            m.add("DETAIL", "matte", tinted(CREAM if z > -3.5 else BLUE, turns))
            m.add("DETAIL", "deck", lathe([(0, 0), (r * 1.35, 0), (r * 1.30, 0.03), (0, 0.03)], s * x, deck_at(x, z) - 0.02, z, 24))
        # Scotta del fiocco: carrello, bozzello, verricello.
        y = lambda x, z: deck_at(x, z) + 0.035
        m.add("DETAIL", "matte", tinted(CREAM, tube([(s * 1.36, y(1.36, 0.5) + 0.03, 0.5), (s * 1.50, y(1.5, -0.8), -0.8), (s * 1.66, y(1.66, -2.2), -2.2), (s * 1.73, y(1.73, -2.9) + 0.02, -2.9), (s * 1.70, y(1.7, -3.0) + 0.04, -3.02)], 0.0065, 6, smooth=2)))
        m.add("DETAIL", "matte", tinted(BLACK, box((0.052, 0.028, 2.1), (s * 1.36, deck_at(1.36, 0.85) + 0.012, 0.85), bevel=0.008), block(s * 1.36, deck_at(1.36, 0.5) + 0.085, 0.5, 0.042), block(s * 1.73, deck_at(1.73, -2.55) + 0.05, -2.55, 0.04)))
        m.add("DETAIL", "metal", box((0.064, 0.032, 0.12), (s * 1.36, deck_at(1.36, 0.5) + 0.036, 0.5), bevel=0.008))
        # Tasche per le code, puntapiedi, doglie.
        m.add("DETAIL", "matte", tinted(DARK, box((0.07, 0.30, 0.62), (s * 1.275, f + 0.30, -2.60), bevel=0.03), box((0.07, 0.26, 0.55), (s * 1.275, f + 0.28, -3.62), bevel=0.03)),
              tinted((0.11, 0.115, 0.12), box((0.05, 0.075, 1.9), (s * 0.47, f + 0.037, -4.25), bevel=0.015)),
              tinted(RED if s > 0 else BLUE, coil(s * 1.03, f + 0.02, -2.42, 0.17, 6, seed=3 + s)), tinted(CREAM, coil(s * 1.20, f + 0.44, -2.60, 0.10, 4, axis="x", seed=9 + s)))
        # Maniglie e impugnature sulla tuga.
        m.add("DETAIL", "metal", tube([(s * 0.86, roof_y(0.86, -2.2) - 0.01, -2.2), (s * 0.86, roof_y(0.86, -2.2) + 0.07, -2.12), (s * 0.86, roof_y(0.86, -1.2) + 0.07, -1.2), (s * 0.84, roof_y(0.84, -1.1) - 0.01, -1.1)], 0.013, 8, smooth=2))
        # Piano manovre ai lati del tambuccio: stopper colorati e verricello.
        x0 = 0.56
        body, turns = winch(s * x0, roof_y(x0, -2.42), -2.42, 0.072)
        m.add("DETAIL", "metal", body); m.add("DETAIL", "matte", tinted(RED if s > 0 else GREEN, turns))
        for i, c in enumerate((RED, BLUE, GREEN, CREAM)):
            x = 0.42 + i * 0.085
            yy = roof_y(x, -1.95)
            m.add("DETAIL", "matte", tinted(BLACK, box((0.050, 0.065, 0.20), (s * x, yy + 0.025, -1.95), bevel=0.010)), tinted(c, box((0.030, 0.016, 0.12), (s * x, yy + 0.068, -1.97), (0.10, 0, 0), bevel=0.005)))
            lead = [(s * x, roof_y(x, z) + 0.016, z) for z in (-2.06, -1.6, -0.9, -0.2)] + [(s * (0.15 + i * 0.045), roof_y(0.15 + i * 0.045, 0.28) + 0.022, 0.28), (s * (0.09 + i * 0.012), roof_y(0.12, 0.50) + 0.06, 0.52)]
            m.add("DETAIL", "matte", tinted(c, tube(lead, 0.0058, 6, smooth=1)))
        m.add("DETAIL", "matte", tinted(BLACK, box((0.36, 0.035, 0.07), (s * 0.55, roof_y(0.55, -0.2) + 0.016, -0.2), bevel=0.01)))
    # Tambuccio: apertura, cornice, portello scorrevole.
    z = COCKPIT_Z - 0.030
    m.add("DETAIL", "matte", tinted((0.006, 0.007, 0.008), box((0.60, 0.80, 0.015), (0, f + 0.60, z))), tinted(BLACK, *[box((0.035, 0.86, 0.035), (s * 0.315, f + 0.60, z - 0.012), bevel=0.008) for s in (1, -1)], box((0.66, 0.04, 0.05), (0, f + 0.185, z - 0.014), bevel=0.008)))
    m.add("DETAIL", "glass", grid(np.array([[(x, roof_y(x, zz) + 0.018, zz) for x in np.linspace(-0.30, 0.30, 7)] for zz in np.linspace(-2.58, -1.35, 10)])))
    m.add("DETAIL", "matte", tinted(BLACK, *[tube([(s * 0.32, roof_y(0.32, zz) + 0.012, zz) for zz in np.linspace(-2.60, -0.9, 8)], 0.012, 6) for s in (1, -1)]))
    # Consolle con tre schermi rivolti a poppa (la faccia accesa è nel nodo DISPLAY).
    top = roof_y(0.0, -2.60)
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.285, 0.185, 0.04), (x, top + 0.115, -2.60), (-0.16, 0, 0), bevel=0.012) for x in (0.30, 0.0, -0.30)], *[rod((x, top, -2.58), (x, top + 0.05, -2.58), 0.014) for x in (0.30, 0.0, -0.30)]))
    matrix = trimesh.transformations.euler_matrix(-0.16, 0, 0); matrix[:3, 3] = (0, top + 0.115, -2.60)
    m.node("DISPLAY", matrix)
    m.add("DISPLAY", "glass", *[grid(np.array([[(x + w, h, -0.0215) for w in (0.128, -0.128)] for h in (-0.078, 0.078)]), flip=True) for x in (0.30, 0.0, -0.30)])
    # Trasto della randa e paranco.
    track = [(x, f + 0.14 + 0.03 * (1 - x * x), -4.95 + 0.05 * (1 - (x / 1.3) ** 2)) for x in np.linspace(-1.31, 1.31, 17)]
    m.add("DETAIL", "matte", tinted(BLACK, tube(track, 0.024, 8)))
    m.add("DETAIL", "metal", box((0.12, 0.05, 0.10), (0, f + 0.19, -4.91), bevel=0.012), *[box((0.08, 0.14, 0.10), (s * 1.27, f + 0.07, -4.94), bevel=0.015) for s in (1, -1)])


def deck_gear(m: Model) -> None:
    """Coperta: antisdrucciolo, battagliole, pulpito, oblò, pannelli."""
    roof_edge = lambda z: (curve(ROOF_HALF, z) + 0.10) if z < 2.8 else 0.035
    for s in (1, -1):
        for z0, z1 in ((-1.90, 0.40), (0.50, 2.45), (2.95, 4.15), (4.25, 5.05)):
            a, b = roof_edge, lambda z: half_beam(z) - 0.19
            left, right = (a, b) if s > 0 else (lambda z, b=b: -b(z), lambda z, a=a: -a(z))
            if z0 == 2.95:
                a2 = lambda z: 0.40
                left, right = (a2, b) if s > 0 else (lambda z, b=b: -b(z), lambda z: -0.40)
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=22))
        lo, hi = (0.36, 0.80) if s > 0 else (-0.80, -0.36)
        m.add("DETAIL", "nonskid", panel((-1.05, 0.05, lambda z, a=lo: a, lambda z, b=hi: b), lambda x, z: roof_y(x, z) + 0.003, n=14))
        posts = [-4.55, -3.1, -1.6, 0.0, 1.6, 3.1, 4.4]
        tops = [(s * (edge(-5.0)[0]), edge(-5.0)[1], -5.0)]
        for z in posts:
            x, y = edge(z)
            m.add("DETAIL", "metal", tube([(s * x, y, z), (s * (x + 0.012), y + 0.62, z)], [0.0135, 0.0115], 8), lathe([(0, 0), (0.042, 0), (0.040, 0.010), (0.020, 0.018), (0.018, 0.06), (0, 0.06)], s * x, y - 0.002, z, 14))
            tops.append((s * (x + 0.006), y, z))
        bx, by = edge(5.45)
        tops.append((s * bx, by, 5.45))
        for dy in (0.31, 0.61):
            m.add("DETAIL", "wire", tube([(x, y + dy, z) for x, y, z in tops], 0.0045, 5))
        # Pulpito e balcone in tubo piegato.
        m.add("DETAIL", "metal", tube([(s * bx, by, 5.45), (s * bx, by + 0.52, 5.45), (s * (bx - 0.05), by + 0.64, 5.52), (s * 0.24, 2.03, BOW - 0.18), (s * 0.10, 2.05, BOW - 0.02), (0, 2.05, BOW)], 0.0145, 9, smooth=2),
              tube([(s * 0.30, deck_at(0.3, 5.75), 5.75), (s * 0.22, 2.02, BOW - 0.20)], 0.013, 8), tube([(s * bx, by + 0.31, 5.45), (s * 0.27, by + 0.36, 5.86)], 0.010, 7))
        px, py = edge(-5.98)
        m.add("DETAIL", "metal", tube([(s * px, py, -5.0), (s * px, py + 0.55, -5.02), (s * px, py + 0.63, -5.12), (s * px, py + 0.63, -5.88), (s * (px - 0.10), py + 0.63, -6.00), (s * (px - 0.62), py + 0.63, -6.00), (s * (px - 0.70), py + 0.55, -6.00), (s * (px - 0.70), py, -6.00)], 0.0145, 9, smooth=2),
              tube([(s * px, py + 0.32, -5.02), (s * px, py + 0.32, -5.90), (s * (px - 0.08), py + 0.32, -6.00), (s * (px - 0.70), py + 0.32, -6.00)], 0.011, 8, smooth=2), tube([(s * px, py, -5.92), (s * px, py + 0.62, -5.90)], 0.013, 8))
        rail = [(s * (edge(z, 0.022)[0]), edge(z, 0.022)[1] + 0.016, z) for z in np.linspace(-6.02, 5.75, 46)]
        m.add("DETAIL", "accent", tube(rail, 0.015, 6))
        # Nastri di sicurezza.
        web = np.array([[(s * (max(0.50, half_beam(z) - 0.73) + w), deck_at(max(0.50, half_beam(z) - 0.73), z) + 0.010, z) for w in (-0.013, 0.013)] for z in np.linspace(-4.6, 4.5, 50)])
        m.add("DETAIL", "matte", tinted(YELLOW, grid(web, flip=s < 0)))
        # Pannelli solari con cornice.
        for z in (-1.42, -0.42):
            y = deck_at(1.80, z)
            m.add("DETAIL", "paint", tinted(GREY, box((0.40, 0.012, 0.92), (s * 1.80, y + 0.010, z), (0, 0, -s * 0.06), bevel=0.004)))
            m.add("DETAIL", "solar", *[box((0.115, 0.006, 0.138), (s * (1.80 + (i - 1) * 0.122), y + 0.0165 - (i - 1) * 0.0073, z + (k - 2.5) * 0.146), (0, 0, -s * 0.06)) for i in range(3) for k in range(6)])
        for z in (4.95, -5.15):
            x, y = edge(z, 0.15)
            m.add("DETAIL", "metal", tube([(s * x, y + 0.035, z - 0.10), (s * x, y + 0.045, z), (s * x, y + 0.035, z + 0.10)], [0.007, 0.013, 0.007], 8), rod((s * x, y, z - 0.025), (s * x, y + 0.04, z - 0.025), 0.010), rod((s * x, y, z + 0.025), (s * x, y + 0.04, z + 0.025), 0.010))
        m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.07, 0), (0.07, 0.03), (0.10, 0.045), (0.095, 0.07), (0.05, 0.085), (0, 0.088)], s * 0.62, roof_y(0.62, 0.95), 0.95, 18)))
    # Oblò con cornice.
    for z, w in ((3.55, 0.62), (4.62, 0.48)):
        y = deck_at(0, z)
        m.add("DETAIL", "paint", tinted(BLACK, box((w, 0.045, w), (0, y + 0.010, z), bevel=0.02)))
        m.add("DETAIL", "glass", box((w - 0.09, 0.012, w - 0.09), (0, y + 0.032, z), bevel=0.005))
        m.add("DETAIL", "metal", *[box((0.05, 0.02, 0.03), (s * w * 0.32, y + 0.040, z - w * 0.46), bevel=0.005) for s in (1, -1)])
    # Piede d'albero.
    y = roof_y(0, MAST_Z)
    m.add("DETAIL", "matte", tinted(BLACK, lathe([(0.10, 0), (0.17, 0.0), (0.15, 0.05), (0.11, 0.09), (0.10, 0.09)], 0, y - 0.01, MAST_Z, 22), *[block(x, y + 0.07, MAST_Z - 0.12 + dz, 0.032, 1.2) for x, dz in ((0.16, 0), (-0.16, 0), (0.18, 0.12), (-0.18, 0.12))]))
    m.add("DETAIL", "port", box((0.05, 0.07, 0.09), (0.15, 2.09, BOW - 0.10), bevel=0.012))
    m.add("DETAIL", "starboard", box((0.05, 0.07, 0.09), (-0.15, 2.09, BOW - 0.10), bevel=0.012))


def stern_gear(m: Model) -> None:
    """Poppa: zattera, antenne, salvagente, asta, idrogeneratore."""
    f, (px, py) = COCKPIT_FLOOR, edge(-5.98)
    m.add("DETAIL", "paint", tinted(WHITE, box((0.78, 0.30, 0.50), (0, f + 0.19, -5.62), bevel=0.06)))
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.04, 0.315, 0.515), (x, f + 0.19, -5.62), bevel=0.05) for x in (-0.22, 0.22)], box((0.86, 0.05, 0.56), (0, f + 0.03, -5.62), bevel=0.01)))
    m.add("DETAIL", "accent", box((0.26, 0.16, 0.008), (0, f + 0.20, -5.368), bevel=0.003))
    # Antenne satellitare, GPS e AIS sul balcone.
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.10, 0), (0.125, 0.03), (0.128, 0.10), (0.105, 0.17), (0.055, 0.205), (0, 0.212)], px - 0.22, py + 0.67, -5.94, 24), lathe([(0, 0), (0.045, 0), (0.048, 0.02), (0.03, 0.05), (0, 0.056)], -(px - 0.30), py + 0.69, -5.98, 18)))
    m.add("DETAIL", "metal", rod((px - 0.22, py + 0.62, -5.95), (px - 0.22, py + 0.68, -5.95), 0.02), rod((-(px - 0.30), py + 0.62, -5.98), (-(px - 0.30), py + 0.70, -5.98), 0.014))
    m.add("DETAIL", "matte", tinted(WHITE, tube([(-(px - 0.52), py + 0.6, -6.0), (-(px - 0.52), py + 1.75, -6.02)], [0.012, 0.004], 7)))
    # Salvagente a ferro di cavallo e asta con bandierina.
    u = [(-(px + 0.045), py + 0.34 + 0.20 * math.sin(a), -5.45 + 0.19 * math.cos(a)) for a in np.linspace(math.radians(-60), math.radians(240), 22)]
    m.add("DETAIL", "matte", tinted(YELLOW, tube(u, 0.055, 12)), tinted(WHITE, *[tube(u[i:i + 3], 0.0565, 12) for i in (4, 15)]),
          tinted(YELLOW, tube([(px + 0.04, py + 0.02, -5.60), (px + 0.04, py + 1.15, -5.72), (px + 0.04, py + 2.05, -5.82)], [0.028, 0.015, 0.008], 9)), tinted(BLACK, tube([(px + 0.04, py + 0.02, -5.60), (px + 0.04, py + 0.34, -5.634)], 0.042, 10)))
    m.add("DETAIL", "accent", grid(np.array([[(px + 0.04 + 0.02 * math.sin(i * 1.4), py + 1.95 - h, -5.83 - i * 0.055) for h in (0, 0.22)] for i in range(6)])), grid(np.array([[(px + 0.04 + 0.02 * math.sin(i * 1.4), py + 1.95 - h, -5.83 - i * 0.055) for h in (0, 0.22)] for i in range(6)]), flip=True))
    # Idrogeneratore sollevato sullo specchio di poppa.
    x, z = -0.98, STERN - 0.03
    m.add("DETAIL", "metal", box((0.16, 0.22, 0.03), (x, 0.82, z), bevel=0.008), *[box((0.02, 0.20, 0.14), (x + d, 0.84, z - 0.07), bevel=0.006) for d in (-0.055, 0.055)])
    m.add("DETAIL", "paint", tinted(WHITE, tube([(x, 0.86, z - 0.08), (x, 1.16, z - 0.22), (x, 1.52, z - 0.38)], [0.038, 0.034, 0.030], 12)))
    hub = np.array((x, 1.60, z - 0.36))
    m.add("DETAIL", "paint", tinted(WHITE, tube([hub + (0, -0.02, 0.16), hub + (0, 0.0, 0.08), hub, hub + (0, 0.02, -0.14)], [0.012, 0.045, 0.048, 0.020], 14, smooth=1)))
    for k in range(3):
        a = k * 2.094 + 0.4
        tip = np.array((math.cos(a), math.sin(a), 0)) * 0.15
        m.add("DETAIL", "matte", tinted(BLACK, tube([hub + (0, 0, 0.15), hub + (0, 0, 0.15) + tip * 0.5, hub + (0, 0, 0.16) + tip], [0.016, 0.022, 0.006], 6)))
    m.add("DETAIL", "paint", tinted(WHITE, box((0.06, 0.07, 0.05), (px - 0.62, py + 0.70, -6.0), bevel=0.012)))


def check(bounds: dict, triangles: int) -> dict[str, float]:
    """Controlla i limiti di stazza sul modello appena scritto."""
    low, high = np.min([b[0] for b in bounds.values()], 0), np.max([b[1] for b in bounds.values()], 0)
    hull_low, hull_high = bounds[("BASE", "hull")]
    size = hull_high - hull_low
    report = {"lunghezza": size[2], "baglio": size[0], "pescaggio": -low[1], "altezza": high[1], "bompresso": bounds[("BASE", "carbon")][1][2] - hull_high[2], "larghezza_2m": 2 * half_beam(BOW - 2)}
    limits = {"lunghezza": LOA, "baglio": BEAM_MAX, "pescaggio": DRAFT_MAX, "altezza": AIR_DRAFT_MAX, "bompresso": BOWSPRIT_MAX, "larghezza_2m": WIDTH_AT_2M}
    for key, limit in limits.items():
        if report[key] > limit + 1e-3:
            raise SystemExit(f"{key}: {report[key]:.3f} m supera il limite di {limit} m")
    if bounds[("DETAIL", "port")][0][0] <= 0:
        raise SystemExit("La luce rossa deve stare a sinistra (+X)")
    return {**report, "triangoli": triangles}


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else OUT
    model = build()
    model.export(target)
    for key, value in model.report.items():
        print(f"{key:14s} {value:.2f}" if key != "triangoli" else f"{key:14s} {value}")
    print(f"Scritto {target} ({target.stat().st_size / 1024:.0f} kB)")
