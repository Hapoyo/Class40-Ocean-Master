#!/usr/bin/env python3
"""Genera src/assets/mini650.glb: un Mini 6.50 prototipo con prua a cucchiaio, linee originali entro la Jauge Mini 2026.

Stesse convenzioni delle altre barche: metri, Y in alto, prua verso +Z, sinistra verso +X, galleggiamento a Y = 0.
Pezzi che si muovono nel gioco: KEEL bascula, BOARD_* sono le due derive che scendono sottovento, TILLER è la barra,
RUDDER_* seguono il timone. Uso:  python tools/build_mini650_glb.py [file.glb]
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

OUT = Path(__file__).resolve().parents[1] / "src" / "assets" / "mini650.glb"

# Jauge Mini 2026, prototipi: J-2, J-3, J-4, J-5, J-7, J-8, J-9, J-28.
LOA, BEAM_MAX, DRAFT_MAX, AIR_MAX, FREEBOARD, CAMBER = 6.50, 3.00, 2.00, 12.0, 0.75, 0.05
BOW, STERN = LOA / 2, -LOA / 2
MAST_Z, MAST_TOP = 0.42, 11.62
COCKPIT_Z, COCKPIT_HALF, FLOOR = -0.98, 0.43, 0.30
KEEL_Y, KEEL_Z, KEEL_LEN = -0.13, -0.10, 1.74
BOARD_X, BOARD_Z, BOARD_LEAN = 0.80, 0.86, math.radians(13)

ROUND = 0.07
HALF_BEAM = [(STERN, 1.30), (-2.4, 1.385), (-1.2, 1.427), (0.0, 1.428), (0.9, 1.40), (1.6, 1.315), (2.2, 1.13), (2.65, 0.88), (2.95, 0.60), (3.13, 0.36), (3.22, 0.16), (BOW, 0.02)]
SHEER = [(STERN, 0.74), (-1.5, 0.78), (0.5, 0.84), (BOW, 0.96)]
BOTTOM = [(STERN, 0.069), (-2.2, -0.043), (-1.0, -0.168), (0.2, -0.207), (1.2, -0.125), (2.0, 0.028), (2.6, 0.198), (2.95, 0.334), (3.15, 0.453), (BOW, 0.594)]
FULLNESS = [(STERN, 3.6), (0.0, 3.1), (1.8, 2.9), (BOW, 2.6)]
CHINE = [(STERN, 0.95), (-1.0, 0.80), (0.8, 0.55), (2.2, 0.30), (BOW, 0.15)]
KNUCKLE = [(STERN, 0.30), (0.0, 0.36), (1.8, 0.36), (BOW, 0.34)]
SHAPE = Lines(LOA, HALF_BEAM, SHEER, BOTTOM, FULLNESS, CHINE, KNUCKLE, (COCKPIT_Z, COCKPIT_HALF, FLOOR), camber=0.165, crown=2.4, fore=1.5, blunt=True, round_=ROUND, side=(-0.3, 1.4), panel=(2.9, -0.02, 1.0), paint=2.72)
half_beam, sheer, deck_at, edge = SHAPE.half_beam, SHAPE.sheer, SHAPE.deck_at, SHAPE.edge

ROOF_AFT, ROOF_FORE = -1.06, 1.18
ROOF_HALF = [(ROOF_AFT, 0.66), (-0.4, 0.68), (0.3, 0.60), (0.8, 0.42), (ROOF_FORE, 0.18)]
ROOF_HEIGHT = [(ROOF_AFT, 0.31), (-0.4, 0.335), (0.2, 0.27), (0.7, 0.13), (ROOF_FORE, 0.004)]


def roof_section(z: float, t: float, grow: float = 0.0) -> tuple[float, float, float]:
    a = math.pi * t
    w, h = curve(ROOF_HALF, z) + grow, curve(ROOF_HEIGHT, z) + grow
    c, s = math.cos(a), math.sin(a)
    return (w * (1 - 0.16 * s**0.45) * math.copysign(abs(c) ** 0.55, c), deck_at(w, max(z, COCKPIT_Z)) - 0.02 + h * s**0.45 + 0.03 * s**3 * min(1, h / 0.2), z)


ROOF_TABLE = {}


def roof_y(x: float, z: float) -> float:
    if not ROOF_AFT <= z <= ROOF_FORE:
        return deck_at(x, z)
    key = round(z, 3)
    if key not in ROOF_TABLE:
        ROOF_TABLE[key] = np.array([roof_section(z, t)[:2] for t in np.linspace(0, 0.5, 50)])[::-1]
    p = ROOF_TABLE[key]
    return float(np.interp(abs(x), p[:, 0], p[:, 1])) if abs(x) < p[-1][0] else deck_at(x, z)


PANES = [(0.085, 0.195, -0.62, 0.20), (0.805, 0.915, -0.62, 0.20)]


def roof(m: Model) -> None:
    zs, ts = np.linspace(ROOF_AFT, ROOF_FORE, 42), np.linspace(0, 1, 41)
    m.add("BASE", "deck", grid(np.array([[roof_section(z, t) for t in ts] for z in zs]), flip=True))
    m.add("BASE", "glass", *[grid(np.array([[roof_section(z, t, 0.003) for t in np.linspace(a, b, 7)] for z in np.linspace(z0, z1, 9)]), flip=True) for a, b, z0, z1 in PANES])
    for a, b, z0, z1 in PANES:
        t, z = np.linspace(a, b, 6), np.linspace(z0, z1, 9)
        m.add("TRIM", "matte", frame([roof_section(z0, q, 0.004) for q in t] + [roof_section(q, b, 0.004) for q in z[1:]] + [roof_section(z1, q, 0.004) for q in t[::-1][1:]] + [roof_section(q, a, 0.004) for q in z[::-1][1:-1]], 0.006))
    # Paratia col tambuccio, portello scorrevole col vetro, schermi ai lati.
    rim = [roof_section(ROOF_AFT + 0.004, t) for t in np.linspace(0, 1, 27)]
    m.add("BASE", "deck", grid(np.array([[(x, max(FLOOR if abs(x) < COCKPIT_HALF else 0, deck_at(x, ROOF_AFT) - 0.03 if abs(x) > COCKPIT_HALF else FLOOR) * (1 - f) + y * f, z) for f in np.linspace(0, 1, 6)] for x, y, z in rim])))
    z = ROOF_AFT - 0.004
    top = roof_y(0, ROOF_AFT)
    m.add("DETAIL", "matte", tinted((0.005, 0.006, 0.007), box((0.52, 0.62, 0.012), (0, top - 0.40, z))), frame([(a, b, z - 0.006) for a, b in ((-0.27, FLOOR + 0.12), (0.27, FLOOR + 0.12), (0.27, top - 0.08), (-0.27, top - 0.08))], 0.012))
    m.add("DETAIL", "glass", grid(np.array([[(x, roof_y(x, q) + 0.014, q) for x in np.linspace(-0.25, 0.25, 7)] for q in np.linspace(-1.05, -0.52, 8)])))
    m.add("DETAIL", "matte", *[tinted(BLACK, tube([(s * 0.27, roof_y(0.27, q) + 0.010, q) for q in np.linspace(-1.05, -0.05, 9)], 0.010, 6)) for s in (1, -1)])
    y = deck_at(0.5, ROOF_AFT) + 0.17
    m.add("DETAIL", "matte", *[tinted(BLACK, box((0.15, 0.125, 0.03), (x, y, z - 0.012), (-0.05, 0, 0), bevel=0.010)) for x in (0.45, -0.45)], tinted(BLACK, box((0.24, 0.14, 0.03), (0, top + 0.075, z + 0.10), (-0.18, 0, 0), bevel=0.012)))
    matrix = trimesh.transformations.euler_matrix(-0.05, 0, 0); matrix[:3, 3] = (0, y, z - 0.012)
    m.node("DISPLAY", matrix)
    quad = lambda x, dy, dz, w, h: grid(np.array([[(x + a, dy + b, dz) for a in (w, -w)] for b in (-h, h)]), flip=True)
    m.add("DISPLAY", "glass", quad(0.45, 0, -0.0158, 0.064, 0.050), quad(-0.45, 0, -0.0158, 0.064, 0.050), quad(0, top + 0.075 - y, 0.094, 0.108, 0.058))


def appendages(m: Model) -> None:
    node = np.eye(4); node[:3, 3] = (0, KEEL_Y, KEEL_Z); m.node("KEEL", node)
    lead = bulb((0, 0, 0), 1.22, 0.108); lead.vertices[:, 0] *= 1.28; lead.apply_translation((0, -KEEL_LEN, 0.16))
    m.add("KEEL", "keel", foil((0, 0.03, 0.05), (0, -KEEL_LEN + 0.03, 0.01), 0.30, 0.245, 0.13, 10), lead)
    m.add("BASE", "keel", tube([(0, KEEL_Y + 0.004, KEEL_Z - 0.30), (0, KEEL_Y - 0.010, KEEL_Z), (0, KEEL_Y + 0.002, KEEL_Z + 0.32)], [0.025, 0.050, 0.025], 10, smooth=1))
    for s, name in ((1, "PORT"), (-1, "STARBOARD")):
        # Deriva: origine alla scassa in coperta, l'asse è inclinato in fuori verso l'alto. Abbassata pesca 1,45 m.
        matrix = trimesh.transformations.euler_matrix(0, 0, -s * BOARD_LEAN); matrix[:3, 3] = (s * BOARD_X, deck_at(BOARD_X, BOARD_Z), BOARD_Z); m.node(f"BOARD_{name}", matrix)
        board = lambda y0, y1, c0, c1: foil((0, y0, 0), (0, y1, 0), c0, c1, 0.10, 8)
        m.add(f"BOARD_{name}", "accent", board(0.26, -1.30, 0.33, 0.33)); m.add(f"BOARD_{name}", "carbon", board(-1.30, -2.20, 0.33, 0.20))
        m.add(f"BOARD_{name}", "rope", tinted(CREAM, tube([(s * -0.02, 0.20, -0.06), (s * -0.05, 0.10, -0.12), (s * -0.03, 0.02, -0.2)], 0.005, 5, smooth=1)))
        y = deck_at(BOARD_X, BOARD_Z); ring = lambda k, h: [(s * (BOARD_X + (0.055 * k) * math.cos(a)), deck_at(BOARD_X + 0.055 * k * math.cos(a), BOARD_Z) + h, BOARD_Z - 0.065 + 0.21 * k * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)]
        m.add("DETAIL", "matte", tinted(BLACK, grid(np.array([ring(1.35, 0.002), ring(1.30, 0.018), ring(0.95, 0.018), ring(0.85, -0.05)]), flip=s < 0)))
        # Timone appeso allo specchio: femminelle, cassa, pala fluorescente come chiede la sicurezza.
        matrix = trimesh.transformations.euler_matrix(0, 0, s * math.radians(13)); matrix[:3, 3] = (s * 0.98, 0.66, STERN - 0.085); m.node(f"RUDDER_{name}", matrix)
        m.add(f"RUDDER_{name}", "matte", tinted(FLUO, foil((0, -0.36, 0.005), (0, -1.42, -0.03), 0.235, 0.145, 0.12, 9)))
        m.add(f"RUDDER_{name}", "carbon", box((0.055, 0.50, 0.17), (0, -0.20, 0.005), bevel=0.018), tube([(0, 0.02, 0.02), (0, 0.055, 0.08), (s * -0.03, 0.07, 0.30)], [0.017, 0.015, 0.011], 9, smooth=1))
        m.add("DETAIL", "anod", *[box((0.08, 0.026, 0.09), (s * (0.98 + (0.66 - q) * 0.23), q, STERN - 0.035), bevel=0.007) for q in (0.58, 0.34)])
    # Barra: due tubi di carbonio che si chiudono a V, snodo e stick telescopico. Ruota attorno al centro dello specchio.
    matrix = np.eye(4); matrix[:3, 3] = (0, 0.72, STERN - 0.06); m.node("TILLER", matrix)
    m.add("TILLER", "carbon", *[tube([(s * 0.20, 0.0, 0.0), (s * 0.13, 0.03, 0.35), (s * 0.030, 0.085, 0.86), (0, 0.095, 0.96)], [0.018, 0.018, 0.016, 0.018], 9, smooth=1) for s in (1, -1)])
    m.add("TILLER", "matte", tinted(BLACK, lathe([(0, 0), (0.026, 0), (0.026, 0.03), (0.012, 0.045), (0.012, 0.06), (0, 0.06)], 0, 0.10, 0.94, 12)))
    m.add("DETAIL", "carbon", tube([(-0.94, 0.755, STERN - 0.05), (0.94, 0.755, STERN - 0.05)], 0.012, 8))


def rig(m: Model) -> None:
    foot = roof_y(0, MAST_Z)
    m.add("BASE", "carbon", spar(foot - 0.04, MAST_TOP, 0.052, 0.074, MAST_Z, 0.66))
    m.add("BASE", "matte", tinted(GREY, box((0.014, MAST_TOP - 1.9, 0.009), (0, (MAST_TOP + 1.75) / 2, MAST_Z - 0.077))))
    tips = []
    for y, w in ((4.75, 0.74), (8.05, 0.56)):
        for s in (1, -1):
            tip, root = np.array((s * w, y + 0.03, MAST_Z - 0.36 * w)), np.array((s * 0.035, y, MAST_Z - 0.01))
            ring = [[root + (tip - root) * f + np.array((0, 0.0095 * math.sin(a) * (1 - 0.35 * f), (0.036 - 0.016 * f) * math.cos(a))) for a in np.linspace(0, 2 * math.pi, 13)] for f in np.linspace(0, 1, 5)]
            m.add("BASE", "carbon", grid(np.array(ring), flip=s < 0)); tips.append((s, tuple(tip)))
            m.add("TRIM", "matte", tinted(DARK, turned(tip - (0, 0.028, 0), tip + (0, 0.036, 0), [(0, 0.005), (0.004, 0.012), (0.03, 0.016), (0.058, 0.012), (0.064, 0.005)], 9)))
    hound = 9.72
    for s in (1, -1):
        cz = 0.06; cx = half_beam(cz) - 0.03; cy = deck_at(cx, cz)
        mine = [t for side, t in tips if side == s]; route = [(s * cx, cy, cz), *mine, (s * 0.03, hound, MAST_Z)]
        m.add("BASE", "wire", *[rod(a, b, 0.0050, 6) for a, b in zip(route[:-1], route[1:])], *[rod(route[i], (s * 0.035, y, MAST_Z), 0.0042, 6) for i, y in enumerate((4.68, 7.98))])
        shroud_base(m, s * cx, cy, cz, route[1], 0.62)
        rx, rz = 1.16, -3.02; foot_r = np.array((s * rx, deck_at(rx, rz) + 0.07, rz)); top = np.array((0, hound + 0.05, MAST_Z - 0.06))
        node = np.eye(4); node[:3, 3] = top; m.node("RUNNER_PORT" if s > 0 else "RUNNER_STARBOARD", node)
        m.add("RUNNER_PORT" if s > 0 else "RUNNER_STARBOARD", "wire", rod((0, 0, 0), foot_r - top, 0.0040, 6))
        m.add("DETAIL", "matte", block(s * rx, deck_at(rx, rz) + 0.045, rz, 0.030)); m.add("DETAIL", "metal", padeye(s * rx, deck_at(rx, rz), rz, 0.024))
        m.add("TRIM", "carbon", box((0.05, 0.19, 0.105), (s * 0.050, 4.70, MAST_Z), bevel=0.012), box((0.045, 0.17, 0.095), (s * 0.044, 8.00, MAST_Z), bevel=0.012))
    zs = 2.98
    m.add("BASE", "wire", rod((0, deck_at(0, zs), zs), (0, hound, MAST_Z + 0.075), 0.0056, 6)); m.add("DETAIL", "metal", padeye(0, deck_at(0, zs), zs, 0.030), turnbuckle((0, deck_at(0, zs) + 0.03, zs), (0, hound, MAST_Z + 0.075), 0.6)[0])
    # Bompresso lungo, incernierato a prua: briglia al tagliamare, venti ai fianchi.
    end = np.array((0, 1.23, 5.62)); base = np.array((0, deck_at(0, 2.86) + 0.055, 2.80)); at = lambda z: base + (end - base) * (z - base[2]) / (end[2] - base[2])
    m.add("BASE", "carbon", tube([base, at(3.6), end], [0.042, 0.040, 0.030], 14))
    m.add("DETAIL", "anod", box((0.11, 0.07, 0.13), (0, base[1] - 0.035, 2.90), bevel=0.012), rod((-0.065, base[1], 2.90), (0.065, base[1], 2.90), 0.010, 8))
    m.add("DETAIL", "wire", rod(end - (0, 0.03, 0.04), (0, 0.66, BOW - 0.004), 0.0048, 6), *[rod(end - (0, 0, 0.04), side_plate(m, SHAPE, s, 0.70, 2.05, tuple(end), 0.5), 0.0042, 6) for s in (1, -1)])
    m.add("DETAIL", "metal", padeye(0, end[1] + 0.03, end[2] - 0.05, 0.026), box((0.03, 0.05, 0.03), (0, 0.66, BOW), bevel=0.006)); m.add("DETAIL", "matte", block(0, end[1] + 0.075, end[2] - 0.05, 0.030))
    for z in (3.25, 4.4, 5.35):
        p, r = at(z), float(np.interp(z, [2.8, 3.6, 5.62], [0.042, 0.040, 0.030])); m.add("DETAIL", "matte", tinted(FLUO if z > 5 else GREY, turned(p - (0, 0, 0.03), p + (0, 0, 0.03), [(0, r), (0.003, r + 0.002), (0.057, r + 0.002), (0.06, r)], 14)))
    # Boma.
    pivot = np.eye(4); pivot[:3, 3] = (0, 1.86, MAST_Z - 0.10); m.node("BOOM", pivot); m.node("BOOM_TRIM", pivot)
    size = lambda z: 0.068 * (1 - 0.28 * abs(z + 1.6) / 1.9)
    sections = [[(0.043 * math.cos(a), size(z) * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 21)] for z in np.linspace(0, -3.46, 14)]
    m.add("BOOM", "carbon", grid(np.array(sections)), grid(np.array([[(p[0] * f, p[1] * f, p[2]) for p in sections[-1]] for f in (1, 0.5, 0.01)])))
    m.add("BOOM", "rope", tinted(BLUE, tube([(0, -0.62, 0.02), (0.012, -0.05, -0.92)], 0.0045, 6)), tinted(BLUE, tube([(0, -0.62, 0.02), (-0.012, -0.05, -0.92)], 0.0045, 6)))
    m.add("BOOM", "anod", rod((0, 0, 0.03), (0, 0, -0.03), 0.030, 12), box((0.055, 0.018, 0.04), (0, -0.056, -3.28), bevel=0.006)); m.add("BOOM", "matte", block(0, -0.085, -3.28, 0.030), block(0.012, -0.075, -0.93, 0.022), block(0, -0.60, 0.02, 0.022), tinted(BLACK, box((0.085, 0.045, 0.06), (0, 0, -3.48), bevel=0.012)))
    m.add("BOOM", "rope", *[tinted(c, tube([(x, 0.02, -3.42), (x * 1.08, -0.02, -2.2), (x, -0.035, -0.08)], 0.0045, 6, smooth=1)) for x, c in ((0.047, RED), (-0.047, GREEN))])
    m.add("BOOM_TRIM", "matte", strop(-3.28, 0.043, size(-3.28), CREAM, 5), strop(-0.93, 0.043, size(-0.93), CREAM, 4), strop(-3.02, 0.043, size(-3.02), YELLOW, 3)); m.add("BOOM_TRIM", "metal", *[rod((-0.030, 0.01, -3.505 + d), (0.030, 0.01, -3.505 + d), 0.015, 10) for d in (0.0, 0.034)])
    # Testa d'albero, trozza, drizze.
    t, z = MAST_TOP, MAST_Z
    m.add("DETAIL", "matte", tinted(BLACK, tube([(0, t, z), (0, t + 0.10, z + 0.12), (0, t + 0.24, z + 0.34)], 0.006, 6, smooth=1)), tinted(BLACK, *[lathe([(0, -0.014), (0.016, -0.004), (0.016, 0.004), (0, 0.014)], 0.045 * math.cos(a), t + 0.25, z + 0.33 + 0.045 * math.sin(a), 8) for a in (0, 2.09, 4.19)]), tinted(WHITE, lathe([(0, 0), (0.026, 0), (0.026, 0.05), (0, 0.056)], 0, t + 0.003, z - 0.035, 12)))
    m.add("DETAIL", "accent", grid(np.array([[(0, t + 0.07, z + 0.10), (0, t + 0.07, z - 0.05)], [(0, t + 0.082, z + 0.09), (0, t + 0.105, z - 0.07)]])))
    m.add("TRIM", "metal", box((0.05, 0.13, 0.008), (0, 1.86, z - 0.078), bevel=0.003), rod((0, 1.815, z - 0.10), (0, 1.905, z - 0.10), 0.007, 8), box((0.045, 0.07, 0.008), (0, 1.25, z - 0.078), bevel=0.003))
    for x, dz, c in ((0.030, 0.080, CREAM), (-0.030, 0.080, BLUE), (0.056, 0.02, RED), (-0.056, 0.02, GREEN)):
        m.add("DETAIL", "rope", tinted(c, tube([(x * 1.4, foot + 0.09, z + dz), (x, foot + 0.7, z + dz), (x * 0.8, 9.6, z + dz * 0.8)], 0.0042, 5)))
    m.add("TRIM", "matte", tinted(DARK, lathe([(0.105, 0.0), (0.10, 0.03), (0.085, 0.05), (0.078, 0.10)], 0, foot - 0.02, MAST_Z, 20)))


def deck_layout(m: Model) -> None:
    f = FLOOR
    m.add("BASE", "deck", grid(np.array([[(x, f, z) for x in np.linspace(-COCKPIT_HALF, COCKPIT_HALF, 17)] for z in np.linspace(STERN, COCKPIT_Z, 26)])))
    m.add("DETAIL", "nonskid", panel((-3.18, -1.12, lambda z: -0.37, lambda z: 0.37), lambda x, z: f, n=16))
    # Batteria di stopper sul cielo della tuga, verricello nero in mezzo, cime dall'albero e code che cadono in pozzetto.
    colors = (RED, CREAM, BLUE, GREEN, YELLOW, GREY)
    for s in (1, -1):
        for i, c in enumerate(colors):
            if i > 3 and s < 0:
                continue
            x, z = 0.315 + i * 0.045, -0.42
            clutch(m, s * x, roof_y(x, z) - 0.004, z, c)
            m.add("DETAIL", "rope", tinted(c, tube([(s * x, roof_y(x, -0.33) + 0.022, -0.34), (s * (x * 0.8), roof_y(x * 0.8, 0.02) + 0.014, 0.02), (s * (0.07 + i * 0.012), roof_y(0.07, 0.30) + 0.035, 0.33)], 0.0046, 6, smooth=1)),
                  tinted(c, tube([(s * x, roof_y(x, z) + 0.026, z - 0.07), (s * (x + 0.01), roof_y(x, -0.85) + 0.010, -0.85), (s * (x + 0.02), roof_y(x + 0.02, -1.05) + 0.012, -1.075), (s * (x + 0.03), deck_at(x + 0.03, -1.2) + 0.02, -1.20)], 0.0046, 6, smooth=1)))
        winch(m, s * 0.155, roof_y(0.155, -0.72) + 0.004, -0.72, 0.052, RED if s > 0 else CREAM)
        for x, z, r, c in ((0.86, -1.52, 0.058, CREAM),):
            winch(m, s * x, deck_at(x, z) + 0.004, z, r, c, (s * 0.52, deck_at(0.52, -1.70) + 0.02, -1.72))
        m.add("DETAIL", "rope", pile(s * 0.60, deck_at(0.60, -1.36) + 0.004, -1.36, 0.13, RED if s > 0 else GREEN, 4 + s, 8, 0.0046), pile(s * 0.58, deck_at(0.58, -1.78) + 0.004, -1.80, 0.12, CREAM, 8 + s, 7, 0.0046), pile(s * 0.20, f + 0.004, -1.42 - 0.2 * s, 0.13, BLUE if s > 0 else YELLOW, 12 + s, 8, 0.0046))
        # Rotaia del fiocco, scotta, bozzello di rinvio, paranco della chiglia.
        rail_track(m, s * 0.93, -0.55, 0.28, lambda x, z: deck_at(abs(x), z) + 0.003, -0.12, 0.028)
        lift = lambda x, z: deck_at(x, z) + 0.020
        m.add("DETAIL", "rope", tinted(CREAM, tube([(s * 0.93, lift(0.93, -0.12) + 0.05, -0.15), (s * 0.95, lift(0.95, -0.85), -0.85), (s * 0.90, lift(0.9, -1.45) + 0.03, -1.47)], 0.0050, 6, smooth=1)),
              tinted((0.55, 0.10, 0.06), *[tube([(s * (0.70 + d), lift(0.70 + d, -0.95), -0.95), (s * (0.78 + d), lift(0.78 + d, -2.55), -2.55)], 0.0045, 6) for d in (0.0, 0.028)]))
        m.add("DETAIL", "matte", block(s * 0.715, deck_at(0.715, -0.93) + 0.035, -0.92, 0.026), block(s * 0.795, deck_at(0.795, -2.6) + 0.035, -2.60, 0.026), block(s * 1.16, deck_at(1.16, -2.55) + 0.040, -2.55, 0.030))
        # Antisdrucciolo e puntapiedi sulle panche, nastro di sicurezza.
        outer = lambda z: half_beam(z) - 0.085
        for z0, z1, inner in ((-3.12, -2.10, lambda z: 0.50), (-2.05, -1.14, lambda z: 0.50), (-0.98, 0.02, lambda z: curve(ROOF_HALF, z) + 0.08), (0.10, 1.06, lambda z: curve(ROOF_HALF, z) + 0.08), (1.32, 1.98, lambda z: 0.05), (2.05, 2.66, lambda z: 0.05)):
            left, right = (inner, outer) if s > 0 else (lambda z, o=outer: -o(z), lambda z, i=inner: -i(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, 0.004, 14, 0.05))
        m.add("DETAIL", "matte", tinted((0.10, 0.105, 0.11), box((0.030, 0.045, 0.80), (s * 0.565, deck_at(0.565, -2.45) + 0.020, -2.45), (0, 0, s * 0.03), bevel=0.010)))
        web = np.array([[(s * (max(0.30, half_beam(z) - 0.42) + w), deck_at(max(0.30, half_beam(z) - 0.42), z) + 0.008, z) for w in (-0.011, 0.011)] for z in np.linspace(-2.6, 2.6, 30)])
        m.add("DETAIL", "matte", tinted(YELLOW, grid(web, flip=s < 0)))
        # Balcone di poppa col pannello solare, pulpito di prua a due archi.
        px, py = edge(-3.12, 0.05)
        m.add("DETAIL", "metal", tube([(s * px, py, -2.42), (s * px, py + 0.44, -2.43), (s * px, py + 0.50, -2.50), (s * px, py + 0.50, -3.06), (s * (px - 0.07), py + 0.50, -3.13), (s * (px - 0.42), py + 0.50, -3.13), (s * (px - 0.48), py + 0.44, -3.13), (s * (px - 0.48), py + 0.01, -3.13)], 0.0110, 8, smooth=2),
              tube([(s * px, py, -3.06), (s * px, py + 0.49, -3.06)], 0.0095, 7), tube([(s * px, py + 0.25, -2.43), (s * px, py + 0.25, -3.08), (s * (px - 0.06), py + 0.25, -3.13), (s * (px - 0.48), py + 0.25, -3.13)], 0.0080, 7, smooth=2))
        solar_panel(m, (s * (px - 0.05), py + 0.60, -2.76), (0.36, 0.60), (4, 6), (0, 0, s * 0.22)); m.add("DETAIL", "metal", *[rod((s * px, py + 0.50, z), (s * (px - 0.03), py + 0.59, z), 0.008, 7) for z in (-2.95, -2.57)])
        bx, by = edge(2.52, 0.05)
        arch = [(s * bx, by, 2.52), (s * bx, by + 0.42, 2.52), (s * (bx - 0.02), by + 0.48, 2.57), (s * 0.28, by + 0.50, 3.05), (s * 0.20, by + 0.47, 3.09), (s * 0.17, deck_at(0.17, 3.02), 3.02)]
        m.add("DETAIL", "metal", tube(arch, 0.0110, 8, smooth=2)); lamp = bend(arch)[11]
        nav_light(m, s, abs(lamp[0]) + 0.02, lamp[1] + 0.055, lamp[2])
        for z in (2.42, -2.88):
            cleat(m, s * edge(z, 0.16)[0], edge(z, 0.16)[1], z)
    guardrail(m, SHAPE, [-1.55, -0.55, 0.62, 1.62], (-2.43, 2.52), height=0.48, inset=0.05, radius=0.0105)
    # Trasto curvo sullo specchio, scotta, oblò di prua, fascia fluorescente sulla tuga.
    track = [(x, 0.80 + 0.055 * (1 - (x / 1.02) ** 2), -3.14 - 0.03 * (1 - (x / 1.02) ** 2)) for x in np.linspace(-1.02, 1.02, 21)]
    m.add("DETAIL", "matte", tinted(BLACK, tube(track, 0.017, 8))); m.add("DETAIL", "deck", tube([(x, y - 0.035, z) for x, y, z in track], 0.026, 8)); m.add("DETAIL", "anod", box((0.10, 0.038, 0.075), (0, 0.878, -3.17), bevel=0.010)); m.add("DETAIL", "matte", block(0, 0.930, -3.17, 0.032))
    hatch(m, 2.02, 0.46, 0.40, deck_at)
    m.add("DETAIL", "matte", tinted(FLUO, grid(np.array([[(x, roof_y(x, z) + 0.004, z) for x in np.linspace(-0.30, 0.30, 9)] for z in np.linspace(0.02, 0.20, 5)]))))
    # Sacco del gennaker lungo la prua, salvagente, asta, antenna, zattera nel vano di poppa.
    m.add("DETAIL", "matte", bag([(x, deck_at(abs(x), z) + 0.085, z) for x, z in ((-0.42, 2.45), (-0.62, 1.95), (-0.86, 1.25), (-0.99, 0.55))], 0.105, STEEL, 4, 5))
    px, py = edge(-3.12, 0.05)
    horseshoe(m, -(px - 0.26), py + 0.27, -3.17, math.pi / 2)
    m.add("DETAIL", "matte", tinted(YELLOW, tube([(px + 0.03, py + 0.02, -2.86), (px + 0.03, py + 0.8, -2.93), (px + 0.03, py + 1.72, -3.01)], [0.022, 0.012, 0.007], 9)), tinted(BLACK, tube([(px + 0.03, py + 0.02, -2.86), (px + 0.03, py + 0.27, -2.883)], 0.032, 10)), tinted(WHITE, tube([(-(px - 0.40), py + 0.5, -3.13), (-(px - 0.40), py + 1.35, -3.15)], [0.009, 0.004], 7)))
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.032, 0), (0.034, 0.014), (0.022, 0.036), (0, 0.040)], px - 0.42, py + 0.51, -3.12, 16)))
    m.add("DETAIL", "matte", tinted((0.62, 0.63, 0.62), box((0.66, 0.20, 0.36), (0, f + 0.12, -2.98), bevel=0.05)), *[tinted(BLACK, box((0.03, 0.212, 0.375), (x, f + 0.12, -2.98), bevel=0.045)) for x in (-0.18, 0.18)])
    deck_padeyes(m, [(s * x, z) for s in (1, -1) for x, z in ((1.22, 1.1), (1.25, -1.0), (0.62, 2.35), (0.46, -2.15))], deck_at)
    z = STERN
    p = np.vstack(SHAPE.section(z)); half = [(x, y, z + 0.002) for x, y in np.vstack([p[:-7:2], p[-7:]])] + [(x, deck_at(x, z), z + 0.002) for x in np.linspace(p[-1][0], COCKPIT_HALF, 8)] + [(COCKPIT_HALF, f, z + 0.002), (0.0, f, z + 0.002)]
    m.add("DETAIL", "deck", *[tube([(s * x, y, q) for x, y, q in half], 0.008, 6) for s in (1, -1)])


def build() -> Model:
    m = Model()
    m.add("BASE", "hull", *SHAPE.hull(), SHAPE.transom(), SHAPE.emblem(1.36, 1.74, 0.62))
    m.coarse_hull = [*SHAPE.hull(coarse=True), SHAPE.transom(), SHAPE.emblem(1.36, 1.74, 0.62, n=5)]
    m.add("BASE", "deck", *SHAPE.deck()); m.add("BASE", "accent", SHAPE.bow_deck)
    roof(m); appendages(m); rig(m); deck_layout(m)
    m.node("HELM"); m.node("HELM_FAR")
    for faces, target in ((900, "HELM_FAR"), (10500, "HELM")):
        for mesh, suit in sailor("stick", faces, hat="cappuccio"):
            m.add(target, "suit" if suit else "matte", mesh)
    return m


def check(bounds: dict, triangles: int) -> dict[str, float]:
    low, high = np.min([b[0] for k, b in bounds.items() if k[0] != "HELM"], 0), np.max([b[1] for b in bounds.values()], 0)
    hull_low, hull_high = bounds[("BASE", "hull")]; size = hull_high - hull_low
    boom = bounds[("BOOM", "matte")][0][2]
    report = {"lunghezza": size[2], "baglio": size[0], "pescaggio": -low[1], "altezza": MAST_TOP}
    for key, limit in {"lunghezza": LOA, "baglio": BEAM_MAX, "pescaggio": DRAFT_MAX, "altezza": AIR_MAX}.items():
        if report[key] > limit + 1e-2:
            raise SystemExit(f"{key}: {report[key]:.3f} m supera il limite di {limit} m")
    if np.mean([sheer(z) for z in np.linspace(STERN, BOW, 9)]) < FREEBOARD or SHAPE.camber < CAMBER * BEAM_MAX:
        raise SystemExit("Bordo libero o bolzone sotto il minimo di classe")
    if boom < STERN:
        raise SystemExit(f"Il boma esce di poppa: {boom:.2f}")
    volume = SHAPE.immersed()
    if not 0.85 <= volume <= 1.12:
        raise SystemExit(f"Carena: {volume:.2f} m³, non adatta a un Mini da una tonnellata in assetto")
    if bounds[("DETAIL", "port")][0][0] <= 0:
        raise SystemExit("La luce rossa deve stare a sinistra (+X)")
    return {**report, "carena_m3": volume, "triangoli": triangles}


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else OUT
    model = build()
    model.export(target, check)
    for key, value in model.report.items():
        print(f"{key:14s} {value:.2f}" if key != "triangoli" else f"{key:14s} {value}")
    print(f"Scritto {target} ({target.stat().st_size / 1024:.0f} kB)")
