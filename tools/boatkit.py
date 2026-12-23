"""Attrezzi comuni per costruire le barche: superfici, tubi, ferramenta, ombre di contatto ed esportazione GLB."""
from __future__ import annotations

import json
import math
import struct
from pathlib import Path

import numpy as np
import fast_simplification
import trimesh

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
    "rope": ((255, 255, 255), 0.90, 0.0),
    "anod": ((66, 69, 74), 0.36, 1.0),
}
# Tinte (lineari) per «paint» e «matte».
BLACK, DARK, GREY, WHITE = (0.016, 0.018, 0.021), (0.045, 0.05, 0.056), (0.28, 0.30, 0.32), (0.78, 0.79, 0.78)
RED, BLUE, GREEN, YELLOW, CREAM = (0.52, 0.035, 0.03), (0.03, 0.13, 0.42), (0.04, 0.30, 0.10), (0.85, 0.50, 0.03), (0.66, 0.62, 0.50)
FLUO, STEEL = (0.95, 0.17, 0.02), (0.13, 0.17, 0.22)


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
    out.metadata.update(uv=np.vstack(uv), tint=np.vstack(tint), painted=any(m.metadata.get("painted") for m in parts))
    return out


def tinted(color, *meshes: trimesh.Trimesh) -> trimesh.Trimesh:
    """Dà la tinta ai pezzi che non ne hanno già una."""
    for m in meshes:
        if not m.metadata.get("painted"):
            m.metadata.update(tint=color, painted=True)
    return merge(list(meshes))


def placed(mesh: trimesh.Trimesh, at=(0, 0, 0), rot=(0, 0, 0)) -> trimesh.Trimesh:
    """Sposta un pezzo costruito nell'origine: prima ruota, poi trasla."""
    mesh.apply_transform(trimesh.transformations.translation_matrix(at) @ trimesh.transformations.euler_matrix(*rot))
    return mesh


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


def bend(points, smooth: int = 2) -> np.ndarray:
    """Spezzata con le curve arrotondate secondo la regola di Chaikin."""
    p = np.array(points, float)
    for _ in range(smooth):
        a, b = p[:-1], p[1:]
        q = np.empty((2 * len(a), 3)); q[0::2] = a * 0.75 + b * 0.25; q[1::2] = a * 0.25 + b * 0.75
        p = np.vstack([p[:1], q, p[-1:]])
    return p


def tube(points, r, sections: int = 8, closed: bool = False, smooth: int = 0) -> trimesh.Trimesh:
    """Tubo lungo una spezzata; `smooth` arrotonda le curve. r può variare punto per punto."""
    p = bend(points, smooth)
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
        rows.append([(a, z), (b, z)])
    cols = int(np.clip(max(r[1][0] - r[0][0] for r in rows) / 0.15, 4, 34)) + 1
    return grid(np.array([[(x, y_at(x, z) + lift, z) for x in np.linspace(a, b, cols)] for (a, z), (b, _) in rows]))


def winch(m, x, y, z, r, color=None, lead=None, node="DETAIL") -> None:
    """Verricello self-tailing nero: basetta, tamburo zigrinato, griffa, tappo in lega con la sede della maniglia, scotta avvolta e coda."""
    h = 1.9 * r
    m.add(node, "deck", lathe([(0, -0.03), (r * 1.42, -0.03), (r * 1.36, 0.006), (0, 0.006)], x, y, z, 26))
    m.add(node, "anod", lathe([(0, 0.004), (r * 1.16, 0.004), (r * 1.18, 0.10 * h), (r * 1.08, 0.15 * h), (r * 0.84, 0.20 * h), (r * 0.76, 0.32 * h), (r * 0.74, 0.50 * h), (r * 0.80, 0.62 * h), (r * 0.96, 0.67 * h), (r * 1.02, 0.72 * h), (r * 0.86, 0.755 * h)], x, y, z, 26),
          lathe([(r * 0.86, 0.775 * h), (r * 1.03, 0.81 * h), (r * 1.0, 0.86 * h), (r * 0.80, 0.90 * h), (r * 0.44, 0.915 * h)], x, y, z, 26))
    m.add(node, "metal", lathe([(r * 0.46, 0.905 * h), (r * 0.42, 0.94 * h), (r * 0.30, 0.95 * h), (r * 0.27, 0.93 * h), (r * 0.20, 0.93 * h), (r * 0.19, 0.80 * h), (0, 0.80 * h)], x, y, z, 18))
    if color is None:
        return
    a = np.linspace(0, 7 * math.pi, 50)
    turns = np.stack([x + 0.84 * r * np.cos(a), y + h * (0.24 + 0.052 * a / math.pi), z + 0.84 * r * np.sin(a)], 1)
    m.add(node, "rope", tinted(color, tube(turns, 0.0062, 4)))
    if lead is not None:  # dal self-tailer la coda scende verso il punto indicato
        s = turns[-1]
        m.add(node, "rope", tinted(color, tube([s, (x - 0.9 * r, y + 0.79 * h, z - 0.5 * r), (0.45 * x + 0.55 * lead[0], max(y, lead[1]) + 0.05, 0.45 * z + 0.55 * lead[2]), lead], 0.0062, 6, smooth=2)))


def pile(x, y, z, r, color, seed=0, loops=9, rope=0.0062, flat=0.62) -> trimesh.Trimesh:
    """Cima buttata alla rinfusa: anse di misura e verso sempre diversi, una sull'altra."""
    rnd, pts = np.random.default_rng(seed), []
    for i in range(loops):
        c, k, t0, w = rnd.uniform(-0.45, 0.45, 2) * r, rnd.uniform(0.35, 0.85) * r, rnd.uniform(0, 6.28), rnd.choice((-1, 1))
        for t in np.linspace(0, 1, 10)[:-1]:
            a = t0 + w * t * 5.2
            pts.append((x + c[0] + k * math.cos(a), y + rope + rope * 1.7 * (i * 0.55 + rnd.uniform(0, 1.0)), z + (c[1] + k * math.sin(a)) * flat))
    return tinted(color, tube(pts, rope, 4, smooth=1))


def coil(x, y, z, r, turns=5, rope=0.007, axis="y", seed=0) -> trimesh.Trimesh:
    """Cima raccolta a doglia, un po' irregolare."""
    rnd = np.random.default_rng(seed)
    a = np.linspace(0, 2 * math.pi * turns, turns * 15)
    wob = np.interp(a, np.linspace(0, a[-1], turns * 3), rnd.uniform(-1, 1, turns * 3))
    rr, hh = r * (1 + 0.10 * wob), rope * 1.2 * (a / (2 * math.pi)) * 0.8 + 0.01 * np.interp(a, np.linspace(0, a[-1], turns * 4), rnd.uniform(-1, 1, turns * 4))
    p = np.stack([rr * np.cos(a), hh, rr * 0.62 * np.sin(a)], 1) if axis == "y" else np.stack([hh, rr * 1.35 * np.sin(a), rr * 0.6 * np.cos(a)], 1)
    return tube(p + np.array((x, y, z)), rope, 4)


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


def swept_foil(path, chords, thickness: float = 0.10, up=None, blunt: float = 0.3) -> trimesh.Trimesh:
    """Ala lungo una curva nello spazio: `path` è la linea a un terzo della corda, il bordo d'attacco guarda a prua."""
    p, chords = np.array(path, float), np.broadcast_to(np.asarray(chords, float), (len(path),))
    u = (1 - np.cos(np.linspace(0, math.pi, 13))) / 2
    half = 5 * thickness * (0.2969 * np.sqrt(u) - 0.126 * u - 0.3516 * u**2 + 0.2843 * u**3 - 0.1036 * u**4)
    loop = np.concatenate([np.stack([half, blunt - u], 1), np.stack([-half, blunt - u], 1)[::-1]])
    d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]
    ahead = np.array((0, 0, 1.0)); rows = []
    for q, t, c in zip(p, d, chords):
        f = ahead - t * ahead.dot(t); f /= np.linalg.norm(f); side = np.cross(f, t)
        rows.append(q + c * (loop[:, :1] * side + loop[:, 1:] * f))
    n = len(loop); rows = np.array(rows)
    caps = [grid(np.array([[r[i], r[n - 1 - i]] for i in range(n // 2)]), flip=k) for r, k in ((rows[0], False), (rows[-1], True))]
    return merge([grid(rows), *caps])


def arc(center, radius: float, a0: float, a1: float, n: int = 28, side: int = 1) -> np.ndarray:
    """Arco di cerchio nel piano trasversale: angoli in gradi, 0 = punto più basso, positivi verso fuori bordo."""
    a = np.radians(np.linspace(a0, a1, n)); c = np.array(center, float)
    return np.stack([side * (c[0] + radius * np.sin(a)), c[1] - radius * np.cos(a), np.full(n, c[2])], 1)


def wing_spar(height: float, chord: float, thick: float, taper: float = 0.72, rows: int = 24) -> trimesh.Trimesh:
    """Albero alare: sezione a goccia con il perno a un terzo della corda, origine al piede."""
    u = np.linspace(0, 2 * math.pi, 33)
    x, z = np.sin(u) * (0.62 + 0.38 * np.cos(u * 0.5) ** 2) * 1.21, np.cos(u)
    pts = []
    for y in np.linspace(0, height, rows):
        k = 1 - (1 - taper) * max(0.0, (y / height - 0.55) / 0.45)
        pts.append(np.stack([x * thick / 2 * k, np.full(33, y), (z * 0.5 - 0.16) * chord * k], 1))
    top = pts[-1]
    return merge([grid(np.array(pts), flip=True), grid(np.array([top, top * (0.02, 1, 0.02) + (0, 0.002, -0.16 * chord * taper)]), flip=True)])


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


def reduce(mesh: trimesh.Trimesh, faces: int) -> trimesh.Trimesh:
    if len(mesh.faces) <= faces:
        return mesh
    a, b = fast_simplification.simplify(mesh.vertices.astype(np.float32), mesh.faces, target_count=faces, agg=8)
    return trimesh.Trimesh(a, b, process=True)


def lighten(v, tint, ao, index, faces: int, lift: float = 0.0, normals=None):
    """Versione con meno facce di una superficie: colore e luce si leggono dal vertice originale più vicino."""
    whole = trimesh.Trimesh(v, index.reshape(-1, 3), process=True)
    solid = reduce(whole, faces)
    if len(solid.faces) > faces * 1.3:
        # Alberi e derive: i triangoli lunghi e stretti non si fondono, quindi ogni pezzo si schiaccia prima in un cubo.
        slim, total = [], len(whole.faces)
        for part in whole.split(only_watertight=False):
            size, middle = np.maximum(part.extents, 1e-3), part.bounds.mean(axis=0)
            part.vertices = (part.vertices - middle) / size
            part = reduce(part, max(16, faces * len(part.faces) // total))
            part.vertices = part.vertices * size + middle
            slim.append(part)
        solid = trimesh.util.concatenate(slim)
    near = trimesh.proximity.cKDTree(v).query(solid.vertices)[1]
    solid.metadata["tint"], solid.metadata["ao"] = tint[near], ao[near]
    if lift:
        solid.vertices = solid.vertices + normals[near] * lift
    return solid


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
        u /= np.maximum(np.linalg.norm(u, axis=1), 1e-9)[:, None]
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
        self.nodes: dict[str, np.ndarray] = {"BASE": np.eye(4), "DETAIL": np.eye(4), "TRIM": np.eye(4)}

    def node(self, name: str, matrix: np.ndarray | None = None) -> None:
        self.nodes[name] = np.eye(4) if matrix is None else matrix

    def add(self, node: str, material: str, *meshes: trimesh.Trimesh) -> None:
        self.parts.setdefault((node, material), []).extend(meshes)

    def far(self, merged, light) -> None:
        """Nodo FAR: tutta la barca in circa seimila facce, per quando è lontana e per il riflesso nell'acqua."""
        budget = {"deck": (900, 0), "accent": (400, 0), "matte": (90, 0), "glass": (180, 0), "keel": (110, 0), "carbon": (380, 0), "nonskid": (420, 0.03), "paint": (140, 0.01)}
        share = lambda node, material: budget[material][0] if node in ("BASE", "DETAIL", "KEEL", "MAST") else max(60, budget[material][0] // 3)
        groups = {}
        for (node, material), (v, n, _, tint, index) in merged.items():
            if material not in budget or not (node == "DETAIL" if budget[material][1] else node in ("BASE", "MAST", "KEEL") or node.startswith(("RUDDER", "FOIL", "BOARD"))):
                continue
            m = self.nodes[node]
            groups.setdefault(material, []).append(lighten(trimesh.transform_points(v, m), tint, light[node, material], index, share(node, material), budget[material][1], n @ m[:3, :3].T))
        self.nodes["FAR"] = np.eye(4)
        ready = {k: (merge(g), np.concatenate([x.metadata["ao"] for x in g])) for k, g in groups.items()}
        coarse = merge(self.coarse_hull)
        ready["hull"] = (coarse, np.ones(len(coarse.vertices)))
        for material, (mesh, ao) in ready.items():
            out = smooth_normals(mesh, 38.0)
            merged["FAR", material] = out
            source = mesh.vertices if material != "hull" else merged["BASE", "hull"][0]
            light["FAR", material] = (ao if material != "hull" else light["BASE", "hull"])[trimesh.proximity.cKDTree(source).query(out[0])[1]]

    def export(self, path: Path, check, fixed_nodes=("BASE", "DETAIL")) -> None:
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
            elif node not in ("BASE", "DETAIL", "TRIM"):
                own.setdefault(node, []).append(m)
        hull_and_deck = trimesh.util.concatenate(fixed)
        light = {}
        for (node, material), (v, n, _, _, _) in merged.items():
            blockers = hull_and_deck if node in ("BASE", "DETAIL", "TRIM") else trimesh.util.concatenate(own[node])
            light[node, material] = np.ones(len(v)) if material == "wire" else occlusion(trimesh.transform_points(v, self.nodes[node]), n @ self.nodes[node][:3, :3].T, blockers)
        self.far(merged, light)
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
            ao = light[node, material]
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


def padeye(x, y, z, size=0.035) -> trimesh.Trimesh:
    return tube([(x, y, z - size), (x, y + size * 1.3, z - size * 0.7), (x, y + size * 1.3, z + size * 0.7), (x, y, z + size)], 0.006, 6, smooth=2)


def block(x, y, z, r=0.04, tilt=0.0) -> trimesh.Trimesh:
    """Bozzello: guance scure con la spalla tonda, puleggia chiara, testa."""
    parts = []
    for d, w, c in ((0.012, 0.007, BLACK), (-0.012, 0.007, BLACK), (0.0, 0.011, (0.10, 0.10, 0.11))):
        k = 1.0 if d else 0.82
        m = lathe([(0, -w / 2), (r * k * 0.80, -w / 2), (r * k, -w / 5), (r * k, w / 5), (r * k * 0.80, w / 2), (0, w / 2)], 0, 0, 0, 16)
        m.apply_transform(trimesh.transformations.rotation_matrix(math.pi / 2, [0, 0, 1])); m.apply_translation((d, 0, 0))
        m.metadata["tint"] = c; parts.append(m)
    parts.append(tinted((0.20, 0.21, 0.22), rod((-0.020, 0, 0), (0.020, 0, 0), r * 0.22, 8)))
    parts.append(tinted(BLACK, box((0.034, r * 0.55, r * 0.7), (0, r * 0.98, 0), bevel=0.006)))
    out = merge(parts)
    if tilt:
        out.apply_transform(trimesh.transformations.rotation_matrix(tilt, [0, 1, 0]))
    out.apply_translation((x, y, z))
    return out


class Lines:
    """Linee di uno scafo: tabelle lungo la barca (z, valore), z positiva verso prua, e le superfici che ne derivano."""

    def __init__(self, length, half_beam, sheer, bottom, fullness, chine, knuckle, cockpit, camber=0.07, crown=2.0, fore=None, blunt=False, aft=None, round_=0.0, side=(-0.5, 2.0), panel=(4.6, -0.05, 1.3), paint=None) -> None:
        """`crown`: esponente del bolzone, alto = coperta piatta col bordo che scende tondo. `blunt`: prua larga, sezioni più fitte verso la punta.
        `round_`: raggio dello spigolo fra coperta e fianco, che sporge di altrettanto oltre `half_beam`.
        `aft`: fondo del pozzetto chiuso, altrimenti è aperto a poppa. `side`: quota di partenza e altezza della fiancata nella livrea.
        `panel`: larghezza, quota di partenza e altezza dello specchio nella livrea. `paint`: da qui a prua la coperta è colorata."""
        self.length, self.bow, self.stern = length, length / 2, -length / 2
        self.tables = dict(half_beam=half_beam, sheer=sheer, bottom=bottom, fullness=fullness, chine=chine, knuckle=knuckle)
        self.cockpit_z, self.cockpit_half, self.cockpit_floor = cockpit
        self.camber, self.crown, self.blunt, self.aft, self.round, self.side, self.panel, self.paint = camber, crown, blunt, aft, round_, side, panel, paint
        self.fore = fore if fore is not None else 4.0 if length < 13 else 5.2  # da qui a prua le sezioni si infittiscono

    def nose(self, n: int) -> np.ndarray:
        """Posizioni delle ultime `n` sezioni di prua."""
        t = np.linspace(0, 1, n)
        return self.fore + (self.bow - self.fore) * (np.sin(t * math.pi / 2) if self.blunt else t)

    def at(self, name: str, z: float) -> float: return curve(self.tables[name], z)
    def half_beam(self, z: float) -> float: return self.at("half_beam", z)
    def sheer(self, z: float) -> float: return self.at("sheer", z)

    def deck_at(self, x: float, z: float) -> float:
        return self.sheer(z) + self.camber * min(1.0, self.half_beam(z) / 0.6) * (1 - min(1.0, abs(x) / self.half_beam(z)) ** self.crown)

    def edge(self, z: float, inset: float = 0.07) -> tuple[float, float]:
        """Posizione (x, y) sul bordo di coperta."""
        x = max(0.02, self.half_beam(z) - inset)
        return x, self.deck_at(x, z)

    def section(self, z: float, n_low: int = 22, n_high: int = 7) -> tuple[np.ndarray, np.ndarray]:
        """Semisezione (x, y): carena dalla chiglia allo spigolo, poi fianco fino al bordo."""
        b, n, s, k = self.half_beam(z), self.at("fullness", z), self.sheer(z), self.at("bottom", z)
        hard = self.at("chine", z)  # quanto è vivo lo spigolo
        knuckle = k + (s - k) * self.at("knuckle", z)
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
        low, high = low_soft * (1 - hard) + low_hard * hard, high_soft * (1 - hard) + high_hard * hard
        if self.round:
            # Il fianco si allarga del raggio, sale fino a sotto il bordo e si chiude con un quarto di tondo sulla coperta.
            r = min(self.round, b * 0.8); wide = lambda q: q + np.stack([r * np.clip(q[:, 0] / b, 0, 1) ** 1.5, np.zeros(len(q))], 1)
            low, high = wide(low), wide(high); f = np.clip((high[:, 1] - low[-1, 1]) / (s - low[-1, 1]), 0, 1)
            high[:, 1] = low[-1, 1] + (s - r - low[-1, 1]) * f
            a = np.linspace(0, math.pi / 2, 3 if n_high < 5 else 7)[1:]
            high = np.vstack([high, np.stack([high[-1, 0] - r * (1 - np.cos(a)), s - r + r * np.sin(a)], 1)])
        return low, high

    def hull(self, coarse: bool = False) -> list[trimesh.Trimesh]:
        """Fianchi e carena; UV = profilo laterale. Nella texture, dall'alto: fianco sinistro, fianco dritto, specchio di poppa."""
        zs = np.concatenate([np.linspace(self.stern, self.fore, 46), self.nose(26 if self.blunt else 22)[1:]])
        low, tall = self.side
        if coarse:
            zs = np.concatenate([zs[:46:5], zs[46::3], zs[-1:]])
        parts = []
        for side in (1, -1):
            for k in (0, 1):
                pts = np.array([[(side * x, y, z) for x, y in (self.section(z, 7, 3) if coarse else self.section(z))[k]] for z in zs])
                pts = np.concatenate([pts, pts[-1:] * (0, 1, 1)])  # il tagliamare si chiude sull'asse
                v = np.clip((pts[..., 1] - low) / tall, 0, 1) * 0.398 + (0.601 if side > 0 else 0.201)
                m = grid(pts, flip=side > 0)
                m.metadata["uv"] = np.stack([(pts[..., 2] - self.stern) / self.length, v], -1).reshape(-1, 2)
                parts.append(m)
        return parts

    def transom(self) -> trimesh.Trimesh:
        outline = np.vstack(self.section(self.stern)); widest = int(np.argmax(outline[:, 0])); b = self.half_beam(self.stern)
        out = outline[widest, 0]
        half = np.concatenate([np.linspace(0, b, 25), np.linspace(b, out, 7)[1:]]) if self.round else np.linspace(0, b, 25)
        xs = np.unique(np.concatenate([-half, half, [-self.cockpit_half, self.cockpit_half]]))
        rows, (wide, base, tall) = [], self.panel
        for x in xs:
            low = float(np.interp(abs(x), outline[:widest + 1, 0], outline[:widest + 1, 1]))
            if self.round and abs(x) > b:
                top = float(np.interp(-abs(x), -outline[widest:, 0], outline[widest:, 1]))
            else:
                top = self.cockpit_floor if self.aft is None and abs(x) < self.cockpit_half - 1e-6 else self.deck_at(x, self.stern)
            rows.append([(x, low + (max(top, low) - low) * f, self.stern) for f in (0, 0.5, 1)])
        rows = np.array(rows)
        m = grid(rows, flip=True)
        m.metadata["uv"] = np.stack([0.25 - rows[..., 0] / wide / 2, np.clip((rows[..., 1] - base) / tall, 0, 1) * 0.196 + 0.002], -1).reshape(-1, 2)
        return m

    def emblem(self, z0: float, z1: float, half: float, surface=None, lift: float = 0.004, n: int = 14) -> trimesh.Trimesh:
        """Riquadro della livrea dipinto in coperta o sulla tuga: numero velico o nome. Si legge guardando verso prua."""
        surface = surface or self.deck_at
        pts = np.array([[(x, surface(x, z) + lift, z) for x in np.linspace(-half, half, n)] for z in np.linspace(z0, z1, n)])
        m = grid(pts)
        m.metadata["uv"] = np.stack([0.752 - pts[..., 0] / half * 0.244, 0.002 + (pts[..., 2] - z0) / (z1 - z0) * 0.196], -1).reshape(-1, 2)
        return m

    def deck(self) -> list[trimesh.Trimesh]:
        """Coperta con il pozzetto, aperto o chiuso a poppa: passavanti, pareti e prodiero."""
        def strip(zs, x0, x1, n=13):
            # Verso il bordo i punti si infittiscono: se la coperta scende tonda, la curva resta liscia.
            soft = lambda a, b: a + (b - a) * (np.linspace(0, 1, n) if self.crown < 3 else np.sin(np.linspace(-math.pi / 2, math.pi / 2, n)) / 2 + 0.5)
            return grid(np.array([[(x, self.deck_at(x, z), z) for x in soft(x0(z), x1(z))] for z in zs]))
        start = self.stern if self.aft is None else self.aft
        aft, fore = np.linspace(start, self.cockpit_z, 34), np.concatenate([np.linspace(self.cockpit_z, self.fore, 48), self.nose(36 if self.blunt else 20)[1:]])
        if self.paint is not None:
            fore = np.sort(np.append(fore[abs(fore - self.paint) > 0.02], self.paint))
            self.bow_deck = strip(fore[fore >= self.paint], lambda z: -self.half_beam(z), self.half_beam, 31)
            fore = fore[fore <= self.paint]
        parts = [strip(aft, lambda z: self.cockpit_half, self.half_beam), strip(aft, lambda z: -self.half_beam(z), lambda z: -self.cockpit_half),
                 strip(fore, lambda z: -self.half_beam(z), self.half_beam, 31)]
        for s in (1, -1):
            parts.append(grid(np.array([[(s * self.cockpit_half, self.cockpit_floor + (self.deck_at(self.cockpit_half, z) - self.cockpit_floor) * f, z) for f in np.linspace(0, 1, 5)] for z in aft]), flip=s < 0))
        xs = np.linspace(-self.cockpit_half, self.cockpit_half, 17)
        wall = lambda z: np.array([[(x, self.cockpit_floor + (self.deck_at(x, z) - self.cockpit_floor) * f, z) for f in np.linspace(0, 1, 5)] for x in xs])
        parts.append(grid(wall(self.cockpit_z), flip=True))
        if self.aft is not None:
            parts += [grid(wall(self.aft)), strip(np.linspace(self.stern, self.aft, 22), lambda z: -self.half_beam(z), self.half_beam, 31)]
        return parts

    def immersed(self) -> float:
        """Volume di carena sotto il galleggiamento, in metri cubi."""
        zs, areas = np.linspace(self.stern, self.bow, 160), []
        for z in zs:
            p = np.vstack(self.section(z)); x, y = p[:, 0], p[:, 1]
            ys = np.linspace(min(y.min(), 0), 0, 60)
            areas.append(2 * np.trapezoid(np.interp(ys, y, x, left=0), ys) if y.min() < 0 else 0)
        return float(np.trapezoid(areas, zs))
