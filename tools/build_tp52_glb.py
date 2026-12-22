#!/usr/bin/env python3
"""Genera src/assets/tp52.glb: un TP52 con linee originali, entro i limiti della TP52 Rule 2026.

Stesse convenzioni del Class40: metri, Y in alto, prua verso +Z, sinistra verso +X, galleggiamento a Y = 0.
Le vele sono calcolate nel gioco. Uso:  python tools/build_tp52_glb.py [file.glb]
"""
from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np
import trimesh

sys.path.insert(0, str(Path(__file__).resolve().parent))
from boatkit import *  # noqa: E402,F403
from crew import sailor  # noqa: E402

OUT = Path(__file__).resolve().parents[1] / "src" / "assets" / "tp52.glb"

# Regola di classe 2026: D.2, D.3, D.8, D.10, D.11, D.16, D.18, D.24, D.25.
LOA, BEAM_MAX, DRAFT_MAX = 15.85, 4.42, 3.50
I_MAX, J_MAX, SPRIT_MAX, HOIST_MAX = 19.72, 6.20, 9.00, 20.40
FREEBOARD = {"prua": 1.45, "albero": 1.26, "poppa": 1.14}
BOW, STERN = LOA / 2, -LOA / 2
MAST_Z, MAST_TOP, STAY_Z, TACK_Y = 1.10, 23.90, 7.15, 3.36
COCKPIT_Z, COCKPIT_HALF, FLOOR = -0.75, 1.40, 0.70

HALF_BEAM = [(STERN, 1.74), (-6.0, 1.98), (-3.5, 2.165), (-1.2, 2.208), (1.0, 2.12), (3.0, 1.85), (5.0, 1.32), (6.5, 0.75), (7.5, 0.26), (BOW, 0.04)]
SHEER = [(STERN, 1.145), (-3.0, 1.18), (1.1, 1.275), (5.0, 1.39), (BOW, 1.47)]
BOTTOM = [(STERN, 0.10), (-6.2, -0.05), (-3.2, -0.27), (0.0, -0.40), (2.6, -0.37), (5.0, -0.23), (6.8, -0.12), (BOW, -0.04)]
FULLNESS = [(STERN, 2.9), (-3.0, 2.35), (1.5, 2.0), (5.0, 1.8), (BOW, 1.8)]
SHAPE = Lines(LOA, HALF_BEAM, SHEER, BOTTOM, FULLNESS, [(STERN, 0.75), (-3.0, 0.45), (0.5, 0.0), (BOW, 0.0)], [(STERN, 0.36), (0.0, 0.42), (BOW, 0.5)],
              (COCKPIT_Z, COCKPIT_HALF, FLOOR), camber=0.085)
half_beam, deck_at, edge = SHAPE.half_beam, SHAPE.deck_at, SHAPE.edge

ROOF_HALF = [(-0.80, 1.00), (0.6, 0.92), (2.0, 0.62), (3.0, 0.24)]
ROOF_HEIGHT = [(-0.80, 0.24), (0.6, 0.20), (2.0, 0.10), (3.0, 0.005)]


def roof_y(x: float, z: float) -> float:
    """Quota della tuga bassa a distanza x dall'asse."""
    w, h = curve(ROOF_HALF, z), curve(ROOF_HEIGHT, z)
    return deck_at(x, max(z, COCKPIT_Z)) + h * max(0.0, 1 - (min(1.0, abs(x) / w)) ** 6) ** 0.5


def build() -> Model:
    m = Model()
    m.add("BASE", "hull", *SHAPE.hull())
    m.coarse_hull = SHAPE.hull(coarse=True)
    m.add("BASE", "deck", *SHAPE.deck())
    m.add("BASE", "accent", SHAPE.transom())
    m.add("BASE", "deck", grid(np.array([[(x, FLOOR, z) for x in np.linspace(-COCKPIT_HALF, COCKPIT_HALF, 25)] for z in np.linspace(STERN, COCKPIT_Z, 40)])))
    # Tuga bassa: solo un cuneo attorno all'albero.
    zs = np.linspace(-0.80, 3.0, 34)
    m.add("BASE", "deck", grid(np.array([[(t * curve(ROOF_HALF, z), roof_y(t * curve(ROOF_HALF, z), z), z) for t in np.sin(np.linspace(-math.pi / 2, math.pi / 2, 33))] for z in zs])))
    m.add("BASE", "matte", tinted(GREY, grid(np.array([[(x, deck_at(x, COCKPIT_Z) - 0.02 + (roof_y(x, -0.80) - deck_at(x, COCKPIT_Z) + 0.02) * f, -0.80) for f in np.linspace(0, 1, 4)] for x in np.linspace(-1.0, 1.0, 21)]), flip=True)))

    # Pinna profonda, bulbo schiacciato, timone singolo.
    lead = bulb((0, 0, 0), 3.35, 0.205)
    lead.vertices[:, 0] *= 1.42
    lead.apply_translation((0, -3.285, 0.42))
    m.add("BASE", "keel", foil((0, -0.45, 0.62), (0, -3.28, 0.36), 1.00, 0.72, 0.125), lead)
    matrix = np.eye(4); matrix[:3, 3] = (0, 0.0, -6.72)
    m.node("RUDDER", matrix)
    m.add("RUDDER", "keel", foil((0, 0.0, 0), (0, -2.72, 0.06), 0.56, 0.30, 0.13, 10))

    rig(m); cockpit(m); deck_gear(m)
    for name, pose in (("HELM", "wheel"), ("CREW", "grind"), ("RAIL", "rail")):
        m.node(name)
        m.node(f"{name}_FAR")
        for mesh, suit in sailor(pose, 700 if name == "HELM" else 420):
            m.add(f"{name}_FAR", "suit" if suit else "matte", mesh)
        for mesh, suit in sailor(pose, {"HELM": 8000, "CREW": 4200, "RAIL": 2600}[name]):
            m.add(name, "suit" if suit else "matte", mesh)
    return m


def rig(m: Model) -> None:
    m.add("BASE", "carbon", spar(1.05, MAST_TOP, 0.072, 0.158, MAST_Z, 0.60))
    m.add("BASE", "matte", tinted(GREY, box((0.020, 20.2, 0.012), (0, TACK_Y + 10.2, MAST_Z - 0.162))))
    tips = []
    for y, w in ((8.7, 1.56), (13.7, 1.34), (18.3, 1.02)):
        for s in (1, -1):
            tip, root = np.array((s * w, y + 0.06, MAST_Z - 0.40 * w)), np.array((s * 0.05, y, MAST_Z - 0.02))
            ring = [[root + (tip - root) * f + np.array((0, 0.017 * math.sin(a) * (1 - 0.35 * f), (0.082 - 0.040 * f) * math.cos(a))) for a in np.linspace(0, 2 * math.pi, 13)] for f in np.linspace(0, 1, 5)]
            m.add("BASE", "carbon", grid(np.array(ring), flip=s > 0))
            tips.append((s, tuple(tip)))
            m.add("DETAIL", "metal", rod(tip - (0, 0.03, 0), tip + (0, 0.05, 0), 0.015, 8))
    hound = (0, 20.95, MAST_Z)
    for s in (1, -1):
        cx, cz = 1.76, 0.55
        cy = deck_at(cx, cz)
        mine = [t for side, t in tips if side == s]
        route = [(s * cx, cy, cz)] + mine + [(s * 0.04, 21.0, MAST_Z)]
        m.add("BASE", "wire", *[rod(a, b, 0.0085, 6) for a, b in zip(route[:-1], route[1:])],
              *[rod(route[i], (s * 0.05, y, MAST_Z), 0.0070, 6) for i, y in enumerate((8.6, 13.6, 18.2))], rod(mine[-1], (s * 0.03, MAST_TOP - 0.15, MAST_Z), 0.0060, 6))
        m.add("DETAIL", "metal", box((0.014, 0.10, 0.16), (s * cx, cy + 0.04, cz), bevel=0.006), rod((s * cx, cy + 0.06, cz), (s * (cx - 0.012), cy + 0.36, cz - 0.03), 0.016))
        # Volanti: nodo col perno in testa, così quella sottovento può andare in bando.
        rx, rz = 1.50, -7.45
        foot = np.array((s * rx, deck_at(rx, rz) + 0.10, rz))
        node = np.eye(4); node[:3, 3] = hound
        name = "RUNNER_PORT" if s > 0 else "RUNNER_STARBOARD"
        m.node(name, node)
        m.add(name, "wire", rod((0, 0, -0.05), foot - np.array(hound), 0.0070, 6))
        m.add("DETAIL", "matte", tinted(BLACK, block(s * rx, deck_at(rx, rz) + 0.06, rz, 0.055)))
        m.add("DETAIL", "metal", padeye(s * rx, deck_at(rx, rz), rz, 0.045))
    m.add("BASE", "wire", rod((0, deck_at(0, STAY_Z), STAY_Z), (0, 20.95, MAST_Z + 0.14), 0.0095, 6))
    # Bompresso fisso.
    end = MAST_Z + SPRIT_MAX - 0.02
    m.add("BASE", "carbon", tube([(0, 1.44, 6.9), (0, 1.50, BOW), (0, 1.60, end)], [0.085, 0.082, 0.052], 14))
    m.add("DETAIL", "wire", rod((0, 1.55, end - 0.05), (0, 0.42, BOW - 0.005), 0.009, 6))
    m.add("DETAIL", "metal", padeye(0, 1.64, end - 0.08, 0.05), box((0.05, 0.08, 0.05), (0, 0.42, BOW), bevel=0.01))
    # Boma.
    pivot = np.eye(4); pivot[:3, 3] = (0, TACK_Y, MAST_Z - 0.19)
    m.node("BOOM", pivot)
    sections = []
    for z in np.linspace(0, -7.10, 16):
        h = 0.165 * (1 - 0.35 * abs(z + 3.0) / 4.1)
        sections.append([(0.085 * math.cos(a), h * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 23)])
    m.add("BOOM", "carbon", grid(np.array(sections)), grid(np.array([[(p[0] * f, p[1] * f, p[2]) for p in sections[-1]] for f in (1, 0.5, 0.01)])), tube([(0, -1.72, 0.02), (0, -0.14, -2.0)], [0.036, 0.030], 10))
    m.add("BOOM", "metal", rod((0, 0, 0.05), (0, 0, -0.05), 0.06, 12), box((0.11, 0.03, 0.07), (0, -0.11, -6.92), bevel=0.01))
    m.add("BOOM", "matte", tinted(BLACK, block(0, -0.17, -6.92, 0.055), box((0.18, 0.07, 0.11), (0, 0.0, -7.12), bevel=0.02)), *[tinted(c, tube([(x, 0.05, -7.02), (x, -0.04, -4.0), (x, -0.05, -0.15)], 0.0065, 6, smooth=1)) for x, c in ((0.088, RED), (-0.088, BLUE))])
    # Testa d'albero.
    t, z = MAST_TOP, MAST_Z
    m.add("DETAIL", "matte", tinted(BLACK, tube([(0, t, z), (0, t + 0.25, z + 0.35), (0, t + 0.55, z + 0.75)], 0.009, 6, smooth=1)),
          tinted(BLACK, *[lathe([(0, -0.02), (0.022, -0.006), (0.022, 0.006), (0, 0.02)], 0.06 * math.cos(a), t + 0.56, z + 0.72 + 0.06 * math.sin(a), 8) for a in (0, 2.09, 4.19)]))
    m.add("DETAIL", "accent", grid(np.array([[(0, t + 0.12, z + 0.30), (0, t + 0.12, z + 0.02)], [(0, t + 0.14, z + 0.28), (0, t + 0.17, z - 0.02)]])))
    for x, dz, c in ((0.05, 0.17, CREAM), (-0.05, 0.17, RED), (0.076, 0.05, BLUE)):
        m.add("DETAIL", "matte", tinted(c, tube([(x * 1.4, 1.6, z + dz), (x, 2.6, z + dz), (x * 0.7, 21.0, z + dz * 0.75)], 0.0058, 5)))
    # Schermi in colonna sull'albero, rivolti a poppa: la faccia accesa è nel nodo DISPLAY.
    m.add("DETAIL", "matte", tinted(BLACK, box((0.34, 0.80, 0.045), (0, 2.56, z - 0.205), bevel=0.015)))
    face = np.eye(4); face[:3, 3] = (0, 2.56, z - 0.228)
    m.node("DISPLAY", face)
    m.add("DISPLAY", "glass", *[grid(np.array([[(w, h + y, -0.003) for w in (0.145, -0.145)] for h in (-0.105, 0.105)]), flip=True) for y in (0.25, 0.0, -0.25)])


def cockpit(m: Model) -> None:
    """Pozzetto aperto a poppa: due ruote, due colonnette, verricelli e trasto."""
    f = FLOOR
    for x0, x1 in ((-1.32, -0.46), (-0.40, 0.40), (0.46, 1.32)):
        for z0, z1 in ((-7.70, -6.72), (-6.30, -4.60), (-4.52, -2.75), (-2.67, -0.90)):
            m.add("DETAIL", "nonskid", panel((z0, z1, lambda z, a=x0: a, lambda z, b=x1: b), lambda x, z: f))
    for s, name in ((1, "WHEEL_PORT"), (-1, "WHEEL_STARBOARD")):
        x, y, z, r = s * 0.98, f + 0.82, -5.55, 0.60
        node = np.eye(4); node[:3, 3] = (x, y, z)
        m.node(name, node)
        ring = [(r * math.cos(a), r * math.sin(a), 0) for a in np.linspace(0, 2 * math.pi, 41)[:-1]]
        m.add(name, "carbon", tube(ring, 0.016, 8, closed=True), *[rod((0, 0, 0), (r * math.cos(a), r * math.sin(a), 0), 0.010, 6) for a in np.linspace(0, 2 * math.pi, 6)[:-1]], lathe([(0, -0.04), (0.055, -0.04), (0.055, 0.04), (0, 0.04)], 0, 0, 0, 14))
        m.add("DETAIL", "carbon", tube([(x, f, z + 0.16), (x, f + 0.45, z + 0.13), (x, y, z + 0.06)], [0.085, 0.060, 0.045], 12, smooth=1))
        # Puntapiedi del timoniere, verricelli, scotte.
        m.add("DETAIL", "matte", tinted((0.11, 0.115, 0.12), box((0.60, 0.07, 0.06), (s * 1.0, f + 0.035, z - 0.40), (0, 0, s * 0.10), bevel=0.015)))
        for wx, wz, r2, c in ((1.70, -2.15, 0.135, CREAM), (1.72, -3.75, 0.115, BLUE), (1.66, -5.00, 0.100, RED)):
            body, turns = winch(s * wx, deck_at(wx, wz), wz, r2)
            m.add("DETAIL", "metal", body); m.add("DETAIL", "matte", tinted(c, turns))
            m.add("DETAIL", "deck", lathe([(0, 0), (r2 * 1.35, 0), (r2 * 1.30, 0.03), (0, 0.03)], s * wx, deck_at(wx, wz) - 0.02, wz, 24))
        dy = lambda a, b: deck_at(a, b) + 0.035
        m.add("DETAIL", "matte", tinted(CREAM, tube([(s * 1.02, dy(1.02, 2.2) + 0.03, 2.2), (s * 1.25, dy(1.25, 1.0), 1.0), (s * 1.55, dy(1.55, -0.6), -0.6), (s * 1.80, dy(1.8, -1.9) + 0.02, -1.95), (s * 1.80, dy(1.8, -2.1) + 0.05, -2.12)], 0.0070, 6, smooth=2)),
              tinted(BLUE, tube([(s * 1.86, dy(1.86, -6.2) + 0.03, -6.2), (s * 1.86, dy(1.86, -4.6), -4.6), (s * 1.80, dy(1.8, -3.8) + 0.04, -3.80)], 0.0070, 6, smooth=2)))
        m.add("DETAIL", "matte", tinted(BLACK, box((0.052, 0.028, 1.3), (s * 1.02, deck_at(1.02, 2.1) + 0.012, 2.1), bevel=0.008), block(s * 1.02, deck_at(1.02, 2.2) + 0.085, 2.2, 0.045), block(s * 1.86, deck_at(1.86, -6.2) + 0.05, -6.2, 0.055)))
        m.add("DETAIL", "matte", tinted(DARK, box((0.06, 0.28, 0.80), (s * 1.355, f + 0.25, -3.10), bevel=0.03), box((0.06, 0.28, 0.80), (s * 1.355, f + 0.25, -1.55), bevel=0.03)),
              tinted(RED if s > 0 else GREEN, coil(s * 1.10, f + 0.02, -1.35, 0.18, 6, seed=21 + s)), tinted(CREAM, coil(s * 1.28, f + 0.40, -3.10, 0.11, 4, axis="x", seed=31 + s)))
    # Colonnette dei verricelli con le maniglie.
    for z in (-2.35, -3.95):
        m.add("DETAIL", "carbon", tube([(0, f, z), (0, f + 0.10, z), (0, f + 0.80, z)], [0.135, 0.075, 0.060], 14, smooth=1), box((0.30, 0.11, 0.13), (0, f + 0.84, z), bevel=0.03))
        for s in (1, -1):
            m.add("DETAIL", "metal", rod((s * 0.12, f + 0.84, z), (s * 0.22, f + 0.84, z), 0.018, 8), box((0.018, 0.30, 0.035), (s * 0.23, f + 0.84 + s * 0.11, z), bevel=0.006))
            m.add("DETAIL", "matte", tinted(BLACK, rod((s * 0.24, f + 0.84 + s * 0.24, z), (s * 0.46, f + 0.84 + s * 0.24, z), 0.021, 10)))
    # Trasto della randa a poppavia delle ruote.
    m.add("DETAIL", "matte", tinted(BLACK, rod((-1.36, f + 0.06, -6.50), (1.36, f + 0.06, -6.50), 0.030, 8)))
    m.add("DETAIL", "metal", box((0.16, 0.07, 0.14), (0, f + 0.11, -6.50), bevel=0.015))
    # Tambuccio e centro manovre a dritta.
    m.add("DETAIL", "matte", tinted((0.006, 0.007, 0.008), box((0.66, 0.50, 0.015), (0, deck_at(0, COCKPIT_Z) - 0.14, COCKPIT_Z - 0.066))), tinted(BLACK, *[box((0.04, 0.56, 0.04), (s * 0.35, deck_at(0, COCKPIT_Z) - 0.13, COCKPIT_Z - 0.075), bevel=0.008) for s in (1, -1)]))
    m.add("DETAIL", "glass", grid(np.array([[(x, roof_y(x, zz) + 0.015, zz) for x in np.linspace(-0.32, 0.32, 7)] for zz in np.linspace(-0.76, 0.10, 8)])))
    body, turns = winch(-0.80, roof_y(0.80, -0.62), -0.62, 0.085)
    m.add("DETAIL", "metal", body); m.add("DETAIL", "matte", tinted(RED, turns))
    for i, c in enumerate((RED, BLUE, GREEN, CREAM, YELLOW, WHITE)):
        x = -(0.42 + i * 0.075)
        m.add("DETAIL", "matte", tinted(BLACK, box((0.048, 0.06, 0.20), (x, roof_y(x, -0.20) + 0.025, -0.20), bevel=0.010)), tinted(c, box((0.030, 0.016, 0.12), (x, roof_y(x, -0.20) + 0.062, -0.22), (0.10, 0, 0), bevel=0.005)),
              tinted(c, tube([(x, roof_y(x, -0.10) + 0.02, -0.10), (x * 0.8, roof_y(x * 0.8, 0.5) + 0.018, 0.5), (x * 0.25, roof_y(x * 0.25, 0.92) + 0.05, 0.94)], 0.0058, 6, smooth=1)))


def deck_gear(m: Model) -> None:
    """Coperta: antisdrucciolo, draglie, pulpito, boccaporti."""
    for s in (1, -1):
        outer = lambda z: half_beam(z) - 0.16
        for z0, z1, inner in ((-7.6, -5.2, lambda z: 1.46), (-5.1, -2.6, lambda z: 1.46), (-2.5, -0.80, lambda z: 1.46), (-0.70, 1.0, lambda z: 1.08), (1.1, 2.9, lambda z: curve(ROOF_HALF, z) + 0.14), (3.15, 4.6, lambda z: 0.62), (4.7, 6.2, lambda z: 0.05)):
            left, right = (inner, outer) if s > 0 else (lambda z, o=outer: -o(z), lambda z, i=inner: -i(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=20))
        posts = [-6.3, -4.6, -2.9, -1.2, 0.5, 2.3, 4.1, 5.7]
        ax, ay = edge(-7.5)
        tops = [(s * ax, ay, -7.5)]
        for z in posts:
            x, y = edge(z)
            m.add("DETAIL", "metal", tube([(s * x, y, z), (s * (x + 0.012), y + 0.62, z)], [0.0135, 0.0115], 8), lathe([(0, 0), (0.042, 0), (0.040, 0.010), (0.020, 0.018), (0.018, 0.06), (0, 0.06)], s * x, y - 0.002, z, 14))
            tops.append((s * (x + 0.006), y, z))
        bx, by = edge(6.9)
        tops.append((s * bx, by, 6.9))
        for dy in (0.31, 0.61):
            m.add("DETAIL", "wire", tube([(x, y + dy, z) for x, y, z in tops], 0.0045, 5))
        m.add("DETAIL", "metal", tube([(s * bx, by, 6.9), (s * bx, by + 0.55, 6.9), (s * (bx - 0.04), by + 0.64, 7.0), (s * 0.20, 2.06, BOW - 0.22), (s * 0.08, 2.07, BOW - 0.10), (0, 2.07, BOW - 0.08)], 0.0145, 9, smooth=2), tube([(s * 0.20, deck_at(0.2, 7.5), 7.5), (s * 0.17, 2.05, 7.62)], 0.012, 8),
              tube([(s * ax, ay, -7.5), (s * ax, ay + 0.55, -7.5), (s * (ax - 0.02), ay + 0.63, -7.6), (s * (ax - 0.06), ay + 0.63, -7.82), (s * (ax - 0.07), ay, -7.84)], 0.0140, 9, smooth=2))
        rail = [(s * edge(z, 0.022)[0], edge(z, 0.022)[1] + 0.014, z) for z in np.linspace(-7.85, 7.6, 54)]
        m.add("DETAIL", "carbon", tube(rail, 0.014, 6))
    # Boccaporto del gennaker a prua e uno più piccolo.
    for z, w, l in ((5.35, 0.92, 1.05), (3.70, 0.62, 0.62)):
        y = deck_at(0, z)
        m.add("DETAIL", "paint", tinted(BLACK, box((w, 0.045, l), (0, y + 0.006, z), bevel=0.02)))
        m.add("DETAIL", "glass", box((w - 0.09, 0.012, l - 0.09), (0, y + 0.028, z), bevel=0.005))
    y = roof_y(0, MAST_Z)
    m.add("DETAIL", "matte", tinted(BLACK, lathe([(0.10, 0), (0.20, 0.0), (0.17, 0.05), (0.12, 0.10), (0.10, 0.10)], 0, y - 0.01, MAST_Z, 22)))
    m.add("DETAIL", "port", box((0.05, 0.07, 0.09), (0.13, 2.11, BOW - 0.18), bevel=0.012))
    m.add("DETAIL", "starboard", box((0.05, 0.07, 0.09), (-0.13, 2.11, BOW - 0.18), bevel=0.012))


def immersed() -> float:
    """Volume di carena sotto il galleggiamento, in metri cubi."""
    total, zs = 0.0, np.linspace(STERN, BOW, 160)
    areas = []
    for z in zs:
        p = np.vstack(SHAPE.section(z)); x, y = p[:, 0], p[:, 1]
        ys = np.linspace(min(y.min(), 0), 0, 60)
        areas.append(2 * np.trapezoid(np.interp(ys, y, x, left=0), ys) if y.min() < 0 else 0)
    return float(np.trapezoid(areas, zs))


def check(bounds: dict, triangles: int) -> dict[str, float]:
    low, high = np.min([b[0] for b in bounds.values()], 0), np.max([b[1] for b in bounds.values()], 0)
    hull_low, hull_high = bounds[("BASE", "hull")]
    size = hull_high - hull_low
    report = {"lunghezza": size[2], "baglio": size[0], "pescaggio": -low[1], "J": STAY_Z - MAST_Z, "I": 20.95 - SHAPE.sheer(MAST_Z), "bompresso": bounds[("BASE", "carbon")][1][2] - MAST_Z}
    limits = {"lunghezza": LOA, "baglio": BEAM_MAX, "pescaggio": DRAFT_MAX, "J": J_MAX, "I": I_MAX, "bompresso": SPRIT_MAX}
    for key, limit in limits.items():
        if report[key] > limit + 1e-3:
            raise SystemExit(f"{key}: {report[key]:.3f} m supera il limite di {limit} m")
    for where, z in (("prua", BOW), ("albero", MAST_Z), ("poppa", STERN)):
        if SHAPE.sheer(z) < FREEBOARD[where]:
            raise SystemExit(f"Bordo libero a {where}: {SHAPE.sheer(z):.3f} m sotto il minimo di {FREEBOARD[where]} m")
    if not 5.4 <= immersed() <= 7.0:
        raise SystemExit(f"Carena: {immersed():.2f} m³, non adatta a una barca da 7 tonnellate")
    if bounds[("DETAIL", "port")][0][0] <= 0:
        raise SystemExit("La luce rossa deve stare a sinistra (+X)")
    return {**report, "altezza": high[1], "carena_m3": immersed(), "triangoli": triangles}


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else OUT
    model = build()
    model.export(target, check)
    for key, value in model.report.items():
        print(f"{key:14s} {value:.2f}" if key != "triangoli" else f"{key:14s} {value}")
    print(f"Scritto {target} ({target.stat().st_size / 1024:.0f} kB)")
