#!/usr/bin/env python3
"""Genera src/assets/imoca60.glb: un IMOCA 60 con foil, linee originali entro i limiti di classe.

Stesse convenzioni delle altre barche: metri, Y in alto, prua verso +Z, sinistra verso +X, galleggiamento a Y = 0.
Pezzi che si muovono nel gioco: KEEL bascula attorno al suo perno, FOIL_* scorrono ruotando attorno al centro dell'arco,
MAST ruota con la randa, RUDDER_* seguono il timone, RUNNER_* vanno in bando sottovento.
Uso:  python tools/build_imoca60_glb.py [file.glb]
"""
from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np
import trimesh

sys.path.insert(0, str(Path(__file__).resolve().parent))
from boatkit import *  # noqa: E402,F403
from fittings import *  # noqa: E402,F403
from crew import sailor  # noqa: E402

OUT = Path(__file__).resolve().parents[1] / "src" / "assets" / "imoca60.glb"

# Limiti di classe: lunghezza, con bompresso, baglio, pescaggio, altezza, angolo della chiglia.
LOA, LOA_SPRIT, BEAM_MAX, DRAFT_MAX, AIR_MAX, CANT = 18.288, 20.12, 5.85, 4.50, 29.0, 38
BOW, STERN = LOA / 2, -LOA / 2
MAST_Z, MAST_FOOT, MAST_LEN, RAKE = -1.05, 1.92, 26.5, math.radians(3.6)
COCKPIT_Z, COCKPIT_AFT, COCKPIT_HALF, FLOOR = -2.70, -6.70, 1.18, 0.66
FOIL_C, FOIL_R, FOIL_Z = (3.12, 2.42), 2.70, 0.95
KEEL_Y, KEEL_Z, KEEL_LEN = -0.36, -0.55, 3.86

ROUND = 0.16  # raggio dello spigolo di coperta: il baglio massimo è due volte la mezza larghezza più il raggio
HALF_BEAM = [(STERN, 2.14), (-7.4, 2.39), (-5.0, 2.60), (-2.5, 2.68), (0.0, 2.66), (2.4, 2.50), (4.4, 2.20), (6.0, 1.80), (7.3, 1.33), (8.2, 0.89), (8.75, 0.54), (9.05, 0.24), (BOW, 0.03)]
SHEER = [(STERN, 1.16), (-5.0, 1.27), (0.0, 1.43), (4.5, 1.60), (BOW, 1.74)]
BOTTOM = [(STERN, 0.155), (-6.6, -0.022), (-3.4, -0.285), (-0.4, -0.395), (2.6, -0.342), (5.2, -0.095), (7.2, 0.19), (8.4, 0.42), (8.95, 0.57), (BOW, 0.745)]
FULLNESS = [(STERN, 3.8), (0.0, 3.2), (5.0, 2.8), (BOW, 2.8)]
CHINE = [(STERN, 1.0), (2.5, 1.0), (6.0, 0.85), (8.3, 0.55), (BOW, 0.3)]
KNUCKLE = [(STERN, 0.25), (-4.0, 0.36), (0.0, 0.40), (3.5, 0.40), (6.5, 0.39), (BOW, 0.36)]
SHAPE = Lines(LOA, HALF_BEAM, SHEER, BOTTOM, FULLNESS, CHINE, KNUCKLE, (COCKPIT_Z, COCKPIT_HALF, FLOOR), camber=0.30, crown=4.2, fore=5.6, blunt=True, aft=COCKPIT_AFT, round_=ROUND, side=(-0.5, 2.4), panel=(4.8, -0.05, 1.6), paint=7.05)
half_beam, sheer, deck_at, edge = SHAPE.half_beam, SHAPE.sheer, SHAPE.deck_at, SHAPE.edge

# Tuga: carena bassa che parte davanti all'albero e copre metà pozzetto. Mezza larghezza, altezza sulla coperta.
ROOF_AFT, ROOF_FORE = -4.75, 1.15
ROOF_HALF = [(ROOF_AFT, 1.62), (-3.4, 1.70), (-2.0, 1.60), (-0.9, 1.28), (0.2, 0.82), (ROOF_FORE, 0.30)]
ROOF_HEIGHT = [(ROOF_AFT, 0.66), (-3.6, 0.74), (-2.5, 0.68), (-1.5, 0.36), (-0.6, 0.18), (0.3, 0.07), (ROOF_FORE, 0.004)]


def roof_section(z: float, t: float, grow: float = 0.0) -> tuple[float, float, float]:
    """Punto della tuga: t da 0 (base sinistra) a 1 (base dritta). Fianchi inclinati, cielo quasi piatto, spigolo tondo."""
    a = math.pi * t
    w, h = curve(ROOF_HALF, z) + grow, curve(ROOF_HEIGHT, z) + grow
    c, s = math.cos(a), math.sin(a)
    flare = 1 - 0.20 * min(1.0, s**0.40)  # più stretta in alto
    return (w * flare * math.copysign(abs(c) ** 0.50, c), deck_at(min(w, half_beam(z) - 0.05), z) - 0.03 + h * s**0.40 + 0.05 * s**3 * min(1, h / 0.4), z)


ROOF_TABLE = {}


def roof_y(x: float, z: float) -> float:
    """Quota della tuga a distanza x dall'asse, o della coperta dove non c'è."""
    if not ROOF_AFT <= z <= ROOF_FORE:
        return deck_at(x, z)
    key = round(z, 3)
    if key not in ROOF_TABLE:
        ROOF_TABLE[key] = np.array([roof_section(z, t)[:2] for t in np.linspace(0, 0.5, 60)])[::-1]
    p = ROOF_TABLE[key]
    return float(np.interp(abs(x), p[:, 0], p[:, 1])) if abs(x) < p[-1][0] else deck_at(x, z)


# Vetri: (da, a) lungo la sezione e (da, a) lungo la barca.
PANES = [(lo, hi, z0, z1) for lo, hi in ((0.075, 0.185), (0.815, 0.925)) for z0, z1 in ((-4.40, -3.42), (-3.30, -2.42), (-2.30, -1.62))] + [(0.245, 0.480, -2.36, -1.52), (0.520, 0.755, -2.36, -1.52)]


def roof(m: Model) -> None:
    zs = np.linspace(ROOF_AFT, ROOF_FORE, 62)
    ts = np.linspace(0, 1, 49)
    m.add("BASE", "deck", grid(np.array([[roof_section(z, t) for t in ts] for z in zs]), flip=True))
    m.add("BASE", "matte", tinted((0.020, 0.022, 0.026), grid(np.array([[roof_section(z, t, -0.05) for t in np.linspace(0, 1, 29)] for z in np.linspace(ROOF_AFT + 0.01, COCKPIT_Z + 0.02, 12)]))))
    m.add("BASE", "glass", *[grid(np.array([[roof_section(z, t, 0.004) for t in np.linspace(a, b, 8)] for z in np.linspace(z0, z1, 10)]), flip=True) for a, b, z0, z1 in PANES])
    for a, b, z0, z1 in PANES:
        t, z = np.linspace(a, b, 7), np.linspace(z0, z1, 11)
        m.add("TRIM", "matte", frame([roof_section(z0, q, 0.005) for q in t] + [roof_section(q, b, 0.005) for q in z[1:]] + [roof_section(z1, q, 0.005) for q in t[::-1][1:]] + [roof_section(q, a, 0.005) for q in z[::-1][1:-1]], 0.009))
    m.add("DETAIL", "carbon", tube([roof_section(ROOF_AFT - 0.01, t, -0.02) for t in np.linspace(0.0, 1.0, 41)], 0.034, 9))
    # Paratia in fondo al pozzetto con gli schermi, tambuccio, tasche.
    rim = [roof_section(COCKPIT_Z + 0.03, t, -0.03) for t in np.linspace(0, 1, 29)]
    m.add("BASE", "matte", tinted((0.10, 0.105, 0.112), grid(np.array([[(x, FLOOR + (y - FLOOR) * f, z) for f in np.linspace(0, 1, 6)] for x, y, z in rim]))))
    z = COCKPIT_Z - 0.01
    m.add("DETAIL", "matte", tinted((0.005, 0.006, 0.007), box((0.62, 0.78, 0.02), (0, FLOOR + 0.42, z))), frame([(a, FLOOR + b, z - 0.02) for a, b in ((-0.33, 0.02), (0.33, 0.02), (0.33, 0.83), (-0.33, 0.83))], 0.018),
          tinted(DARK, box((0.44, 0.34, 0.08), (0.86, FLOOR + 0.30, z - 0.04), bevel=0.03), box((0.44, 0.34, 0.08), (-0.86, FLOOR + 0.30, z - 0.04), bevel=0.03)))
    top = FLOOR + 1.12
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.34, 0.22, 0.045), (x, top, z - 0.05), (-0.14, 0, 0), bevel=0.014) for x in (0.38, 0.0, -0.38)]))
    matrix = trimesh.transformations.euler_matrix(-0.14, 0, 0); matrix[:3, 3] = (0, top, z - 0.05)
    m.node("DISPLAY", matrix)
    m.add("DISPLAY", "glass", *[grid(np.array([[(x + w, h, -0.0238) for w in (0.150, -0.150)] for h in (-0.092, 0.092)]), flip=True) for x in (0.38, 0.0, -0.38)])
    # Cielo della tuga: pannelli solari, botola, maniglie, antenne.
    for s in (1, -1):
        for z0 in (-4.18, -3.32):
            zs = np.linspace(z0 - 0.36, z0 + 0.36, 5)
            m.add("DETAIL", "matte", tinted(BLACK, grid(np.array([[(s * x, roof_y(x, q) + 0.006, q) for x in np.linspace(0.20, 0.86, 9)] for q in zs]), flip=s < 0)))
            for i in range(4):
                for k in range(4):
                    x0, q0 = 0.215 + i * 0.158, z0 - 0.345 + k * 0.174
                    m.add("DETAIL", "solar", grid(np.array([[(s * x, roof_y(x, q) + 0.0095, q) for x in np.linspace(x0, x0 + 0.150, 3)] for q in np.linspace(q0, q0 + 0.166, 3)]), flip=s < 0))
        rail = [roof_section(q, 0.213 if s > 0 else 0.787, 0.055) for q in np.linspace(-4.5, -0.9, 24)]
        m.add("DETAIL", "carbon", tube(rail, 0.013, 8), *[rod(roof_section(q, 0.213 if s > 0 else 0.787, -0.01), roof_section(q, 0.213 if s > 0 else 0.787, 0.055), 0.011, 8) for q in (-4.5, -3.3, -2.1, -0.9)])
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.09, 0), (0.095, 0.02), (0.085, 0.055), (0.04, 0.075), (0, 0.078)], 0.0, roof_y(0, -4.4), -4.42, 18), lathe([(0, 0), (0.05, 0), (0.05, 0.05), (0.02, 0.062), (0, 0.063)], 0.95, roof_y(0.95, -4.4), -4.42, 14)))


def appendages(m: Model) -> None:
    """Chiglia basculante, foil ad arco, timoni che si alzano."""
    node = np.eye(4); node[:3, 3] = (0, KEEL_Y, KEEL_Z); m.node("KEEL", node)
    lead = bulb((0, 0, 0), 2.95, 0.245); lead.vertices[:, 0] *= 1.30; lead.apply_translation((0, -KEEL_LEN, 0.42))
    m.add("KEEL", "keel", foil((0, 0.05, 0.10), (0, -KEEL_LEN + 0.06, 0.02), 0.74, 0.60, 0.13, 12), lead)
    m.add("BASE", "keel", tube([(0, KEEL_Y - 0.02, KEEL_Z - 0.62), (0, KEEL_Y - 0.035, KEEL_Z + 0.02), (0, KEEL_Y - 0.02, KEEL_Z + 0.66)], [0.05, 0.10, 0.05], 12, smooth=1))
    for s, name in ((1, "PORT"), (-1, "STARBOARD")):
        # Il foil è un arco di cerchio: per uscire o rientrare ruota attorno al suo centro. In BASE la scassa sul fianco.
        node = trimesh.transformations.euler_matrix(math.radians(-4), 0, 0); node[:3, 3] = (s * FOIL_C[0], FOIL_C[1], FOIL_Z); m.node(f"FOIL_{name}", node)
        a = np.linspace(-66, 101, 46); f = (a + 66) / 167
        path = arc((0, 0, 0), FOIL_R, -66, 101, 46, s); path[:, 2] = -0.55 * np.clip(f - 0.45, 0, 1) ** 1.7
        chord = np.interp(f, [0, 0.35, 0.6, 0.8, 0.93, 1], [0.70, 0.82, 0.78, 0.60, 0.38, 0.10])
        cut = 25
        m.add(f"FOIL_{name}", "carbon", swept_foil(path[:cut + 1], chord[:cut + 1], 0.13))
        m.add(f"FOIL_{name}", "accent", swept_foil(path[cut:], chord[cut:], 0.11))
        a0 = math.radians(-17); at = np.array((s * (FOIL_C[0] + FOIL_R * math.sin(a0)), FOIL_C[1] - FOIL_R * math.cos(a0), FOIL_Z))
        ring = lambda k, d: [at + np.array((s * (d + 0.16 * k * math.cos(t) * 0.5), 0.16 * k * math.cos(t) * 0.9, 0.56 * k * math.sin(t))) for t in np.linspace(0, 2 * math.pi, 29)]
        m.add("DETAIL", "matte", tinted(BLACK, grid(np.array([ring(1.0, 0.05), ring(0.92, 0.075), ring(0.70, 0.07), ring(0.55, -0.02)]), flip=s < 0)))
        # Timone appeso allo specchio con la cassa che lo lascia alzare.
        matrix = trimesh.transformations.euler_matrix(0, 0, s * math.radians(16)); matrix[:3, 3] = (s * 1.60, 0.92, STERN - 0.17); m.node(f"RUDDER_{name}", matrix)
        m.add(f"RUDDER_{name}", "accent", foil((0, -0.82, 0.02), (0, -2.95, -0.05), 0.46, 0.27, 0.12, 12))
        m.add(f"RUDDER_{name}", "carbon", box((0.11, 0.86, 0.34), (0, -0.45, 0.02), bevel=0.035), rod((0, -0.02, 0.02), (0, 0.16, 0.02), 0.030, 12), tube([(0, 0.13, 0.02), (0, 0.17, 0.12), (s * -0.03, 0.20, 0.55)], [0.030, 0.026, 0.018], 10, smooth=1))
        m.add("DETAIL", "carbon", *[box((0.16, 0.050, 0.20), (s * (1.60 + 0.92 * 0.27 - y * 0.27), y, STERN - 0.07), bevel=0.012) for y in (0.80, 0.34)])


def mast_point(h: float, dz: float = 0.0) -> np.ndarray:
    """Punto dell'albero a quota h sopra il galleggiamento."""
    return np.array((0, h, MAST_Z - (h - MAST_FOOT) * math.tan(RAKE) + dz))


def rig(m: Model) -> None:
    matrix = trimesh.transformations.euler_matrix(-RAKE, 0, 0); matrix[:3, 3] = (0, MAST_FOOT, MAST_Z)
    m.node("MAST", matrix)
    m.add("MAST", "carbon", wing_spar(MAST_LEN, 0.56, 0.245))
    m.add("MAST", "matte", tinted((0.10, 0.105, 0.11), box((0.030, MAST_LEN - 2.0, 0.026), (0, MAST_LEN / 2 + 0.75, -0.372))))
    # Fasce di rinforzo, uscite delle drizze, radar, faro, testa.
    for y in (0.35, 10.6, 18.75, 25.4):
        k = 1 - 0.28 * max(0.0, (y / MAST_LEN - 0.55) / 0.45); u = np.linspace(0, 2 * math.pi, 33); x, z = np.sin(u) * (0.62 + 0.38 * np.cos(u * 0.5) ** 2) * 1.21, np.cos(u)
        ring = lambda g, dy: np.stack([x * (0.1225 * k + g), np.full(33, y + dy), (z * 0.5 - 0.16) * (0.56 * k + 2 * g)], 1)
        m.add("MAST", "matte", tinted((0.035, 0.038, 0.042), grid(np.array([ring(0, -0.14), ring(0.006, -0.12), ring(0.006, 0.12), ring(0, 0.14)]), flip=True)))
    m.add("MAST", "carbon", tube([(0, 5.75, 0.16), (0, 5.82, 0.30), (0, 5.84, 0.46)], [0.034, 0.030, 0.040], 10), box((0.30, 0.014, 0.28), (0, 5.85, 0.50), bevel=0.006))
    m.add("MAST", "paint", tinted(WHITE, lathe([(0, 0), (0.18, 0), (0.225, 0.025), (0.23, 0.06), (0.23, 0.12), (0.205, 0.165), (0.12, 0.195), (0, 0.205)], 0, 5.86, 0.50, 26)))
    m.add("MAST", "matte", tinted(BLACK, box((0.09, 0.13, 0.07), (0, 9.3, 0.205), bevel=0.018)), tinted(BLACK, tube([(0, MAST_LEN, -0.05), (0, MAST_LEN + 0.10, 0.18), (0, MAST_LEN + 0.42, 0.62)], 0.010, 6, smooth=1)),
          tinted(BLACK, *[lathe([(0, -0.022), (0.025, -0.006), (0.025, 0.006), (0, 0.022)], 0.07 * math.cos(a), MAST_LEN + 0.44, 0.60 + 0.07 * math.sin(a), 8) for a in (0, 2.09, 4.19)]),
          tinted(WHITE, lathe([(0, 0), (0.035, 0), (0.035, 0.07), (0, 0.08)], 0, MAST_LEN + 0.004, -0.10, 12)))
    m.add("MAST", "accent", grid(np.array([[(0, MAST_LEN + 0.12, 0.10), (0, MAST_LEN + 0.12, -0.14)], [(0, MAST_LEN + 0.14, 0.08), (0, MAST_LEN + 0.18, -0.18)]])))
    for x, z, c in ((0.05, 0.19, CREAM), (-0.05, 0.19, BLUE), (0.102, 0.08, RED), (-0.102, 0.08, GREEN)):
        m.add("MAST", "rope", tinted(c, tube([(x * 1.1, 0.25, z), (x, 1.3, z), (x * 0.86, MAST_LEN - 7.8, z * 0.94)], 0.0062, 5)))
    # Piede: rotula e mastra.
    y = roof_y(0.0, MAST_Z) + 0.02
    m.add("DETAIL", "carbon", lathe([(0.0, 0.0), (0.36, 0.0), (0.36, 0.02), (0.27, 0.05), (0.21, 0.10), (0.17, 0.13), (0, 0.14)], 0, y - 0.03, MAST_Z, 26))
    m.add("DETAIL", "matte", tinted(BLACK, *[block(0.27 * math.cos(a), y + 0.075, MAST_Z + 0.27 * math.sin(a), 0.036, 1.57 - a) for a in np.linspace(math.radians(-150), math.radians(-30), 6)]))
    hound, cap, low = mast_point(20.6), mast_point(27.6), mast_point(12.4)
    for s, name in ((1, "RUNNER_PORT"), (-1, "RUNNER_STARBOARD")):
        # Braccio che allarga le sartie: dal piede d'albero a fuori bordo, in alto e verso poppa.
        inner, outer = np.array((s * 0.32, roof_y(0.32, MAST_Z - 0.10) + 0.05, MAST_Z - 0.10)), np.array((s * 2.86, 3.42, MAST_Z - 1.12))
        ax = (outer - inner) / np.linalg.norm(outer - inner); up = np.cross(ax, (0, 0, 1.0)); up /= np.linalg.norm(up); fw = np.cross(up, ax); rows = []
        for f in np.linspace(0, 1, 13):
            k = 0.62 + 0.38 * math.sin(math.pi * min(1, 0.12 + 0.88 * f)) ** 0.6
            rows.append([inner + (outer - inner) * f + up * 0.052 * k * math.sin(a) + fw * 0.105 * k * math.cos(a) for a in np.linspace(0, 2 * math.pi, 19)])
        m.add("BASE", "carbon", grid(np.array(rows), flip=True))
        m.add("DETAIL", "anod", turned(outer - ax * 0.10, outer + ax * 0.05, [(0, 0.062), (0.02, 0.072), (0.12, 0.066), (0.15, 0.030), (0.151, 0)], 14), box((0.10, 0.10, 0.16), tuple(inner), bevel=0.03))
        plate = np.array((s * (half_beam(MAST_Z - 0.75) - 0.10), deck_at(half_beam(MAST_Z - 0.75) - 0.10, MAST_Z - 0.75), MAST_Z - 0.75))
        fore = np.array((s * (half_beam(1.6) - 0.10), deck_at(half_beam(1.6) - 0.10, 1.6), 1.6)); aft = np.array((s * (half_beam(-4.6) - 0.10), deck_at(half_beam(-4.6) - 0.10, -4.6), -4.6))
        m.add("BASE", "wire", rod(outer, cap, 0.0085, 6), rod(outer, hound, 0.0095, 6), rod(outer, low, 0.0080, 6), rod(outer, plate + (0, 0.05, 0), 0.0105, 6), rod(outer, fore + (0, 0.05, 0), 0.0065, 6), rod(outer, aft + (0, 0.05, 0), 0.0065, 6))
        for p, k in ((plate, 1.2), (fore, 0.8), (aft, 0.8)):
            shroud_base(m, p[0], p[1], p[2], outer, k)
        rx, rz = 2.02, -8.55; foot = np.array((s * rx, deck_at(rx, rz) + 0.12, rz))
        node = np.eye(4); node[:3, 3] = hound + (0, 0, -0.30); m.node(name, node)
        m.add(name, "wire", rod((0, 0, 0), foot - node[:3, 3], 0.0075, 6), rod(mast_point(27.9, -0.3) - node[:3, 3], foot * 0.25 + node[:3, 3] * 0.75 - node[:3, 3], 0.0055, 6))
        m.add("DETAIL", "matte", block(s * rx, deck_at(rx, rz) + 0.07, rz, 0.060)); m.add("DETAIL", "metal", padeye(s * rx, deck_at(rx, rz), rz, 0.045))
    # Stralli: vela di bolina e trinchetta restano avvolte sui loro tamburi.
    for z0, top, r in ((7.15, 20.6, 0.0105), (3.95, 15.2, 0.0085)):
        y0 = roof_y(0, z0); m.add("BASE", "wire", rod((0, y0 + 0.10, z0), mast_point(top, 0.20), r, 6))
        m.add("DETAIL", "anod", lathe([(0, 0), (0.105, 0), (0.105, 0.014), (0.05, 0.022), (0.05, 0.090), (0.105, 0.098), (0.105, 0.112), (0.045, 0.13), (0.03, 0.24), (0, 0.24)], 0, y0 + 0.055, z0, 22)); m.add("DETAIL", "metal", padeye(0, y0, z0, 0.05))
        m.add("DETAIL", "rope", tinted(CREAM, tube([(0.05, y0 + 0.10, z0), (0.30, deck_at(0.3, z0 - 0.6) + 0.03, z0 - 0.7), (half_beam(z0 - 2.4) - 0.42, deck_at(half_beam(z0 - 2.4) - 0.42, z0 - 2.4) + 0.025, z0 - 2.4), (2.32, deck_at(2.32, 0.0) + 0.025, 0.0), (2.26, deck_at(2.26, -3.4) + 0.025, -3.4)], 0.0058, 6, smooth=2)))
    # Bompresso con briglia e venti laterali.
    end = STERN + LOA_SPRIT - 0.04
    level = lambda z: float(np.interp(z, [6.9, BOW, end], [deck_at(0, 6.9) + 0.02, 1.86, 1.97]))
    m.add("BASE", "carbon", tube([(0, level(z), z) for z in (6.9, 7.8, BOW, end)], [0.060, 0.092, 0.092, 0.060], 16))
    m.add("DETAIL", "wire", rod((0, 1.92, end - 0.08), (0, 0.86, BOW - 0.004), 0.010, 6), *[rod((s * 0.05, 1.95, end - 0.08), side_plate(m, SHAPE, s, 1.42, 7.35, (s * 0.05, 1.95, end - 0.08)), 0.0065, 6) for s in (1, -1)])
    m.add("DETAIL", "metal", padeye(0, 2.02, end - 0.12, 0.05), padeye(0, 2.00, end - 0.62, 0.05), box((0.05, 0.10, 0.05), (0, 0.86, BOW), bevel=0.01))
    m.add("DETAIL", "anod", lathe([(0, 0), (0.10, 0), (0.10, 0.013), (0.047, 0.021), (0.047, 0.086), (0.10, 0.094), (0.10, 0.107), (0.042, 0.122), (0.03, 0.23), (0, 0.23)], 0, 2.045, end - 0.12, 22))
    for z, w in ((7.4, 0.10), (BOW - 0.10, 0.12), (end - 0.35, 0.05)):
        r = float(np.interp(z, [6.9, 7.8, BOW, end], [0.060, 0.092, 0.092, 0.060])); m.add("DETAIL", "matte", tinted(DARK, turned((0, level(z - w / 2), z - w / 2), (0, level(z + w / 2), z + w / 2), [(0, r), (0.006, r + 0.005), (w - 0.006, r + 0.005), (w, r)], 18)))
    # Boma: cassone in carbonio col sacco della randa.
    tack = mast_point(3.55, -0.42); pivot = np.eye(4); pivot[:3, 3] = tack - (0, 0.17, 0)
    m.node("BOOM", pivot); m.node("BOOM_TRIM", pivot)
    size = lambda z: 0.19 * (1 - 0.30 * abs(z + 3.2) / 4.2)
    sections = [[(0.115 * math.cos(a) * (1 + 0.10 * math.sin(a)), size(z) * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 25)] for z in np.linspace(0, -7.25, 18)]
    m.add("BOOM", "carbon", grid(np.array(sections)), grid(np.array([[(p[0] * f, p[1] * f, p[2]) for p in sections[-1]] for f in (1, 0.5, 0.01)])), tube([(0, -1.35, 0.06), (0, -0.16, -2.1)], [0.042, 0.034], 12))
    m.add("BOOM", "anod", rod((0, 0, 0.08), (0, 0, -0.05), 0.07, 14), box((0.12, 0.035, 0.08), (0, -0.115, -6.95), bevel=0.012), box((0.12, 0.035, 0.08), (0, -0.13, -6.1), bevel=0.012))
    m.add("BOOM", "matte", block(0, -0.19, -6.95, 0.062), block(0, -0.20, -6.1, 0.055), tinted(BLACK, box((0.24, 0.09, 0.13), (0, 0.0, -7.28), bevel=0.03)))
    for s in (1, -1):  # sponde di tela che raccolgono la randa e lazy jack
        wall = np.array([[(s * (0.105 + 0.17 * f + 0.012 * math.sin(z * 5.1 + f * 2) * f), 0.07 + 0.15 * f**0.7 - 0.05 * math.sin(z * 2.7) ** 2 * f, z) for f in np.linspace(0, 1, 6)] for z in np.linspace(-0.25, -7.0, 36)])
        m.add("BOOM", "matte", tinted((0.045, 0.05, 0.058), grid(wall, flip=s < 0)), tinted((0.045, 0.05, 0.058), grid(wall * (0.985, 1, 1), flip=s > 0)))
    m.add("BOOM", "rope", *[tinted(c, tube([(x, 0.05, -7.15), (x * 1.06, -0.06, -4.6), (x, -0.09, -0.15)], 0.0070, 6, smooth=1)) for x, c in ((0.122, RED), (-0.122, BLUE))])
    m.add("BOOM_TRIM", "matte", strop(-6.95, 0.115, size(-6.95), CREAM, 7), strop(-6.1, 0.115, size(-6.1), CREAM, 6), strop(-2.1, 0.115, size(-2.1), GREY, 6), strop(-6.55, 0.115, size(-6.55), YELLOW, 4))
    m.add("BOOM_TRIM", "metal", *[rod((-0.075, 0.02, -7.33 + d), (0.075, 0.02, -7.33 + d), 0.034, 12) for d in (0.0, 0.07)])


def cockpit(m: Model) -> None:
    f = FLOOR
    zs = np.linspace(COCKPIT_AFT, COCKPIT_Z, 34)
    m.add("BASE", "deck", grid(np.array([[(x, f, z) for x in np.linspace(-COCKPIT_HALF, COCKPIT_HALF, 25)] for z in zs])))
    for x0, x1 in ((-1.10, -0.40), (-0.34, 0.34), (0.40, 1.10)):
        for z0, z1 in ((-6.60, -5.35), (-5.27, -4.02), (-3.94, -2.80)):
            m.add("DETAIL", "nonskid", panel((z0, z1, lambda z, a=x0: a, lambda z, b=x1: b), lambda x, z: f))
    # Colonnetta con le maniglie e, ai lati, i verricelli sul bordo del pozzetto.
    m.add("DETAIL", "carbon", tube([(0, f, -3.65), (0, f + 0.10, -3.65), (0, f + 0.78, -3.65)], [0.150, 0.080, 0.064], 14, smooth=1), box((0.32, 0.12, 0.14), (0, f + 0.82, -3.65), bevel=0.03))
    for s in (1, -1):
        m.add("DETAIL", "metal", rod((s * 0.12, f + 0.82, -3.65), (s * 0.23, f + 0.82, -3.65), 0.018, 8), box((0.018, 0.30, 0.035), (s * 0.24, f + 0.82 + s * 0.11, -3.65), bevel=0.006))
        m.add("DETAIL", "matte", tinted(BLACK, rod((s * 0.25, f + 0.82 + s * 0.24, -3.65), (s * 0.47, f + 0.82 + s * 0.24, -3.65), 0.021, 10)))
        for x, z, r, c in ((1.47, -4.98, 0.135, CREAM), (1.44, -5.62, 0.115, BLUE)):
            winch(m, s * x, deck_at(x, z) + 0.01, z, r, c, (s * 1.02, f + 0.03, z - 0.10))
        m.add("DETAIL", "rope", pile(s * 0.92, f + 0.004, -5.25, 0.26, CREAM, 5 + s, 11), pile(s * 0.88, f + 0.004, -6.05, 0.24, BLUE, 9 + s, 10), pile(s * 0.72, f + 0.004, -4.45, 0.22, RED if s > 0 else GREEN, 13 + s, 9))
        # Sedile imbottito, puntapiedi, tasche.
        m.add("DETAIL", "matte", tinted((0.030, 0.033, 0.038), box((0.34, 0.13, 0.95), (s * 0.98, f + 0.40, -3.42), bevel=0.05)), tinted((0.09, 0.095, 0.10), box((0.38, 0.33, 1.02), (s * 0.98, f + 0.17, -3.42), bevel=0.03), box((0.045, 0.07, 2.3), (s * 0.37, f + 0.035, -5.4), bevel=0.014)),
              tinted(DARK, box((0.06, 0.30, 0.90), (s * (COCKPIT_HALF - 0.035), f + 0.36, -5.95), bevel=0.025)))
        # Barra: due aste che escono dallo specchio e lo stick.
        m.add("DETAIL", "metal", rod((s * 1.02, deck_at(1.0, COCKPIT_AFT) + 0.03, COCKPIT_AFT + 0.02), (s * 0.86, f + 0.62, -6.05), 0.013, 10)); m.add("DETAIL", "matte", tinted(BLACK, rod((s * 0.86, f + 0.62, -6.05), (s * 0.83, f + 0.60, -5.93), 0.019, 10)))
        # Rinvii delle scotte in coperta: rotaie e bozzelli.
        rail_track(m, s * 1.92, -2.60, -0.55, lambda x, z: deck_at(abs(x), z) + 0.004, -1.35)
        y = lambda x, z: deck_at(x, z) + 0.030
        m.add("DETAIL", "rope", tinted(CREAM, tube([(s * 1.92, y(1.92, -1.35) + 0.06, -1.40), (s * 1.90, y(1.9, -3.0), -3.0), (s * 1.78, y(1.78, -4.5), -4.5), (s * 1.60, y(1.6, -4.9) + 0.06, -4.90)], 0.0066, 6, smooth=2)),
              tinted(BLUE, tube([(s * 2.10, y(2.1, -7.6) + 0.05, -7.6), (s * 2.02, y(2.02, -6.8), -6.8), (s * 1.56, y(1.56, -5.7) + 0.05, -5.66)], 0.0066, 6, smooth=2)))
        m.add("DETAIL", "matte", block(s * 2.10, deck_at(2.10, -7.6) + 0.06, -7.6, 0.060))
    # Labbro del pozzetto dietro la tuga.
    lip = lambda x, z: deck_at(x, z) + 0.012
    m.add("DETAIL", "deck", tube([(s_ * COCKPIT_HALF, lip(COCKPIT_HALF, z), z) for s_, z in ((1, ROOF_AFT), (1, -5.6), (1, COCKPIT_AFT + 0.10), (0.92, COCKPIT_AFT), (-0.92, COCKPIT_AFT), (-1, COCKPIT_AFT + 0.10), (-1, -5.6), (-1, ROOF_AFT))], 0.032, 9))
    # Piano manovre davanti alla tuga, da un lato e dall'altro: stopper e cime che vengono dall'albero.
    for s in (1, -1):
        for i, c in enumerate((RED, BLUE, GREEN, CREAM, YELLOW)):
            x, z = 0.98 + i * 0.075, -4.42
            clutch(m, s * x, roof_y(x, z) - 0.006, z, c)
            m.add("DETAIL", "rope", tinted(c, tube([(s * x, roof_y(x, -4.3) + 0.022, -4.30), (s * (x + 0.01), roof_y(x + 0.01, -2.9) + 0.014, -2.9), (s * (0.62 + i * 0.05), roof_y(0.62 + i * 0.05, -1.55) + 0.016, -1.55), (s * (0.20 + i * 0.02), MAST_FOOT + 0.02, MAST_Z - 0.16)], 0.0060, 6, smooth=1)),
                  tinted(c, tube([(s * x, roof_y(x, z) + 0.03, z - 0.08), (s * x, roof_y(x, ROOF_AFT) + 0.03, ROOF_AFT - 0.02), (s * (x - 0.03), deck_at(1.0, -4.9) - 0.12, -4.86), (s * (0.80 + i * 0.05), f + 0.05, -4.62)], 0.0060, 6, smooth=1)))


def deck_gear(m: Model) -> None:
    for s in (1, -1):
        outer = lambda z: half_beam(z) - 0.32
        for z0, z1, inner in ((-8.95, -7.75, lambda z: 1.10), (-6.55, -4.85, lambda z: 1.78), (-4.65, -2.70, lambda z: 1.98), (-2.55, -0.35, lambda z: curve(ROOF_HALF, min(z, 1.7)) + 0.26), (-0.20, 1.70, lambda z: curve(ROOF_HALF, min(z, 1.7)) + 0.26), (1.90, 3.50, lambda z: 0.36), (3.65, 5.30, lambda z: 0.36), (5.45, 6.75, lambda z: 0.34)):
            left, right = (inner, outer) if s > 0 else (lambda z, o=outer: -o(z), lambda z, i=inner: -i(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=20))
        # Pulpiti separati a prua e balcone di poppa basso.
        bx, by = edge(7.75, 0.16)
        arch = [(s * bx, by, 7.75), (s * bx, by + 0.58, 7.75), (s * (bx - 0.04), by + 0.66, 7.85), (s * 0.34, by + 0.66, 8.92), (s * 0.28, by + 0.62, 8.99), (s * 0.24, deck_at(0.24, 8.86), 8.86)]
        lamp = bend(arch)[11]; nav_light(m, s, abs(lamp[0]) + 0.02, lamp[1] + 0.06, lamp[2])
        m.add("DETAIL", "metal", tube(arch, 0.0145, 9, smooth=2), tube([(s * bx, by + 0.33, 7.75), (s * 0.29, 2.10, 8.94)], 0.010, 7))
        px, py = edge(-8.95, 0.16)
        m.add("DETAIL", "metal", tube([(s * px, py, -7.95), (s * px, py + 0.52, -7.97), (s * px, py + 0.60, -8.07), (s * px, py + 0.60, -8.88), (s * (px - 0.10), py + 0.60, -8.98), (s * (px - 0.70), py + 0.60, -8.98), (s * (px - 0.78), py + 0.52, -8.98), (s * (px - 0.78), py - 0.02, -8.98)], 0.0145, 9, smooth=2),
              tube([(s * px, py + 0.30, -7.97), (s * px, py + 0.30, -8.90), (s * (px - 0.08), py + 0.30, -8.98), (s * (px - 0.78), py + 0.30, -8.98)], 0.010, 8, smooth=2))
        for z in (6.55, -8.15):
            cleat(m, s * edge(z, 0.30)[0], edge(z, 0.30)[1], z)
        web = np.array([[(s * (max(0.46, half_beam(z) - 0.66) + w), deck_at(max(0.46, half_beam(z) - 0.66), z) + 0.009, z) for w in (-0.013, 0.013)] for z in np.linspace(-7.6, 6.6, 70)])
        m.add("DETAIL", "matte", tinted(YELLOW, grid(web, flip=s < 0)))
        # Idrogeneratore sollevato sullo specchio.
        x, y = 0.86, 1.18
        m.add("DETAIL", "carbon", box((0.15, 0.16, 0.10), (s * x, y - 0.20, STERN - 0.04), bevel=0.02), tube([(s * x, y - 0.14, STERN - 0.10), (s * x, y + 0.26, STERN - 0.50), (s * x, y + 0.44, STERN - 0.88)], [0.034, 0.030, 0.026], 10, smooth=1))
        m.add("DETAIL", "paint", tinted(WHITE, turned((s * x, y + 0.40, STERN - 0.74), (s * x, y + 0.56, STERN - 1.10), [(0, 0.0), (0.02, 0.035), (0.10, 0.058), (0.28, 0.052), (0.37, 0.026), (0.39, 0)], 14)))
        for a in (0.5, 2.6, 4.7):
            hub = np.array((s * x, y + 0.565, STERN - 1.105)); tip = hub + np.array((0.19 * math.cos(a), 0.19 * math.sin(a) * 0.9, 0.19 * math.sin(a) * 0.42)); m.add("DETAIL", "matte", tinted(BLACK, swept_foil([hub, (hub + tip) / 2, tip], [0.040, 0.055, 0.020], 0.14)))
    guardrail(m, SHAPE, [-6.6, -4.9, -3.2, -1.5, 0.3, 2.1, 3.9, 5.7], (-7.96, 7.75), inset=0.16)
    # Oblò, trasto della randa, zattera, botola di poppa.
    for z, w in ((5.05, 0.62), (2.75, 0.62)):
        hatch(m, z, w, w, deck_at)
    track = [(x, deck_at(x, -7.32) + 0.075, -7.32 - 0.10 * (1 - (x / 1.95) ** 2)) for x in np.linspace(-1.95, 1.95, 25)]
    m.add("DETAIL", "matte", tinted(BLACK, tube(track, 0.030, 8))); m.add("DETAIL", "anod", box((0.20, 0.075, 0.16), (0, deck_at(0, -7.4) + 0.10, -7.42), bevel=0.018), *[box((0.06, 0.10, 0.09), (x, deck_at(x, -7.33) + 0.04, -7.33 - 0.10 * (1 - (x / 1.95) ** 2)), bevel=0.012) for x in (-1.9, -0.95, 0.95, 1.9)])
    m.add("DETAIL", "matte", block(0, deck_at(0, -7.4) + 0.19, -7.42, 0.062))
    for s in (1, -1):
        m.add("DETAIL", "rope", tinted(RED if s > 0 else GREEN, tube([(s * 0.10, deck_at(0, -7.4) + 0.10, -7.42), (s * 1.9, deck_at(1.9, -7.33) + 0.10, -7.36), (s * 1.75, deck_at(1.75, -6.6) + 0.03, -6.6), (s * 1.60, deck_at(1.60, -5.9) + 0.03, -5.90), (s * 1.46, deck_at(1.46, -5.7) + 0.05, -5.72)], 0.0058, 6, smooth=1)))
    for x, z, w, l in ((0.0, -8.25, 0.84, 0.66), (0.0, -7.92, 0.0, 0.0)):
        if w:
            m.add("DETAIL", "deck", box((w, 0.030, l), (x, deck_at(x, z) + 0.004, z), bevel=0.012)); m.add("TRIM", "matte", frame([(a, deck_at(a, b) + 0.020, b) for a, b in ((-w / 2, z - l / 2), (w / 2, z - l / 2), (w / 2, z + l / 2), (-w / 2, z + l / 2))], 0.006), tinted(RED, box((0.18, 0.012, 0.035), (x, deck_at(x, z) + 0.024, z - l / 2 + 0.09), bevel=0.004)))
    # Vele nei sacchi: gennaker lungo la battagliola di prua, un'altra in poppa.
    path = [(x, deck_at(x, z) + 0.13, z) for x, z in ((0.62, 6.1), (0.95, 5.0), (1.28, 3.7), (1.52, 2.4), (1.66, 1.2))]
    m.add("DETAIL", "matte", bag(path, 0.17, STEEL, 6, 3)); m.add("DETAIL", "matte", bag([(-1.75, deck_at(1.75, -8.55) + 0.14, -8.62), (-0.95, deck_at(0.95, -8.6) + 0.14, -8.66), (-0.62, deck_at(0.62, -8.6) + 0.14, -8.66)], 0.17, (0.30, 0.31, 0.32), 3, 8))
    # Antenne: cupole satellitari ai due angoli, sonda, asta.
    px, py = edge(-8.95, 0.16)
    dome = lambda r: [(0, 0), (r * 0.8, 0), (r * 0.95, r * 0.11), (r, r * 0.28), (r, r * 0.72), *[(r * math.cos(t), r * 0.72 + r * 0.95 * math.sin(t)) for t in np.linspace(0.15, math.pi / 2, 9)]]
    m.add("DETAIL", "paint", tinted(WHITE, lathe(dome(0.17), px - 0.30, py + 0.66, -8.94, 28), lathe(dome(0.11), -(px - 0.30), py + 0.66, -8.94, 24)))
    m.add("DETAIL", "metal", rod((px - 0.30, py + 0.58, -8.95), (px - 0.30, py + 0.68, -8.95), 0.02), rod((-(px - 0.30), py + 0.58, -8.95), (-(px - 0.30), py + 0.68, -8.95), 0.02))
    m.add("DETAIL", "matte", tinted(WHITE, tube([(-(px - 0.60), py + 0.6, -8.98), (-(px - 0.60), py + 1.95, -9.02)], [0.012, 0.004], 7)))
    horseshoe(m, px + 0.05, py + 0.34, -8.42)
    m.add("DETAIL", "matte", tinted(YELLOW, tube([(-(px + 0.05), py + 0.02, -8.45), (-(px + 0.05), py + 1.1, -8.55), (-(px + 0.05), py + 2.05, -8.64)], [0.028, 0.015, 0.008], 9)), tinted(BLACK, tube([(-(px + 0.05), py + 0.02, -8.45), (-(px + 0.05), py + 0.36, -8.482)], 0.042, 10)))
    deck_padeyes(m, [(s * x, z) for s in (1, -1) for x, z in ((2.30, 0.9), (1.85, 3.4), (2.40, -3.6), (1.20, 5.6), (0.40, 7.4), (2.15, -6.9))], deck_at)


def transom(m: Model) -> None:
    z = STERN
    p = np.vstack(SHAPE.section(z)); low = [(x, y, z + 0.002) for x, y in np.vstack([p[:-7:2], p[-7:]])]; top = [(x, deck_at(x, z), z + 0.002) for x in np.linspace(p[-1][0], 0, 21)]
    m.add("DETAIL", "deck", *[tube([(s * x, y, q) for x, y, q in low + top[1:]], 0.012, 6) for s in (1, -1)])
    # Portello di fuga a filo e scarichi del pozzetto.
    m.add("DETAIL", "matte", tinted(BLACK, box((0.60, 0.44, 0.026), (0, 0.62, z - 0.006), bevel=0.012))); m.add("DETAIL", "glass", box((0.50, 0.34, 0.012), (0, 0.62, z - 0.020), bevel=0.005))
    m.add("DETAIL", "metal", *[box((0.06, 0.020, 0.018), (d, 0.44, z - 0.026), bevel=0.004) for d in (-0.16, 0.16)], *[turned((s * 0.52, 0.34, z + 0.004), (s * 0.52, 0.34, z - 0.02), [(0, 0.050), (0.010, 0.050), (0.012, 0.040), (0.012, 0.030), (0.002, 0.030)], 16) for s in (1, -1)])


def build() -> Model:
    m = Model()
    m.add("BASE", "hull", *SHAPE.hull(), SHAPE.transom(), SHAPE.emblem(3.75, 4.55, 0.92))
    m.coarse_hull = [*SHAPE.hull(coarse=True), SHAPE.transom(), SHAPE.emblem(3.75, 4.55, 0.92, n=5)]
    m.add("BASE", "deck", *SHAPE.deck()); m.add("BASE", "accent", SHAPE.bow_deck)
    roof(m); appendages(m); rig(m); cockpit(m); deck_gear(m); transom(m)
    for name, pose in (("HELM", "stick"), ("CREW", "grind")):
        m.node(name); m.node(f"{name}_FAR")
        for faces, target in ((700, f"{name}_FAR"), (10500, name)):
            for mesh, suit in sailor(pose, faces):
                m.add(target, "suit" if suit else "matte", mesh)
    return m


def check(bounds: dict, triangles: int) -> dict[str, float]:
    low, high = np.min([b[0] for b in bounds.values()], 0), np.max([b[1] for b in bounds.values()], 0)
    hull_low, hull_high = bounds[("BASE", "hull")]; size = hull_high - hull_low
    report = {"lunghezza": size[2], "con bompresso": bounds[("BASE", "carbon")][1][2] - STERN, "baglio": max(size[0], 2 * bounds[("BASE", "carbon")][1][0]), "pescaggio": -low[1], "altezza": high[1]}
    for key, limit in {"lunghezza": LOA, "con bompresso": LOA_SPRIT, "baglio": BEAM_MAX, "pescaggio": DRAFT_MAX, "altezza": AIR_MAX + 0.3}.items():
        if report[key] > limit + 1e-2:
            raise SystemExit(f"{key}: {report[key]:.3f} m supera il limite di {limit} m")
    volume = SHAPE.immersed()
    if not 8.2 <= volume <= 10.0:
        raise SystemExit(f"Carena: {volume:.2f} m³, non adatta a una barca da 9 tonnellate")
    if bounds[("DETAIL", "port")][0][0] <= 0:
        raise SystemExit("La luce rossa deve stare a sinistra (+X)")
    return {**report, "largo con i foil": 2 * bounds[("FOIL_PORT", "accent")][1][0], "carena_m3": volume, "triangoli": triangles}


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else OUT
    model = build()
    model.export(target, check)
    for key, value in model.report.items():
        print(f"{key:18s} {value:.2f}" if key != "triangoli" else f"{key:18s} {value}")
    print(f"Scritto {target} ({target.stat().st_size / 1024:.0f} kB)")
