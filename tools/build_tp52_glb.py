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
from fittings import *  # noqa: E402,F403
from crew import sailor  # noqa: E402

OUT = Path(__file__).resolve().parents[1] / "src" / "assets" / "tp52.glb"

# Regola di classe 2026: D.2, D.3, D.8, D.10, D.11, D.16, D.18, D.24, D.25.
LOA, BEAM_MAX, DRAFT_MAX = 15.85, 4.42, 3.50
I_MAX, J_MAX, SPRIT_MAX, HOIST_MAX = 19.72, 6.20, 9.00, 20.40
FREEBOARD = {"prua": 1.45, "albero": 1.26, "poppa": 1.14}
BOW, STERN = LOA / 2, -LOA / 2
MAST_Z, MAST_TOP, STAY_Z, TACK_Y = 1.10, 23.90, 7.15, 3.36
COCKPIT_Z, COCKPIT_HALF, FLOOR = -0.75, 1.40, 0.70

ROUND = 0.07  # raggio dello spigolo di coperta, che sporge oltre la mezza larghezza
HALF_BEAM = [(STERN, 1.67), (-6.0, 1.91), (-3.5, 2.095), (-1.2, 2.138), (1.0, 2.05), (3.0, 1.78), (5.0, 1.25), (6.5, 0.68), (7.5, 0.19), (BOW, 0.012)]
SHEER = [(STERN, 1.145), (-3.0, 1.18), (1.1, 1.275), (5.0, 1.39), (BOW, 1.47)]
BOTTOM = [(STERN, 0.10), (-6.2, -0.05), (-3.2, -0.27), (0.0, -0.40), (2.6, -0.37), (5.0, -0.23), (6.8, -0.12), (BOW, -0.04)]
FULLNESS = [(STERN, 2.9), (-3.0, 2.35), (1.5, 2.0), (5.0, 1.8), (BOW, 1.8)]
SHAPE = Lines(LOA, HALF_BEAM, SHEER, BOTTOM, FULLNESS, [(STERN, 0.75), (-3.0, 0.45), (0.5, 0.0), (BOW, 0.0)], [(STERN, 0.36), (0.0, 0.42), (BOW, 0.5)],
              (COCKPIT_Z, COCKPIT_HALF, FLOOR), camber=0.085, crown=3.0, round_=ROUND)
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
    m.add("BASE", "hull", SHAPE.transom())
    m.coarse_hull = [*SHAPE.hull(coarse=True), SHAPE.transom(), SHAPE.emblem(4.18, 4.72, 0.60, n=5)]
    m.add("DETAIL", "matte", transom_trim(SHAPE, DARK)); m.add("BASE", "hull", SHAPE.emblem(4.18, 4.72, 0.60))
    m.add("BASE", "deck", *SHAPE.deck())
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

    rig(m); rigging(m); cockpit(m); deck_gear(m); stern(m)
    # Divisa da regata: maglia, pantaloncini e salvagente da deriva. In falchetta due pose diverse, così la fila non è di sosia.
    for name, pose, hat, look, light, fine in (("HELM", "wheel", "berretto", 0.0, 700, 9000), ("CREW", "grind", "zucchetto", 0.0, 420, 5200), ("RAIL", "rail", "berretto", 0.0, 420, 3600), ("MATE", "rail2", "casco", 0.45, 420, 3600)):
        for node, faces in ((f"{name}_FAR", light), (name, fine)):
            m.node(node)
            for mesh, suit in sailor(pose, faces, kit="regata", hat=hat, look=look):
                m.add(node, "suit" if suit else "matte", mesh)
    return m


def rig(m: Model) -> None:
    m.add("BASE", "carbon", spar(1.05, MAST_TOP, 0.072, 0.158, MAST_Z, 0.60))
    m.add("BASE", "matte", tinted(GREY, box((0.020, 20.2, 0.012), (0, TACK_Y + 10.2, MAST_Z - 0.162))))
    tips = []
    for y, w in ((8.7, 1.56), (13.7, 1.34), (18.3, 1.02)):
        for s in (1, -1):
            tip, root = np.array((s * w, y + 0.06, MAST_Z - 0.40 * w)), np.array((s * 0.05, y, MAST_Z - 0.02))
            ring = [[root + (tip - root) * f + np.array((0, 0.017 * math.sin(a) * (1 - 0.35 * f), (0.082 - 0.040 * f) * math.cos(a))) for a in np.linspace(0, 2 * math.pi, 13)] for f in np.linspace(0, 1, 5)]
            m.add("BASE", "carbon", grid(np.array(ring), flip=s < 0))
            tips.append((s, tuple(tip)))
            spreader_tip(m, tip)
    hound = (0, 20.95, MAST_Z)
    for s in (1, -1):
        cx, cz = 1.76, 0.55
        cy = deck_at(cx, cz)
        mine = [t for side, t in tips if side == s]
        route = [(s * cx, cy, cz)] + mine + [(s * 0.04, 21.0, MAST_Z)]
        m.add("BASE", "wire", *[rod(a, b, 0.0085, 6) for a, b in zip(route[:-1], route[1:])],
              *[rod(route[i], (s * 0.05, y, MAST_Z), 0.0070, 6) for i, y in enumerate((8.6, 13.6, 18.2))], rod(mine[-1], (s * 0.03, MAST_TOP - 0.15, MAST_Z), 0.0060, 6))
        shroud_base(m, s * cx, cy, cz, route[1], 1.1); m.add("DETAIL", "metal", turnbuckle((s * (cx - 0.05), cy + 0.06, cz), (s * 0.05, 8.6, MAST_Z), 0.95)[0])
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
    m.node("BOOM", pivot); m.node("BOOM_TRIM", pivot)
    sections = []
    for z in np.linspace(0, -7.10, 16):
        h = 0.165 * (1 - 0.35 * abs(z + 3.0) / 4.1)
        sections.append([(0.085 * math.cos(a), h * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 23)])
    m.add("BOOM", "carbon", grid(np.array(sections)), grid(np.array([[(p[0] * f, p[1] * f, p[2]) for p in sections[-1]] for f in (1, 0.5, 0.01)])), tube([(0, -1.72, 0.02), (0, -0.14, -2.0)], [0.036, 0.030], 10))
    m.add("BOOM", "metal", rod((0, 0, 0.05), (0, 0, -0.05), 0.06, 12), box((0.11, 0.03, 0.07), (0, -0.11, -6.92), bevel=0.01))
    m.add("BOOM", "matte", tinted(BLACK, block(0, -0.17, -6.92, 0.055), box((0.18, 0.07, 0.11), (0, 0.0, -7.12), bevel=0.02))); m.add("BOOM", "rope", *[tinted(c, tube([(x, 0.05, -7.02), (x, -0.04, -4.0), (x, -0.05, -0.15)], 0.0065, 6, smooth=1)) for x, c in ((0.088, RED), (-0.088, BLUE))])
    # Testa d'albero.
    t, z = MAST_TOP, MAST_Z
    m.add("DETAIL", "matte", tinted(BLACK, tube([(0, t, z), (0, t + 0.25, z + 0.35), (0, t + 0.55, z + 0.75)], 0.009, 6, smooth=1)),
          tinted(BLACK, *[lathe([(0, -0.02), (0.022, -0.006), (0.022, 0.006), (0, 0.02)], 0.06 * math.cos(a), t + 0.56, z + 0.72 + 0.06 * math.sin(a), 8) for a in (0, 2.09, 4.19)]))
    m.add("DETAIL", "accent", grid(np.array([[(0, t + 0.12, z + 0.30), (0, t + 0.12, z + 0.02)], [(0, t + 0.14, z + 0.28), (0, t + 0.17, z - 0.02)]])))
    for x, dz, c in ((0.05, 0.17, CREAM), (-0.05, 0.17, RED), (0.076, 0.05, BLUE)):
        m.add("DETAIL", "rope", tinted(c, tube([(x * 1.4, 1.6, z + dz), (x, 2.6, z + dz), (x * 0.7, 21.0, z + dz * 0.75)], 0.0058, 5)))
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
        for wx, wz, r2, c in ((1.70, -2.15, 0.130, CREAM), (1.72, -3.75, 0.110, BLUE), (1.66, -5.00, 0.095, RED)):
            winch(m, s * wx, deck_at(wx, wz) + 0.004, wz, r2, c, (s * 1.48, deck_at(1.48, wz - 0.40) + 0.02, wz - 0.42))
            m.add("DETAIL", "rope", tinted(c, tube([(s * 1.48, deck_at(1.48, wz - 0.40) + 0.02, wz - 0.42), (s * 1.405, deck_at(1.41, wz) + 0.012, wz - 0.46), (s * 1.382, f + 0.28, wz - 0.44), (s * 1.31, f + 0.012, wz - 0.32), (s * 1.10, f + 0.010, wz - 0.18)], 0.0062, 6, smooth=1)))
        m.add("DETAIL", "rope", pile(s * 1.06, f + 0.003, -2.10, 0.22, CREAM, 71 + s, 9), pile(s * 1.08, f + 0.003, -3.72, 0.19, BLUE, 81 + s, 8), pile(s * 0.72, f + 0.003, -1.22, 0.18, RED if s > 0 else GREEN, 91 + s, 9))
        dy = lambda a, b: deck_at(a, b) + 0.035
        m.add("DETAIL", "rope", tinted(CREAM, tube([(s * 1.24, dy(1.24, 0.05) + 0.03, 0.05), (s * 1.50, dy(1.5, -0.85), -0.85), (s * 1.80, dy(1.8, -1.9) + 0.02, -1.95), (s * 1.80, dy(1.8, -2.1) + 0.05, -2.12)], 0.0070, 6, smooth=2)),
              tinted(BLUE, tube([(s * 1.86, dy(1.86, -6.2) + 0.03, -6.2), (s * 1.86, dy(1.86, -4.6), -4.6), (s * 1.80, dy(1.8, -3.8) + 0.04, -3.80)], 0.0070, 6, smooth=2)))
        m.add("DETAIL", "matte", tinted(BLACK, block(s * 1.86, deck_at(1.86, -6.2) + 0.05, -6.2, 0.055)))
        m.add("DETAIL", "matte", tinted((0.030, 0.034, 0.040), box((0.05, 0.26, 0.72), (s * 1.365, f + 0.28, -3.05), bevel=0.025), box((0.05, 0.26, 0.72), (s * 1.365, f + 0.28, -1.50), bevel=0.025)))
        m.add("DETAIL", "rope", tinted(CREAM, coil(s * 1.32, f + 0.40, -3.05, 0.11, 5, axis="x", seed=31 + s)), tinted(YELLOW, coil(s * 1.32, f + 0.39, -1.52, 0.10, 4, axis="x", seed=36 + s)))
        rail_track(m, s * 1.24, -0.62, 0.95, lambda x, z: deck_at(abs(x), z) + 0.004, 0.10)
        arm, grip = winch_handle(s * 1.70, deck_at(1.70, -2.15) + 0.175, -2.15, 2.5 if s > 0 else 0.6)
        m.add("DETAIL", "anod", arm); m.add("DETAIL", "matte", grip)
    # Colonnette dei verricelli con le maniglie, pulsanti a piede e alberi di trasmissione nel fondo.
    for z in (-2.35, -3.95):
        m.add("DETAIL", "anod", *[lathe([(0, 0), (0.045, 0), (0.045, 0.012), (0.030, 0.022), (0, 0.024)], s * 0.27, f + 0.002, z + d, 14) for s in (1, -1) for d in (0.16, -0.16)])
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
    winch(m, -0.80, roof_y(0.80, -0.62) + 0.004, -0.62, 0.080, RED, (-0.98, roof_y(0.98, -0.76) + 0.03, -0.80)); winch(m, 0.80, roof_y(0.80, -0.62) + 0.004, -0.62, 0.080, CREAM, (0.98, roof_y(0.98, -0.76) + 0.03, -0.80))
    for s, colors in ((-1, (RED, BLUE, GREEN, CREAM, YELLOW, WHITE)), (1, (GREEN, CREAM, BLUE))):
        for i, c in enumerate(colors):
            x = s * (0.42 + i * 0.062)
            clutch(m, x, roof_y(x, -0.20) - 0.002, -0.20, c)
            m.add("DETAIL", "rope", tinted(c, tube([(x, roof_y(x, -0.12) + 0.026, -0.12), (x * 0.8, roof_y(x * 0.8, 0.5) + 0.018, 0.5), (x * 0.25, roof_y(x * 0.25, 0.92) + 0.05, 0.94)], 0.0056, 6, smooth=1)))
            if i in (1, 2, 4):  # code lasche dalla tuga al fondo del pozzetto
                m.add("DETAIL", "rope", tinted(c, tube([(x, roof_y(x, -0.28) + 0.026, -0.27), (x * 1.02, roof_y(x, -0.60) + 0.012, -0.60), (x * 1.04, roof_y(x, -0.80) + 0.010, -0.825), (x * 1.06, FLOOR + 0.30, -0.850), (x * 1.10, FLOOR + 0.012, -0.95), (x * 1.3, FLOOR + 0.010, -1.10)], 0.0056, 6, smooth=1)))


def deck_gear(m: Model) -> None:
    """Coperta: antisdrucciolo, draglie, pulpito, boccaporti."""
    for s in (1, -1):
        outer = lambda z: half_beam(z) - 0.10
        for z0, z1, inner in ((-7.6, -5.2, lambda z: 1.46), (-5.1, -2.6, lambda z: 1.46), (-2.5, -0.80, lambda z: 1.46), (-0.70, 1.0, lambda z: 1.08), (1.1, 2.9, lambda z: curve(ROOF_HALF, z) + 0.14), (3.15, 4.6, lambda z: 0.66), (5.98, 6.75, lambda z: 0.05)):
            left, right = (inner, outer) if s > 0 else (lambda z, o=outer: -o(z), lambda z, i=inner: -i(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=20))
        ax, ay = edge(-7.5, 0.04); bx, by = edge(6.9, 0.04)
        m.add("DETAIL", "metal", tube([(s * bx, by, 6.9), (s * bx, by + 0.55, 6.9), (s * (bx - 0.04), by + 0.64, 7.0), (s * 0.20, 2.06, BOW - 0.22), (s * 0.08, 2.07, BOW - 0.10), (0, 2.07, BOW - 0.08)], 0.0145, 9, smooth=2), tube([(s * 0.20, deck_at(0.2, 7.5), 7.5), (s * 0.17, 2.05, 7.62)], 0.012, 8),
              tube([(s * ax, ay, -7.5), (s * ax, ay + 0.55, -7.5), (s * (ax - 0.02), ay + 0.63, -7.6), (s * (ax - 0.06), ay + 0.63, -7.82), (s * (ax - 0.07), ay, -7.84)], 0.0140, 9, smooth=2))
        rail = [(s * edge(z, 0.012)[0], edge(z, 0.012)[1] + 0.012, z) for z in np.linspace(-0.6, 7.55, 34)]
        m.add("DETAIL", "carbon", tube(rail, 0.0115, 6))
    guardrail(m, SHAPE, [-6.3, -4.6, -2.9, -1.2, 0.5, 2.3, 4.1, 5.7], (-7.5, 6.9), height=0.62, inset=0.05)
    m.add("DETAIL", "matte", bag([(x, deck_at(abs(x), z) + 0.10, z) for x, z in ((-0.52, 6.35), (-0.95, 5.45), (-1.36, 4.10), (-1.62, 2.75))], 0.125, STEEL, 5, 11))
    # Boccaporto del gennaker a prua e uno più piccolo.
    for z, w, l in ((5.35, 0.92, 1.05), (3.70, 0.62, 0.62)):
        hatch(m, z, w, l, deck_at)
    y = roof_y(0, MAST_Z)
    mast_step(m, y - 0.012, MAST_Z, 0.072, 0.158)
    for s in (1, -1):
        nav_light(m, s, 0.14, 2.115, BOW - 0.22)
        for z in (6.55, -7.05):
            cleat(m, s * edge(z, 0.12)[0], edge(z, 0.12)[1], z)
        x, y = edge(-7.5, 0.05)
        for dy in (0.30, 0.61):
            m.add("DETAIL", "rope", lashing((s * x, y + dy, -7.5), (s * edge(-7.2, 0.05)[0], edge(-7.2, 0.05)[1] + dy, -7.2)))
    deck_padeyes(m, [(s * x, z) for s in (1, -1) for x, z in ((1.88, -5.6), (1.95, -3.1), (1.90, -0.4), (1.62, 1.9), (1.20, 3.6), (0.34, 6.35))], deck_at)
    # Attacco dello strallo a filo di coperta, con il tubo del ferro che scende nel gavone.
    y = deck_at(0, STAY_Z)
    m.add("DETAIL", "carbon", box((0.11, 0.012, 0.34), (0, y + 0.006, STAY_Z), bevel=0.005)); m.add("DETAIL", "metal", *[box((0.010, 0.12, 0.09), (d, y + 0.05, STAY_Z), bevel=0.004) for d in (-0.018, 0.018)], rod((-0.03, y + 0.085, STAY_Z), (0.03, y + 0.085, STAY_Z), 0.009, 8))
    # Bordi stampati della tuga e vetri laterali sottili.
    for s in (1, -1):
        m.add("DETAIL", "deck", tube([(s * curve(ROOF_HALF, z) * 0.985, roof_y(curve(ROOF_HALF, z) * 0.97, z) - 0.004, z) for z in np.linspace(-0.78, 2.6, 26)], 0.011, 6))
        xs = lambda z: curve(ROOF_HALF, z)
        glass = np.array([[(s * xs(z) * f, roof_y(xs(z) * f, z) + 0.005, z) for f in np.linspace(0.70, 0.93, 7)] for z in np.linspace(0.12, 1.25, 12)])
        m.add("DETAIL", "glass", grid(glass, flip=s < 0))
        m.add("TRIM", "matte", frame([*glass[0], *glass[1:, -1], *glass[-1][::-1][1:], *glass[::-1][1:-1, 0]], 0.0075))


def rigging(m: Model) -> None:
    """Albero, boma e bompresso da vicino."""
    for y in (8.65, 13.65, 18.25):
        k = 1 if y < 13 else 0.88 if y < 18 else 0.78
        spreader_root(m, y, MAST_Z, 0.072 * k, 0.158 * k)
    halyard_exits(m, MAST_Z, 0.072, 0.158, (4.05, 4.40, 4.75, 5.10))
    gooseneck(m, TACK_Y, MAST_Z - 0.156, TACK_Y - 1.72)
    m.add("DETAIL", "metal", turnbuckle((0, 20.95, MAST_Z + 0.14), (0, deck_at(0, STAY_Z), STAY_Z), 1.0)[0], *[turnbuckle((s * 0.04, 21.0, MAST_Z), (s * 1.02, 18.36, MAST_Z - 0.41), 0.8)[0] for s in (1, -1)],
          *[box((0.006, 0.11, 0.30), (s * 0.030, MAST_TOP - 0.02, MAST_Z), bevel=0.002) for s in (1, -1)], *[rod((-0.024, MAST_TOP - 0.01, MAST_Z + d), (0.024, MAST_TOP - 0.01, MAST_Z + d), 0.036, 14) for d in (-0.11, 0.11)])
    m.add("DETAIL", "matte", tinted(BLACK, box((0.07, 0.10, 0.06), (0, 11.4, MAST_Z + 0.175), bevel=0.015)), tinted((0.9, 0.9, 0.85), box((0.05, 0.03, 0.006), (0, 11.415, MAST_Z + 0.206))))
    # Bompresso: manicotto sul ponte e fasce.
    end = MAST_Z + SPRIT_MAX - 0.02
    radius = lambda z: float(np.interp(z, [6.9, BOW, end], [0.085, 0.082, 0.052])); level = lambda z: float(np.interp(z, [6.9, BOW, end], [1.44, 1.50, 1.60]))
    for z, w, c in ((7.35, 0.10, DARK), (BOW - 0.06, 0.08, DARK), (BOW + 0.9, 0.05, GREY), (end - 0.16, 0.05, GREY)):
        m.add("DETAIL", "matte", tinted(c, turned((0, level(z - w / 2), z - w / 2), (0, level(z + w / 2), z + w / 2), [(0, radius(z)), (0.006, radius(z) + 0.005), (w - 0.006, radius(z) + 0.005), (w, radius(z) - 0.001)], 18)))
    m.add("DETAIL", "metal", turnbuckle((0, 0.42, BOW - 0.005), (0, 1.55, end - 0.05), 0.9)[0])
    size = lambda z: 0.165 * (1 - 0.35 * abs(z + 3.0) / 4.1)
    m.add("BOOM_TRIM", "matte", strop(-6.92, 0.085, size(-6.92), CREAM, 6), strop(-6.55, 0.085, size(-6.55), YELLOW, 5), strop(-2.0, 0.085, size(-2.0), GREY, 6), strop(-4.6, 0.085, size(-4.6), GREY, 3),
          tinted(BLACK, *[box((0.016, 0.055, 0.19), (s * 0.076, 0.07, z), bevel=0.005) for s in (1, -1) for z in (-6.30, -5.10)]))
    m.add("BOOM_TRIM", "metal", *[padeye(0, size(z) - 0.004, z, 0.034) for z in (-6.45, -0.34)], *[rod((-0.060, 0.02, -7.17 + d), (0.060, 0.02, -7.17 + d), 0.030, 12) for d in (0.0, 0.065)])
    m.add("BOOM_TRIM", "metal", turned((0, -1.72, 0.02), (0, -0.14, -2.0), [(1.10, 0.0345), (1.10, 0.040), (1.16, 0.040), (1.16, 0.033)], 14))


def stern(m: Model) -> None:
    """Specchio aperto: scarichi, presa del timone d'emergenza, asta, zattera sotto il pozzetto, telecamera."""
    z = STERN
    for s in (1, -1):
        m.add("DETAIL", "metal", turned((s * 0.95, 0.52, z + 0.004), (s * 0.95, 0.52, z - 0.02), [(0, 0.032), (0.010, 0.032), (0.012, 0.024), (0.012, 0.018), (0.002, 0.018)], 14))
        x, y = edge(-7.72)
        m.add("DETAIL", "metal", rod((s * x, y + 0.60, -7.76), (s * x, y + 0.72, -7.76), 0.010, 8))
    x, y = edge(-7.72)
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.06, 0), (0.065, 0.02), (0.05, 0.06), (0, 0.075)], x, y + 0.72, -7.76, 18), lathe([(0, 0), (0.035, 0), (0.035, 0.05), (0, 0.06)], -x, y + 0.72, -7.76, 14)))
    m.add("DETAIL", "matte", tinted(WHITE, tube([(-x, y + 0.6, -7.80), (-x, y + 1.6, -7.86)], [0.010, 0.004], 7)))
    # Botola dello zatterino nel fondo del pozzetto e coperchio dell'asse del timone.
    m.add("TRIM", "matte", frame([(a, FLOOR + 0.007, b) for a, b in ((-0.38, -7.66), (0.38, -7.66), (0.38, -6.92), (-0.38, -6.92))], 0.006), tinted(RED, box((0.16, 0.012, 0.03), (0, FLOOR + 0.012, -7.58), bevel=0.004)))
    m.add("DETAIL", "metal", lathe([(0, 0), (0.085, 0), (0.082, 0.010), (0.03, 0.012), (0.03, 0.020), (0, 0.021)], 0, FLOOR + 0.004, -6.70, 20))
    for s in (1, -1):  # borse per le cime alla base del pozzetto e plancette per i piedi in centro
        m.add("DETAIL", "matte", tinted(DARK, box((0.05, 0.05, 1.9), (s * 0.43, FLOOR + 0.028, -3.15), bevel=0.012)))
        m.add("DETAIL", "metal", *[box((0.055, 0.014, 0.05), (s * 0.43, FLOOR + 0.058, zz), bevel=0.004) for zz in (-4.0, -3.15, -2.3)])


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
