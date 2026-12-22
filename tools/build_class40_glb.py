#!/usr/bin/env python3
"""Genera src/assets/class40.glb: scafo, coperta, appendici e attrezzatura di un Class40 moderno.

Unica sorgente del modello 3D del gioco. Le vele non sono qui: sono superfici
parametriche calcolate in src/render/sails.js, perché cambiano a ogni regolazione.

Convenzioni: metri, Y in alto, prua verso +Z, sinistra verso +X, galleggiamento a Y = 0.
Uso:  python tools/build_class40_glb.py [file.glb]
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

OUT = Path(__file__).resolve().parents[1] / "src" / "assets" / "class40.glb"

# Limiti di stazza Class40 2026 V1 (art. 202-204, 208, 210, 213).
LOA, BEAM_MAX, DRAFT_MAX, AIR_DRAFT_MAX = 12.19, 4.50, 3.00, 19.0
BOWSPRIT_MAX, WIDTH_AT_2M = 2.0, 3.15
BOW, STERN = LOA / 2, -LOA / 2
MAST_Z, MAST_TOP = 0.60, 18.85
COCKPIT_Z, COCKPIT_HALF, COCKPIT_FLOOR = -2.0, 1.32, 0.60


# Linee di scafo originali: prua piena, baglio massimo arretrato, specchio largo.
HALF_BEAM = [(STERN, 2.06), (-4.6, 2.17), (-2.5, 2.23), (-0.5, 2.235), (1.2, 2.17), (2.6, 2.0), (4.095, 1.56), (5.1, 1.0),
             (5.895, 0.222), (BOW, 0.05)]
SHEER = [(STERN, 1.06), (-3.0, 1.12), (0.0, 1.21), (3.0, 1.33), (BOW, 1.45)]
BOTTOM = [(STERN, 0.10), (-4.6, -0.10), (-2.0, -0.34), (0.5, -0.41), (2.5, -0.30), (4.2, -0.02), (5.3, 0.27), (BOW, 0.62)]
FULLNESS = [(STERN, 4.2), (-2.0, 3.3), (1.5, 2.7), (4.0, 2.3), (BOW, 2.0)]
SHAPE = Lines(LOA, HALF_BEAM, SHEER, BOTTOM, FULLNESS, [(STERN, 1.0), (0.0, 0.95), (2.8, 0.55), (4.6, 0.0), (BOW, 0.0)],
              [(STERN, 0.40), (0.0, 0.50), (3.0, 0.56), (BOW, 0.55)], (COCKPIT_Z, COCKPIT_HALF, COCKPIT_FLOOR))
half_beam, sheer, deck_at, edge = SHAPE.half_beam, SHAPE.sheer, SHAPE.deck_at, SHAPE.edge


ROOF_HALF = [(-2.7, 1.30), (-1.0, 1.27), (0.8, 1.08), (2.0, 0.74), (2.9, 0.30)]
ROOF_HEIGHT = [(-2.7, 0.62), (-1.0, 0.60), (0.8, 0.46), (2.0, 0.24), (2.9, 0.01)]


def roof_point(z: float, t: float, grow: float = 0.0) -> tuple[float, float, float]:
    """t da 0 (base sinistra) a 1 (base dritta)."""
    a = math.pi * t
    w, h = curve(ROOF_HALF, z) + grow, curve(ROOF_HEIGHT, z) + grow
    c, s = math.cos(a), math.sin(a)
    y0 = deck_at(w, max(z, COCKPIT_Z)) - 0.03
    return (w * math.copysign(abs(c) ** 0.55, c), y0 + h * s**0.55, z)


# Vetri della tuga: (da, a) lungo la sezione e (da, a) lungo la barca.
PANES = [(lo, hi, z0, z1) for lo, hi in ((0.065, 0.205), (0.795, 0.935)) for z0, z1 in ((-1.62, -0.66), (-0.54, 0.40), (0.52, 1.36))] + [(0.27, 0.485, 1.18, 1.92), (0.515, 0.73, 1.18, 1.92)]


def roof_detail(m) -> None:
    """Tuga da vicino: guarnizioni, spigolo stampato, corrimano, pannelli solari flessibili, labbro del pozzetto."""
    for a, b, z0, z1 in PANES:
        ts, zs = np.linspace(a, b, 7), np.linspace(z0, z1, 11)
        path = [roof_point(z0, t, 0.007) for t in ts] + [roof_point(z, b, 0.007) for z in zs[1:]] + [roof_point(z1, t, 0.007) for t in ts[::-1][1:]] + [roof_point(z, a, 0.007) for z in zs[::-1][1:-1]]
        m.add("TRIM", "matte", frame(path, 0.0085))
    for t in (0.245, 0.755):  # linea di stampo fra fianco e cielo
        m.add("DETAIL", "deck", tube([roof_point(z, t, 0.0) for z in np.linspace(-2.66, 2.3, 30)], 0.012, 6))
    m.add("DETAIL", "matte", tinted(BLACK, tube([roof_point(-2.712, t, -0.002) for t in np.linspace(0.03, 0.97, 37)], 0.020, 8)))
    for s in (1, -1):
        for z0 in (0.12, 0.62):  # pannelli solari incollati sul cielo
            m.add("DETAIL", "matte", tinted(BLACK, panel((z0, z0 + 0.46, lambda z, s=s: 0.20 if s > 0 else -0.78, lambda z, s=s: 0.78 if s > 0 else -0.20), roof_y, 0.007, 6, 0.02)))
            for i in range(4):
                for k in range(3):
                    x0, zz = 0.215 + i * 0.140, z0 + 0.018 + k * 0.144
                    xs = (x0, x0 + 0.130) if s > 0 else (-x0 - 0.130, -x0)
                    m.add("DETAIL", "solar", grid(np.array([[(x, roof_y(x, z) + 0.0115, z) for x in np.linspace(*xs, 3)] for z in (zz, zz + 0.134)])))
        # Corrimano esterno lungo il fianco, su tre appoggi.
        rail = [roof_point(z, 0.232 if s > 0 else 0.768, 0.052) for z in np.linspace(-1.9, 1.15, 16)]
        m.add("DETAIL", "metal", tube(rail, 0.0115, 8), *[rod(roof_point(z, 0.232 if s > 0 else 0.768, -0.005), roof_point(z, 0.232 if s > 0 else 0.768, 0.052), 0.010, 8) for z in (-1.9, -0.9, 0.13, 1.15)])
        # Maniglia d'ingresso e luce rossa sotto il labbro.
        m.add("DETAIL", "metal", tube([(s * 0.44, COCKPIT_FLOOR + 0.42, -2.03), (s * 0.44, COCKPIT_FLOOR + 0.46, -2.09), (s * 0.44, COCKPIT_FLOOR + 0.86, -2.09), (s * 0.44, COCKPIT_FLOOR + 0.90, -2.03)], 0.012, 8, smooth=1))
        m.add("DETAIL", "matte", tinted(BLACK, box((0.24, 0.13, 0.035), (s * 0.80, COCKPIT_FLOOR + 0.62, -2.035), bevel=0.012)), tinted((0.10, 0.12, 0.13), box((0.20, 0.095, 0.01), (s * 0.80, COCKPIT_FLOOR + 0.62, -2.055))),
              tinted(DARK, box((0.42, 0.075, 0.36), (s * 0.90, COCKPIT_FLOOR + 0.045, -2.24), bevel=0.03)))


def coachroof():
    zs = np.linspace(-2.7, 2.9, 44)
    shell = grid(np.array([[roof_point(z, t) for t in np.linspace(0, 1, 41)] for z in zs]), flip=True)
    rim = tube([roof_point(-2.7, t, -0.025) for t in np.linspace(0, 1, 41)], 0.027, 8)
    inner = grid(np.array([[roof_point(z, t, -0.05) for t in np.linspace(0, 1, 25)] for z in np.linspace(-2.69, -1.9, 4)]))
    windows = [grid(np.array([[roof_point(z, t, 0.006) for t in np.linspace(a, b, 8)] for z in np.linspace(z0, z1, 10)]), flip=True) for a, b, z0, z1 in PANES]
    bulkhead = [roof_point(COCKPIT_Z - 0.025, t, -0.02) for t in np.linspace(0, 1, 25)]
    wall = grid(np.array([[(x, COCKPIT_FLOOR + (y - COCKPIT_FLOOR) * f, z) for f in np.linspace(0, 1, 7)] for x, y, z in bulkhead]))
    return merge([shell, rim]), inner, merge(windows), wall


def roof_y(x: float, z: float) -> float:
    """Quota della tuga a distanza x dall'asse."""
    w, h = curve(ROOF_HALF, z), curve(ROOF_HEIGHT, z)
    c = min(1.0, abs(x) / w) ** (1 / 0.55)
    return deck_at(w, max(z, COCKPIT_Z)) - 0.03 + h * math.sqrt(max(0.0, 1 - c * c)) ** 0.55


def build() -> Model:
    m = Model()
    m.add("BASE", "hull", *SHAPE.hull())
    m.add("BASE", "hull", SHAPE.transom())
    m.coarse_hull = [*SHAPE.hull(coarse=True), SHAPE.transom()]
    m.add("DETAIL", "deck", transom_trim(SHAPE))
    m.add("BASE", "deck", *SHAPE.deck())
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
            spreader_tip(m, tip)
    for s in (1, -1):
        cx, cy = edge(0.0, 0.10)
        route = [(s * cx, cy, 0.0)] + [t for side, t in tips if side == s] + [(s * 0.05, 17.6, MAST_Z)]
        m.add("BASE", "wire", *[rod(a, b, 0.0085, 6) for a, b in zip(route[:-1], route[1:])],
              *[rod((s * cx, cy, 0.0) if i == 0 else tips[(i - 1) * 2 + (0 if s > 0 else 1)][1], (s * 0.06, y, MAST_Z), 0.0075, 6) for i, y in enumerate((6.3, 10.5, 14.5))])
        rx, ry = edge(-5.5, 0.12)
        m.add("BASE", "wire", rod((s * rx, ry, -5.5), (0, 17.6, MAST_Z - 0.1), 0.0065, 6))
        # Lande e arridatoi.
        shroud_base(m, s * cx, cy, 0.0, route[1]); m.add("DETAIL", "metal", turnbuckle((s * (cx - 0.05), cy + 0.055, 0.0), (s * 0.06, 6.3, MAST_Z), 0.9)[0], padeye(s * rx, ry, -5.5, 0.045))
        m.add("DETAIL", "matte", tinted(BLACK, block(s * (rx - 0.01), ry + 0.12, -5.44, 0.05)))
    m.add("BASE", "wire", rod((0, deck_at(0, 5.55), 5.55), (0, 17.5, MAST_Z + 0.12), 0.0095, 6))

    # Bompresso e prua.
    m.add("BASE", "carbon", tube([(0, 1.30, 4.6), (0, 1.38, BOW), (0, 1.44, BOW + 1.9)], [0.062, 0.060, 0.046], 14))
    m.add("DETAIL", "wire", *[rod((s * 0.05, 1.44, BOW + 1.85), side_plate(m, SHAPE, s, 1.10, 5.25, (s * 0.05, 1.44, BOW + 1.85)), 0.006, 6) for s in (1, -1)], rod((0, 1.40, BOW + 1.85), (0, 0.72, BOW - 0.01), 0.008, 6))
    m.add("DETAIL", "metal", lathe([(0, 0), (0.052, 0), (0.052, 0.05), (0, 0.05)], 0, 1.415, BOW + 1.86, 16), padeye(0, 1.48, BOW + 1.80, 0.04), box((0.05, 0.07, 0.05), (0, 0.72, BOW), bevel=0.01))
    drum_profile = [(0, 0), (0.095, 0), (0.095, 0.012), (0.045, 0.02), (0.045, 0.085), (0.095, 0.093), (0.095, 0.105), (0.04, 0.12), (0.028, 0.22), (0, 0.22)]
    m.add("DETAIL", "matte", tinted(BLACK, lathe(drum_profile, 0, deck_at(0, 5.55) + 0.05, 5.55, 22), lathe(drum_profile, 0, 1.50, BOW + 1.80, 22)),
          tinted(CREAM, tube([(0.045, 1.51 + 0.006 * i, 5.55) for i in range(2)] + [(0.30, 1.48, 5.0), (0.95, 1.45, 4.0), (1.62, 1.42, 2.6), (1.95, 1.36, 0.6), (2.02, 1.28, -1.6), (1.92, 1.25, -2.8)], 0.0055, 6, smooth=2)))

    # Boma: nodo con perno sulla trozza.
    pivot = np.eye(4)
    pivot[:3, 3] = (0, 2.42, MAST_Z - 0.16)
    m.node("BOOM", pivot); m.node("BOOM_TRIM", pivot)
    sections = []
    for z in np.linspace(0, -5.55, 14):
        h = 0.13 * (1 - 0.25 * abs(z + 2.7) / 2.8)
        sections.append([(0.07 * math.cos(a), h * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 21)])
    m.add("BOOM", "carbon", grid(np.array(sections)), grid(np.array([[(p[0] * f, p[1] * f, p[2]) for p in sections[-1]] for f in (1, 0.5, 0.01)])), tube([(0, -0.62, 0.02), (0, -0.10, -1.55)], [0.030, 0.026], 10))
    m.add("BOOM", "metal", rod((0, 0, 0.05), (0, 0, -0.04), 0.05, 12), rod((0, -0.40, -0.65), (0, -0.14, -1.42), 0.015, 8), box((0.10, 0.03, 0.06), (0, -0.095, -4.62), bevel=0.01), box((0.10, 0.03, 0.06), (0, -0.095, -3.9), bevel=0.01))
    m.add("BOOM", "matte", tinted(BLACK, block(0, -0.15, -4.62, 0.045), block(0, -0.15, -3.9, 0.04), box((0.15, 0.06, 0.10), (0, 0.0, -5.56), bevel=0.02)),
          *[tinted(c, tube([(x, 0.06, -5.50), (x * 1.15, -0.02, -4.2 + 0.4 * i), (x * 1.05, -0.04, -2.0), (x, -0.05, -0.12)], 0.0065, 6, smooth=1)) for i, (x, c) in enumerate(((0.072, RED), (-0.072, BLUE), (0.074, GREEN)))])

    roof_detail(m); rigging(m); cockpit(m); deck_gear(m); stern_gear(m)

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
        m.node(f"{name}_FAR")
        for mesh, suit in sailor(pose, 700):
            m.add(f"{name}_FAR", "suit" if suit else "matte", mesh)
        for mesh, suit in sailor(pose, 10500):
            m.add(name, "suit" if suit else "matte", mesh)
    return m


def rigging(m: Model) -> None:
    """Albero e boma da vicino: attacchi, uscite delle drizze, radar, fari, borose e fasce."""
    for y in (6.35, 10.55, 14.55):
        spreader_root(m, y, MAST_Z, 0.085 * (1 if y < 12 else 0.86), 0.13 * (1 if y < 12 else 0.86))
    halyard_exits(m, MAST_Z, 0.085, 0.13, (3.30, 3.62, 3.94, 4.26, 15.9, 17.25))
    gooseneck(m, 2.42, MAST_Z - 0.128, 1.80)
    # Antenna radar su mensola, faro di coperta e luce di via.
    m.add("DETAIL", "carbon", tube([(0, 7.42, MAST_Z + 0.12), (0, 7.50, MAST_Z + 0.26), (0, 7.52, MAST_Z + 0.40)], [0.034, 0.028, 0.040], 10), box((0.26, 0.012, 0.24), (0, 7.53, MAST_Z + 0.38), bevel=0.005))
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.16, 0), (0.195, 0.022), (0.20, 0.055), (0.20, 0.105), (0.18, 0.145), (0.11, 0.172), (0, 0.180)], 0, 7.54, MAST_Z + 0.38, 26)), tinted(GREY, lathe([(0.2005, 0.070), (0.2030, 0.073), (0.2030, 0.079), (0.2005, 0.082)], 0, 7.54, MAST_Z + 0.38, 26)))
    m.add("DETAIL", "matte", tinted(BLACK, box((0.07, 0.10, 0.06), (0, 9.2, MAST_Z + 0.155), bevel=0.015)), tinted((0.9, 0.9, 0.85), box((0.05, 0.03, 0.006), (0, 9.215, MAST_Z + 0.186)), lathe([(0, 0), (0.022, 0), (0.018, 0.02), (0, 0.022)], 0, 9.13, MAST_Z + 0.150, 10)))
    # Testa: due pulegge fra le piastre e arridatoio dello strallo.
    m.add("DETAIL", "metal", *[box((0.006, 0.10, 0.34), (s * 0.034, MAST_TOP - 0.02, MAST_Z), bevel=0.002) for s in (1, -1)], *[rod((-0.026, MAST_TOP - 0.01, MAST_Z + d), (0.026, MAST_TOP - 0.01, MAST_Z + d), 0.036, 14) for d in (-0.125, 0.125)])
    m.add("DETAIL", "metal", turnbuckle((0, 17.5, MAST_Z + 0.12), (0, deck_at(0, 5.55), 5.55), 0.9)[0], *[turnbuckle((s * 0.05, 17.6, MAST_Z), (s * 0.72, 14.65, MAST_Z - 0.30), 0.8)[0] for s in (1, -1)])
    # Bompresso: fasce di rinforzo.
    for z in (4.75, BOW - 0.05, BOW + 0.85):
        yy = float(np.interp(z, [4.6, BOW, BOW + 1.9], [1.30, 1.38, 1.44])); r = float(np.interp(z, [4.6, BOW, BOW + 1.9], [0.062, 0.060, 0.046]))
        m.add("DETAIL", "matte", tinted(GREY, turned((0, yy, z - 0.03), (0, yy + 0.002, z + 0.03), [(0, r), (0.004, r + 0.003), (0.056, r + 0.003), (0.06, r)], 16)))
    # Boma: fasce della scotta, attacco del punto di scotta, terzaroli e golfari.
    size = lambda z: 0.13 * (1 - 0.25 * abs(z + 2.7) / 2.8)
    m.add("BOOM_TRIM", "matte", strop(-4.62, 0.07, size(-4.62), CREAM, 5), strop(-3.9, 0.07, size(-3.9), CREAM, 4), strop(-5.28, 0.07, size(-5.28), YELLOW, 4), strop(-1.55, 0.07, size(-1.55), GREY, 5),
          tinted(BLACK, *[box((0.016, 0.05, 0.17), (s * 0.062, 0.055, z), bevel=0.005) for s in (1, -1) for z in (-5.02, -4.30, -3.42)]))
    m.add("BOOM_TRIM", "metal", *[padeye(0, size(z) - 0.004, z, 0.030) for z in (-5.05, -4.32, -3.44, -0.30)], *[rod((-0.050, 0.02, -5.60 + d), (0.050, 0.02, -5.60 + d), 0.026, 12) for d in (0.0, 0.055)])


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
        m.add("DETAIL", "matte", tinted(CREAM, tube([(s * 1.40, y(1.40, -0.3) + 0.03, -0.3), (s * 1.52, y(1.52, -1.2), -1.2), (s * 1.66, y(1.66, -2.2), -2.2), (s * 1.73, y(1.73, -2.9) + 0.02, -2.9), (s * 1.70, y(1.7, -3.0) + 0.04, -3.02)], 0.0065, 6, smooth=2)))
        m.add("DETAIL", "matte", tinted(BLACK, block(s * 1.73, deck_at(1.73, -2.55) + 0.05, -2.55, 0.04)))
        rail_track(m, s * 1.40, -1.10, 0.80, lambda x, z: deck_at(abs(x), z) + 0.004, -0.25)
        rail_track(m, s * 1.98, -4.55, -3.45, lambda x, z: deck_at(abs(x), z) + 0.004, -3.8, 0.038)
        arm, grip = winch_handle(s * 1.62, deck_at(1.62, -3.05) + 0.135, -3.05, 2.4 if s > 0 else 0.7)
        m.add("DETAIL", "metal", arm); m.add("DETAIL", "matte", grip)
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
            stanchion(m, x, y, z, s)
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
            m.add("DETAIL", "deck", box((0.09, 0.010, 0.30), (s * x, y + 0.003, z), bevel=0.004))
        m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.07, 0), (0.07, 0.03), (0.10, 0.045), (0.095, 0.07), (0.05, 0.085), (0, 0.088)], s * 0.30, roof_y(0.30, 2.18), 2.18, 18)))
    # Oblò con cornice.
    for z, w in ((3.55, 0.62), (4.62, 0.48)):
        hatch(m, z, w, w, deck_at)
    # Piede d'albero.
    y = roof_y(0, MAST_Z)
    m.add("DETAIL", "matte", tinted(BLACK, *[block(x, y + 0.07, MAST_Z - 0.12 + dz, 0.032, 1.2) for x, dz in ((0.16, 0), (-0.16, 0), (0.18, 0.12), (-0.18, 0.12))]))
    mast_step(m, y - 0.012, MAST_Z, 0.085, 0.13)
    for s in (1, -1):
        nav_light(m, s, 0.17, 2.105, BOW - 0.13)
        for z in (4.95, -5.15):
            cleat(m, s * edge(z, 0.16)[0], edge(z, 0.16)[1], z)
        x, y = edge(-5.0)
        for dy in (0.31, 0.61):
            m.add("DETAIL", "matte", lashing((s * x, y + dy, -5.0), (s * (edge(-4.72)[0] + 0.002), edge(-4.72)[1] + dy, -4.72)))
    deck_padeyes(m, [(s * x, z) for s in (1, -1) for x, z in ((1.72, 1.2), (1.45, 2.35), (1.90, -0.95), (0.30, 5.15), (0.30, 3.05), (1.95, -2.35))], deck_at)
    # Attacco dello strallo e punto di mura della trinchetta.
    y = deck_at(0, 5.55)
    m.add("DETAIL", "metal", box((0.012, 0.13, 0.11), (0, y + 0.03, 5.55), bevel=0.004), box((0.09, 0.010, 0.20), (0, y + 0.005, 5.55), bevel=0.004), padeye(0, deck_at(0, 4.98), 4.98, 0.035))


def stern_gear(m: Model) -> None:
    """Poppa: uscita di sicurezza, zattera, antenne, salvagente, asta, idrogeneratore."""
    # Portello di emergenza nello specchio, obbligatorio per la classe.
    x, y, z = 0.86, 0.36, STERN
    m.add("DETAIL", "paint", tinted(BLACK, box((0.56, 0.36, 0.026), (x, y, z - 0.006), bevel=0.012)))
    m.add("DETAIL", "glass", box((0.46, 0.26, 0.012), (x, y, z - 0.020), bevel=0.005))
    m.add("DETAIL", "metal", *[rod((x + d, y + 0.185, z - 0.018), (x + d + 0.06, y + 0.185, z - 0.018), 0.010, 8) for d in (-0.20, 0.14)], *[box((0.05, 0.018, 0.016), (x + d, y - 0.150, z - 0.024), bevel=0.004) for d in (-0.15, 0.15)])
    for s in (1, -1):  # scarichi e golfari di rimorchio
        m.add("DETAIL", "metal", turned((s * 1.60, 0.52, z + 0.004), (s * 1.60, 0.52, z - 0.02), [(0, 0.030), (0.010, 0.030), (0.012, 0.022), (0.012, 0.017), (0.002, 0.017)], 14), box((0.05, 0.05, 0.010), (s * 1.75, 0.86, z - 0.004), bevel=0.003), tube([(s * 1.75 - 0.018, 0.86, z - 0.006), (s * 1.75 - 0.018, 0.86, z - 0.05), (s * 1.75 + 0.018, 0.86, z - 0.05), (s * 1.75 + 0.018, 0.86, z - 0.006)], 0.006, 7, smooth=1))
    f, (px, py) = COCKPIT_FLOOR, edge(-5.98)
    m.add("DETAIL", "paint", tinted(WHITE, box((0.78, 0.30, 0.50), (0, f + 0.19, -5.62), bevel=0.06)))
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.04, 0.315, 0.515), (x, f + 0.19, -5.62), bevel=0.05) for x in (-0.22, 0.22)], box((0.86, 0.05, 0.56), (0, f + 0.03, -5.62), bevel=0.01)))
    m.add("DETAIL", "accent", box((0.26, 0.16, 0.008), (0, f + 0.20, -5.368), bevel=0.003))
    # Antenne satellitare, GPS e AIS sul balcone.
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.105, 0), (0.122, 0.014), (0.128, 0.035), (0.128, 0.09), *[(0.128 * math.cos(t), 0.09 + 0.122 * math.sin(t)) for t in np.linspace(0.15, math.pi / 2, 9)]], px - 0.22, py + 0.67, -5.94, 28), lathe([(0, 0), (0.045, 0), (0.048, 0.02), (0.03, 0.05), (0, 0.056)], -(px - 0.30), py + 0.69, -5.98, 18)))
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
    model.export(target, check)
    for key, value in model.report.items():
        print(f"{key:14s} {value:.2f}" if key != "triangoli" else f"{key:14s} {value}")
    print(f"Scritto {target} ({target.stat().st_size / 1024:.0f} kB)")
