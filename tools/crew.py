"""Velisti a figura intera: volumi fusi insieme, resi superficie con i marching cubes e semplificati."""
from __future__ import annotations

import fast_simplification
import numpy as np
import trimesh
from skimage.measure import marching_cubes

SKIN, GLOVE, BOOT, TROUSER, VEST, CAP = (0.50, 0.25, 0.15), (0.03, 0.032, 0.036), (0.025, 0.027, 0.03), (0.055, 0.062, 0.072), (0.02, 0.022, 0.026), (0.03, 0.05, 0.09)
JACKET, YOKE = "giacca", "sprone"  # prendono il colore dell'equipaggio, lo sprone più scuro
TAPE, PATCH, SOLE = (0.62, 0.64, 0.64), (0.020, 0.022, 0.026), (0.30, 0.30, 0.29)
SHORTS, SHOE, HELMET = (0.040, 0.046, 0.056), (0.55, 0.56, 0.56), (0.70, 0.71, 0.70)


def capsule(p, a, b, ra, rb):
    """Distanza da un tronco di cono con estremi sferici."""
    a, b = np.array(a, float), np.array(b, float)
    d = b - a
    t = np.clip(((p - a) @ d) / (d @ d), 0, 1)
    return np.linalg.norm(p - a - t[..., None] * d, axis=-1) - (ra + (rb - ra) * t)


def ellipsoid(p, c, r, tilt=0.0):
    q = p - np.array(c)
    if tilt:
        y, z = q[..., 1] * np.cos(tilt) + q[..., 2] * np.sin(tilt), -q[..., 1] * np.sin(tilt) + q[..., 2] * np.cos(tilt)
        q = np.stack([q[..., 0], y, z], -1)
    r = np.array(r)
    k0, k1 = np.linalg.norm(q / r, axis=-1), np.linalg.norm(q / r**2, axis=-1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def blend(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def sailor(pose: str, faces: int = 9000, kit: str = "cerata", hat: str = "berretto", look: float = 0.0) -> list[tuple[trimesh.Trimesh, bool]]:
    """Restituisce coppie (mesh, colore_equipaggio). Origine sotto il bacino, prua verso +Z.

    `kit`: "cerata" d'altura con giubbotto autogonfiabile, oppure "regata" con maglia, pantaloncini e salvagente da deriva.
    `hat`: berretto, cappuccio, zucchetto o casco. `look`: quanto è girata la testa, in radianti."""
    if pose in ("helm", "stick"):  # seduto in falchetta, una mano sulla barra o sullo stick
        hip, chest, head, lean = (0, 0.11, 0.0), (0, 0.50, 0.07), (0, 0.80, 0.13), 0.14
        legs = [((s * 0.10, 0.11, 0.04), (s * 0.17, 0.15, 0.47), (s * 0.15, -0.28, 0.53)) for s in (1, -1)]
        arms = [((0.19, 0.60, 0.07), (0.31, 0.36, 0.06), (0.23, 0.24, 0.30)), ((-0.19, 0.60, 0.07), (-0.34, 0.39, 0.16), (-0.30, 0.22, 0.40))]
    elif pose == "rail":   # in falchetta, gambe fuori bordo e busto sporto oltre la draglia: prua del corpo verso l'esterno
        hip, chest, head, lean = (0, 0.11, 0.0), (0, 0.46, 0.17), (0, 0.72, 0.33), 0.42
        legs = [((s * 0.10, 0.11, 0.04), (s * 0.13, 0.10, 0.46), (s * 0.12, -0.32, 0.44)) for s in (1, -1)]
        arms = [((s * 0.19, 0.55, 0.19), (s * 0.29, 0.36, 0.34), (s * 0.15, 0.42, 0.56)) for s in (1, -1)]
    elif pose == "rail2":  # come sopra, un braccio sul ginocchio e l'altro sulla draglia
        hip, chest, head, lean = (0, 0.11, 0.0), (0.01, 0.46, 0.14), (0.02, 0.72, 0.29), 0.36
        legs = [((s * 0.10, 0.11, 0.04), (s * (0.14 + 0.03 * s), 0.11, 0.46), (s * 0.13, -0.32, 0.40 + 0.06 * s)) for s in (1, -1)]
        arms = [((0.19, 0.55, 0.16), (0.31, 0.33, 0.22), (0.22, 0.20, 0.44)), ((-0.19, 0.55, 0.16), (-0.27, 0.40, 0.36), (-0.13, 0.47, 0.56))]
    elif pose == "wheel":  # in piedi dietro la ruota, mani sulla corona
        hip, chest, head, lean = (0, 0.92, -0.05), (0, 1.31, 0.0), (0, 1.62, 0.07), 0.10
        legs = [((s * 0.10, 0.92, -0.04), (s * (0.15 + 0.04 * s), 0.52, 0.06 + 0.04 * s), (s * (0.17 + 0.05 * s), 0.10, -0.06 + 0.08 * s)) for s in (1, -1)]
        arms = [((0.19, 1.42, 0.02), (0.34, 1.18, 0.16), (0.34, 1.16, 0.42)), ((-0.19, 1.42, 0.02), (-0.34, 1.20, 0.18), (-0.30, 1.22, 0.42))]
    elif pose == "grind":  # alla colonnetta, braccia sulle maniglie
        hip, chest, head, lean = (0, 0.84, -0.16), (0, 1.18, 0.06), (0, 1.43, 0.24), 0.52
        legs = [((0.10, 0.84, -0.14), (0.17, 0.48, 0.02), (0.18, 0.10, 0.10)), ((-0.10, 0.84, -0.14), (-0.17, 0.46, -0.12), (-0.18, 0.10, -0.34))]
        arms = [((0.19, 1.27, 0.09), (0.29, 1.02, 0.22), (0.24, 1.05, 0.46)), ((-0.19, 1.27, 0.09), (-0.30, 1.05, 0.14), (-0.24, 0.86, 0.40))]
    else:                  # in piedi nel pozzetto, chino sul verricello
        hip, chest, head, lean = (0, 0.86, -0.08), (0, 1.22, 0.10), (0, 1.50, 0.25), 0.42
        legs = [((0.10, 0.86, -0.06), (0.15, 0.50, 0.10), (0.15, 0.10, -0.04)), ((-0.10, 0.86, -0.06), (-0.17, 0.48, -0.02), (-0.18, 0.10, -0.24))]
        arms = [((0.19, 1.31, 0.12), (0.30, 1.08, 0.24), (0.14, 0.98, 0.46)), ((-0.19, 1.31, 0.12), (-0.31, 1.09, 0.20), (-0.10, 1.00, 0.47))]
    lo, hi, h = np.array([-0.5, -0.45, -0.45]), np.array([0.5, 1.75, 0.80]), 0.0115
    n = np.ceil((hi - lo) / h).astype(int)
    p = np.stack(np.meshgrid(*[lo[i] + h * np.arange(n[i]) for i in range(3)], indexing="ij"), -1)
    hip, chest, head = (np.array(v, float) for v in (hip, chest, head))
    parts: list[tuple[object, np.ndarray]] = []
    race = kit == "regata"
    # Giacca: torace, vita e maniche larghe. In regata maglia aderente a maniche corte, avambracci e gambe scoperti.
    k = 0.93 if race else 1.0
    body = blend(ellipsoid(p, chest, (0.205 * k, 0.24, 0.145 * k), lean), ellipsoid(p, hip + (chest - hip) * 0.35, (0.175 * k, 0.20, 0.145 * k), lean), 0.10)
    trunk_only = body
    bare = None
    for shoulder, elbow, hand in arms:
        shoulder, hand, elbow = (np.array(v, float) for v in (shoulder, hand, elbow))
        wrist = elbow + (hand - elbow) * 0.80
        if race:
            arm = capsule(p, shoulder, shoulder + (elbow - shoulder) * 0.66, 0.068, 0.064)
            skin = np.minimum(capsule(p, shoulder + (elbow - shoulder) * 0.4, elbow, 0.047, 0.041), blend(capsule(p, elbow, elbow + (wrist - elbow) * 0.4, 0.042, 0.044), capsule(p, elbow + (wrist - elbow) * 0.4, wrist, 0.043, 0.029), 0.02))
            bare = skin if bare is None else np.minimum(bare, skin)
        else:
            arm = np.minimum(capsule(p, shoulder, elbow, 0.078, 0.062), capsule(p, elbow, wrist, 0.060, 0.047))
        body = blend(body, arm, 0.045)
    collar = capsule(p, chest + (head - chest) * 0.52, chest + (head - chest) * 0.66, 0.088, 0.080)
    body = blend(body, collar, 0.03)
    q = p * 1.0
    folds = np.sin(q[..., 1] * 46 + 5 * np.sin(q[..., 0] * 13) + 4 * np.sin(q[..., 2] * 11)) * 0.0034 + np.sin(q[..., 1] * 21 + q[..., 2] * 27 + 3 * np.sin(q[..., 0] * 17)) * 0.0040
    folds = folds * (0.55 if race else 1.0)
    parts.append((JACKET, body + folds))
    legs_d = ellipsoid(p, hip + np.array([0, -0.01, 0.0]), (0.172, 0.125, 0.15), lean * 0.5)
    for a, b, c in legs:
        a, b, c = (np.array(v, float) for v in (a, b, c))
        if race:
            legs_d = blend(legs_d, capsule(p, a, a + (b - a) * 0.72, 0.100, 0.088), 0.05)
            calf = b + (c - b) * 0.38
            skin = blend(np.minimum(capsule(p, a + (b - a) * 0.5, b, 0.072, 0.054), capsule(p, b, calf, 0.052, 0.058)), capsule(p, calf, c, 0.057, 0.035), 0.02)
            bare = np.minimum(bare, skin)
        else:
            legs_d = blend(legs_d, np.minimum(capsule(p, a, b, 0.098, 0.072), capsule(p, b, b + (c - b) * 0.62, 0.072, 0.066)), 0.05)
    parts.append((SHORTS if race else TROUSER, legs_d + folds * 0.9))
    if race:
        parts.append((SKIN, bare))
    for a, b, c in legs:
        c, b = np.array(c, float), np.array(b, float)
        shaft = capsule(p, b + (c - b) * 0.55, c, 0.064, 0.055)
        foot = capsule(p, c + (0, -0.055, -0.03), c + (0, -0.072, 0.155), 0.048, 0.040)
        if race:
            parts.append((SHOE, blend(capsule(p, c + (0, -0.01, -0.01), c + (0, -0.045, -0.01), 0.041, 0.046), foot, 0.03)))
        else:
            parts.append((BOOT, blend(shaft, foot, 0.03)))
    for shoulder, elbow, hand in arms:
        hand, elbow = np.array(hand, float), np.array(elbow, float)
        d = (hand - elbow) / np.linalg.norm(hand - elbow)
        parts.append((GLOVE, blend(capsule(p, elbow + (hand - elbow) * 0.80, hand, 0.037, 0.043), capsule(p, hand, hand + d * 0.045 + (0, -0.03, 0), 0.034, 0.026), 0.02)))
    # Testa: cranio, mascella, naso, collo; copricapo. Si costruisce diritta e poi si gira.
    body_p = p
    if look:
        c, s_ = np.cos(look), np.sin(look); q = p - head
        p = np.stack([q[..., 0] * c - q[..., 2] * s_, q[..., 1], q[..., 0] * s_ + q[..., 2] * c], -1) + head
    f = np.array([0, 0, 1.0])
    skull = blend(ellipsoid(p, head + (0, 0.035, -0.005), (0.076, 0.098, 0.094)), ellipsoid(p, head + (0, -0.045, 0.030), (0.056, 0.060, 0.062)), 0.04)
    skull = blend(skull, capsule(p, head + f * 0.088 + (0, 0.018, 0), head + f * 0.108 + (0, -0.012, 0), 0.010, 0.014), 0.018)
    skull = blend(skull, capsule(p, chest + (head - chest) * 0.5, head + (0, -0.04, -0.01), 0.058, 0.055), 0.03)
    for s in (1, -1):
        skull = blend(skull, ellipsoid(p, head + (s * 0.076, 0.010, -0.005), (0.012, 0.030, 0.020)), 0.01)
    parts.append((SKIN, skull))
    brim = (head[1] + 0.052 - p[..., 1]) + 0.12 * (p[..., 2] - head[2])
    if hat == "zucchetto":
        cap = np.maximum(ellipsoid(p, head + (0, 0.050, -0.010), (0.090, 0.108, 0.107)), head[1] + 0.030 - p[..., 1] + 0.30 * (p[..., 2] - head[2]))
        parts.append((CAP, np.minimum(cap, np.maximum(np.abs(cap) - 0.004, np.abs(p[..., 1] - head[1] - 0.045 - 0.30 * (p[..., 2] - head[2])) - 0.016))))
    elif hat == "casco":
        shell = np.maximum(ellipsoid(p, head + (0, 0.048, -0.010), (0.106, 0.120, 0.124)), head[1] + 0.036 - p[..., 1] + 0.10 * (p[..., 2] - head[2]))
        ears = np.minimum(*(ellipsoid(p, head + (s * 0.088, 0.008, -0.012), (0.018, 0.050, 0.040)) for s in (1, -1)))
        parts.append((HELMET, blend(shell, ears, 0.015)))
        parts.append((VEST, np.maximum(np.abs(np.linalg.norm((p - head - (0, -0.03, 0.0))[..., [0, 1]], axis=-1) - 0.086) - 0.005, np.maximum(np.abs(p[..., 2] - head[2] - 0.008) - 0.009, p[..., 1] - head[1] - 0.02))))
    elif hat == "cappuccio":
        hood = np.abs(ellipsoid(p, head + (0, 0.022, -0.014), (0.108, 0.130, 0.122))) - 0.009
        hood = np.maximum(hood, p[..., 2] - head[2] - 0.052 + 0.25 * (p[..., 1] - head[1]))
        parts.append((JACKET, hood))
        parts.append((CAP, np.maximum(ellipsoid(p, head + (0, 0.045, -0.008), (0.087, 0.104, 0.104)), brim)))
    else:
        cap = np.maximum(ellipsoid(p, head + (0, 0.045, -0.008), (0.087, 0.104, 0.104)), brim)
        visor = np.maximum(ellipsoid(p, head + (0, 0.060, 0.115), (0.072, 0.012, 0.070)), head[2] + 0.06 - p[..., 2])
        parts.append((CAP, np.minimum(cap, visor)))
    glasses = np.maximum(np.abs(ellipsoid(p, head + (0, 0.022, 0.002), (0.083, 0.10, 0.101))) - 0.004, np.abs(p[..., 1] - head[1] - 0.026) - 0.017)
    parts.append((VEST, np.maximum(glasses, head[2] - 0.0 - p[..., 2])))
    p = body_p
    height = p[..., 1] - chest[1] + (p[..., 2] - chest[2]) * lean
    if race:  # salvagente da deriva: gilet aderente con spallacci
        gilet = np.maximum(trunk_only - 0.017, np.maximum(height - 0.125, -height - 0.185))
        for s in (1, -1):
            gilet = np.minimum(gilet, np.maximum(trunk_only - 0.017, np.maximum(np.abs(p[..., 0] - chest[0] - s * 0.105) - 0.030, height - 0.30)))
        parts.append((VEST, gilet))
    else:     # giubbotto autogonfiabile: ferro di cavallo attorno al collo e cintura
        axis = chest + (head - chest) * 0.35
        for s in (1, -1):
            parts.append((VEST, capsule(p, chest + (s * 0.085, 0.17, 0.085), chest + (s * 0.088, -0.12, 0.135), 0.040, 0.032)))
        parts.append((VEST, np.maximum(np.abs(np.linalg.norm((p - axis)[..., [0, 2]], axis=-1) - 0.105) - 0.030, np.abs(p[..., 1] - axis[1] - 0.045) - 0.032)))
        parts.append((VEST, np.maximum(body - 0.012, np.abs(height + 0.15) - 0.018)))

    if faces > 1500 and not race:  # rifiniture che si vedono solo da vicino
        skin = body + folds
        back = p[..., 1] - chest[1] - 0.115 + (p[..., 2] - chest[2]) * 0.25
        trunk = np.linalg.norm((p - chest)[..., [0, 2]], axis=-1) - 0.235
        parts.append((YOKE, np.maximum.reduce([skin - 0.0065, -back, trunk])))
        for shoulder, elbow, hand in arms:
            a, b, c = (np.array(v, float) for v in (shoulder, elbow, hand))
            along = ((p - a) @ (b - a)) / ((b - a) @ (b - a)); near = np.linalg.norm(p - a - np.clip(along, 0, 1)[..., None] * (b - a), axis=-1) - 0.12
            parts.append((TAPE, np.maximum.reduce([skin - 0.0065, np.abs(along - 0.62) * np.linalg.norm(b - a) - 0.017, near])))
            fore = ((p - b) @ (c - b)) / ((c - b) @ (c - b)); close = np.linalg.norm(p - b - np.clip(fore, 0, 1)[..., None] * (c - b), axis=-1) - 0.10
            parts.append((YOKE, np.maximum.reduce([skin - 0.0065, np.abs(fore - 0.72) * np.linalg.norm(c - b) - 0.026, close])))
        for a, b, c in legs:
            a, b, c = (np.array(v, float) for v in (a, b, c))
            knee = np.linalg.norm(p - b - np.array([0, 0.0, 0.055]), axis=-1) - 0.092
            parts.append((PATCH, np.maximum(legs_d + folds * 0.9 - 0.007, knee)))
            foot = capsule(p, c + (0, -0.055, -0.03), c + (0, -0.072, 0.155), 0.052, 0.044)
            parts.append((SOLE, np.maximum(foot, p[..., 1] - (c[1] - 0.088))))

    # Ogni capo è una superficie chiusa a sé: i bordi fra giacca, cintura e pelle restano netti.
    groups: dict[object, np.ndarray] = {}
    for color, d in parts:
        groups[color] = d if color not in groups else np.minimum(groups[color], d)
    area = {c: float((np.abs(d) < h).sum()) for c, d in groups.items()}
    total, out = sum(area.values()), []
    for color, d in groups.items():
        verts, tris, _, _ = marching_cubes(d, 0.0, spacing=(h, h, h))
        mesh = trimesh.Trimesh(verts + lo, tris, process=True)
        target = max(min(260, faces // 12), int(faces * area[color] / total * (1.7 if color in (SKIN, VEST) else 1.3 if color in (YOKE, TAPE) else 1.0)))
        v, t = fast_simplification.simplify(mesh.vertices.astype(np.float32), mesh.faces, target_count=min(target, len(mesh.faces) - 1), agg=3 if faces > 1500 else 8)
        mesh = trimesh.Trimesh(v, t, process=True)
        trimesh.repair.fix_normals(mesh, multibody=True)
        mesh.metadata["normals"] = mesh.vertex_normals.copy()
        suit = color in (JACKET, YOKE)
        mesh.metadata["tint"] = {JACKET: (1.0, 1.0, 1.0), YOKE: (0.16, 0.17, 0.20)}.get(color, color)
        out.append((mesh, suit))
    return out
