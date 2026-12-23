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
RUDDER_X = 1.52


# Linee di scafo originali: prua piena, baglio massimo arretrato, specchio largo, bordo di coperta tondo.
ROUND = 0.10  # raggio dello spigolo di coperta: il baglio è due volte la mezza larghezza più il raggio
HALF_BEAM = [(STERN, 1.96), (-4.6, 2.07), (-2.5, 2.13), (-0.5, 2.135), (1.2, 2.07), (2.6, 1.90), (4.095, 1.46), (5.1, 0.90),
             (5.895, 0.123), (BOW, 0.02)]
SHEER = [(STERN, 1.06), (-3.0, 1.12), (0.0, 1.21), (3.0, 1.33), (BOW, 1.45)]
BOTTOM = [(STERN, 0.10), (-4.6, -0.10), (-2.0, -0.34), (0.5, -0.41), (2.5, -0.30), (4.2, -0.02), (5.3, 0.27), (BOW, 0.62)]
FULLNESS = [(STERN, 4.2), (-2.0, 3.3), (1.5, 2.7), (4.0, 2.3), (BOW, 2.0)]
SHAPE = Lines(LOA, HALF_BEAM, SHEER, BOTTOM, FULLNESS, [(STERN, 1.0), (0.0, 0.95), (2.8, 0.55), (4.6, 0.0), (BOW, 0.0)],
              [(STERN, 0.40), (0.0, 0.50), (3.0, 0.56), (BOW, 0.55)], (COCKPIT_Z, COCKPIT_HALF, COCKPIT_FLOOR), camber=0.10, crown=3.2, blunt=True, round_=ROUND, paint=4.66)
half_beam, sheer, deck_at, edge = SHAPE.half_beam, SHAPE.sheer, SHAPE.deck_at, SHAPE.edge


# Tuga bassa col cielo quasi piatto: sporge a proteggere chi sta alle manovre.
ROOF_HALF = [(-2.7, 1.30), (-1.0, 1.27), (0.8, 1.08), (2.0, 0.74), (2.9, 0.34)]
ROOF_HEIGHT = [(-2.7, 0.49), (-1.4, 0.52), (0.4, 0.45), (1.6, 0.27), (2.4, 0.10), (2.9, 0.006)]


def roof_point(z: float, t: float, grow: float = 0.0) -> tuple[float, float, float]:
    """t da 0 (base sinistra) a 1 (base dritta)."""
    a = math.pi * t
    w, h = curve(ROOF_HALF, z) + grow, curve(ROOF_HEIGHT, z) + grow
    c, s = math.cos(a), math.sin(a)
    y0 = deck_at(w, max(z, COCKPIT_Z)) - 0.03
    return (w * (1 - 0.13 * s**0.45) * math.copysign(abs(c) ** 0.5, c), y0 + h * s**0.42 + 0.045 * s**3 * min(1, h / 0.2), z)


ROOF_TABLE = {}


def roof_y(x: float, z: float) -> float:
    """Quota della tuga a distanza x dall'asse."""
    key = round(z, 3)
    if key not in ROOF_TABLE:
        ROOF_TABLE[key] = np.array([roof_point(z, t)[:2] for t in np.linspace(0, 0.5, 60)])[::-1]
    p = ROOF_TABLE[key]
    return float(np.interp(abs(x), p[:, 0], p[:, 1])) if abs(x) < p[-1][0] else deck_at(x, z)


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


def build() -> Model:
    m = Model()
    m.add("BASE", "hull", *SHAPE.hull())
    m.add("BASE", "hull", SHAPE.transom())
    m.coarse_hull = [*SHAPE.hull(coarse=True), SHAPE.transom(), SHAPE.emblem(3.92, 4.52, 0.86, n=5)]
    m.add("DETAIL", "deck", transom_trim(SHAPE)); m.add("BASE", "hull", SHAPE.emblem(3.92, 4.52, 0.86))
    m.add("BASE", "deck", *SHAPE.deck()); m.add("BASE", "accent", SHAPE.bow_deck)
    floor_z = np.linspace(STERN, COCKPIT_Z, 34)
    m.add("BASE", "deck", grid(np.array([[(x, COCKPIT_FLOOR, z) for x in np.linspace(-COCKPIT_HALF, COCKPIT_HALF, 25)] for z in floor_z])))
    shell, inner, windows, wall = coachroof()
    m.add("BASE", "deck", shell)
    m.add("BASE", "matte", tinted(DARK, inner), tinted(GREY, wall))
    m.add("BASE", "glass", windows)

    # Pinna, bulbo e timoni gemelli inclinati.
    m.add("BASE", "keel", foil((0, -0.35, 0.15), (0, -2.72, 0.02), 0.78, 0.62, 0.12), bulb((0, -2.70, -0.05), 2.7, 0.27))
    for side, name in ((1, "RUDDER_PORT"), (-1, "RUDDER_STARBOARD")):
        # Timone sollevabile appeso allo specchio: cassa in carbonio, femminelle, pala colorata, barra con lo stick.
        matrix = trimesh.transformations.euler_matrix(0, 0, side * math.radians(12))
        matrix[:3, 3] = (side * RUDDER_X, 1.00, STERN - 0.125)
        m.node(name, matrix)
        m.add(name, "accent", foil((0, -0.55, 0.01), (0, -2.76, -0.05), 0.40, 0.25, 0.13, 10))
        m.add(name, "carbon", box((0.088, 0.66, 0.30), (0, -0.36, 0.005), bevel=0.030), tube([(0, 0.0, -0.04), (0, 0.10, 0.02), (0, 0.15, 0.20), (side * -0.05, 0.20, 1.05), (side * -0.10, 0.21, 1.70)], [0.038, 0.036, 0.030, 0.023, 0.017], 10, smooth=2),
              tube([(side * -0.10, 0.24, 1.64), (side * -0.30, 0.38, 1.72), (side * -0.52, 0.51, 1.82)], 0.0105, 8))
        m.add(name, "matte", tinted(BLACK, tube([(side * -0.50, 0.498, 1.813), (side * -0.60, 0.555, 1.853)], 0.016, 8)))
        m.add(name, "rope", tinted(RED, tube([(side * 0.02, -0.05, -0.14), (side * 0.03, 0.05, -0.06), (side * 0.02, 0.10, 0.10), (side * 0.0, 0.17, 0.42)], 0.0045, 5, smooth=1)))
        m.add("DETAIL", "anod", *[box((0.12, 0.036, 0.13), (side * (RUDDER_X + (1.00 - q) * 0.21), q, STERN - 0.045), bevel=0.010) for q in (0.92, 0.56)])
    m.add("DETAIL", "carbon", tube([(-RUDDER_X + 0.05, 1.12, STERN - 0.16), (RUDDER_X - 0.05, 1.12, STERN - 0.16)], 0.016, 8))

    # Albero, crocette e sartie.
    m.add("BASE", "carbon", spar(1.60, MAST_TOP, 0.085, 0.13, MAST_Z))
    m.add("BASE", "matte", tinted(GREY, box((0.022, 16.2, 0.012), (0, 10.6, MAST_Z - 0.133))))
    tips = []
    for y, w in ((6.4, 1.15), (10.6, 0.98), (14.6, 0.72)):
        for s in (1, -1):
            tip = np.array((s * w, y + 0.05, MAST_Z - 0.42 * w))
            root = np.array((s * 0.06, y, MAST_Z - 0.02))
            ring = [[root + (tip - root) * f + np.array((0, 0.016 * math.sin(a) * (1 - 0.35 * f), (0.065 - 0.030 * f) * math.cos(a))) for a in np.linspace(0, 2 * math.pi, 13)] for f in np.linspace(0, 1, 5)]
            m.add("BASE", "carbon", grid(np.array(ring), flip=s < 0))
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
    m.add("DETAIL", "matte", tinted(BLACK, lathe(drum_profile, 0, deck_at(0, 5.55) + 0.05, 5.55, 22), lathe(drum_profile, 0, 1.50, BOW + 1.80, 22)))
    line = [(0.045, deck_at(0, 5.55) + 0.10, 5.55)] + [(x, deck_at(x, z) + 0.045, z) for x, z in ((0.30, 5.0), (0.86, 4.2), (1.62, 2.6), (1.90, 0.6), (1.95, -1.6), (1.88, -2.8))]
    m.add("DETAIL", "rope", tinted(BLUE, tube(line, 0.0052, 6, smooth=2)))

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
    m.add("BOOM", "matte", tinted(BLACK, block(0, -0.15, -4.62, 0.045), block(0, -0.15, -3.9, 0.04), box((0.15, 0.06, 0.10), (0, 0.0, -5.56), bevel=0.02)))
    m.add("BOOM", "rope", *[tinted(c, tube([(x, 0.06, -5.50), (x * 1.15, -0.02, -4.2 + 0.4 * i), (x * 1.05, -0.04, -2.0), (x, -0.05, -0.12)], 0.0065, 6, smooth=1)) for i, (x, c) in enumerate(((0.072, RED), (-0.072, BLUE), (0.074, GREEN)))])

    roof_detail(m); rigging(m); cockpit(m); deck_gear(m); stern_gear(m)

    # Testa d'albero: stazione del vento, segnavento, luce tricolore.
    m.add("DETAIL", "matte", tinted(BLACK, tube([(0, MAST_TOP, MAST_Z), (0, MAST_TOP + 0.05, MAST_Z + 0.25), (0, MAST_TOP + 0.07, MAST_Z + 0.75)], 0.008, 6, smooth=1), rod((0, MAST_TOP + 0.06, MAST_Z + 0.70), (0, MAST_TOP + 0.14, MAST_Z + 0.70), 0.006, 6)),
          tinted(BLACK, *[lathe([(0, -0.02), (0.022, -0.006), (0.022, 0.006), (0, 0.02)], 0.06 * math.cos(a), MAST_TOP + 0.05, MAST_Z + 0.72 + 0.06 * math.sin(a), 8) for a in (0, 2.09, 4.19)]),
          tinted(WHITE, lathe([(0, 0), (0.035, 0), (0.035, 0.07), (0, 0.08)], 0, MAST_TOP + 0.005, MAST_Z - 0.06, 12)))
    m.add("DETAIL", "accent", grid(np.array([[(0, MAST_TOP + 0.10, MAST_Z + 0.82), (0, MAST_TOP + 0.10, MAST_Z + 0.60)], [(0, MAST_TOP + 0.115, MAST_Z + 0.80), (0, MAST_TOP + 0.14, MAST_Z + 0.58)]])))
    # Drizze lungo l'albero.
    for i, (x, z, c) in enumerate(((0.05, 0.145, CREAM), (-0.05, 0.145, BLUE), (0.088, 0.05, RED), (-0.088, 0.05, GREEN))):
        m.add("DETAIL", "rope", tinted(c, tube([(x * 1.5, 2.0, MAST_Z + z), (x, 2.8, MAST_Z + z), (x * 0.8, 17.2, MAST_Z + z * 0.8)], 0.0055, 5)))

    for name, pose, hat in (("HELM", "helm", "berretto"), ("CREW", "pit", "zucchetto")):
        for node, faces in ((f"{name}_FAR", 700), (name, 10500)):
            m.node(node)
            for mesh, suit in sailor(pose, faces, hat=hat):
                m.add(node, "suit" if suit else "matte", mesh)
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
    """Pozzetto: verricelli neri, stopper, schermi, cime in uso e buttate, punti d'appoggio."""
    f = COCKPIT_FLOOR
    for x0, x1 in ((-1.24, -0.50), (-0.44, 0.44), (0.50, 1.24)):
        for z0, z1 in ((-5.95, -4.75) if abs(x0 + x1) > 0.2 else (-4.72, -4.70), (-4.62, -3.35), (-3.28, -2.10)):
            if z1 - z0 > 0.1:
                m.add("DETAIL", "nonskid", panel((z0, z1, lambda z, a=x0: a, lambda z, b=x1: b), lambda x, z: f))
    for s in (1, -1):
        inner, outer = lambda z: COCKPIT_HALF + 0.05, lambda z: half_beam(z) - 0.10
        for z0, z1 in ((-5.95, -4.72), (-4.62, -3.40), (-3.30, -2.10)):
            left, right = (inner, outer) if s > 0 else (lambda z: -outer(z), lambda z: -inner(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=14))
        for x, z, r, c in ((1.62, -3.05, 0.098, CREAM), (1.60, -4.22, 0.084, BLUE)):
            winch(m, s * x, deck_at(x, z) + 0.004, z, r, c, (s * 1.40, deck_at(1.40, z - 0.36) + 0.02, z - 0.38))
            # La coda passa il bordo e scende sul fondo, dove resta in una matassa.
            m.add("DETAIL", "rope", tinted(c, tube([(s * 1.40, deck_at(1.40, z - 0.36) + 0.02, z - 0.38), (s * 1.325, deck_at(1.33, z) + 0.012, z - 0.42), (s * 1.302, f + 0.26, z - 0.40), (s * 1.24, f + 0.012, z - 0.30), (s * 1.02, f + 0.010, z - 0.16)], 0.0062, 6, smooth=1)))
        m.add("DETAIL", "rope", pile(s * 0.98, f + 0.003, -3.00, 0.23, CREAM, 41 + s, 10), pile(s * 1.00, f + 0.003, -4.16, 0.20, BLUE, 51 + s, 8), pile(s * 0.58, f + 0.003, -2.42, 0.17, RED if s > 0 else GREEN, 61 + s, 8))
        # Scotta del fiocco: carrello, bozzello, verricello.
        y = lambda x, z: deck_at(x, z) + 0.035
        m.add("DETAIL", "rope", tinted(CREAM, tube([(s * 1.40, y(1.40, -0.3) + 0.03, -0.3), (s * 1.52, y(1.52, -1.2), -1.2), (s * 1.66, y(1.66, -2.2), -2.2), (s * 1.72, y(1.72, -2.85) + 0.02, -2.88), (s * 1.70, y(1.7, -3.0) + 0.045, -3.01)], 0.0065, 6, smooth=2)))
        m.add("DETAIL", "matte", tinted(BLACK, block(s * 1.73, deck_at(1.73, -2.55) + 0.05, -2.55, 0.04)))
        rail_track(m, s * 1.40, -1.10, 0.80, lambda x, z: deck_at(abs(x), z) + 0.004, -0.25)
        rail_track(m, s * 1.90, -4.55, -3.45, lambda x, z: deck_at(abs(x), z) + 0.004, -3.8, 0.038)
        arm, grip = winch_handle(s * 1.62, deck_at(1.62, -3.05) + 0.185, -3.05, 2.4 if s > 0 else 0.7)
        m.add("DETAIL", "anod", arm); m.add("DETAIL", "matte", grip)
        # Tasche a rete per le code, puntapiedi, doglia appesa.
        m.add("DETAIL", "matte", tinted((0.030, 0.034, 0.040), box((0.055, 0.27, 0.56), (s * 1.285, f + 0.31, -2.60), bevel=0.025), box((0.055, 0.23, 0.46), (s * 1.285, f + 0.30, -3.52), bevel=0.025)),
              tinted((0.11, 0.115, 0.12), box((0.05, 0.075, 1.9), (s * 0.47, f + 0.037, -4.25), bevel=0.015)))
        m.add("DETAIL", "rope", tinted(CREAM, coil(s * 1.235, f + 0.44, -2.60, 0.11, 5, axis="x", seed=9 + s)), tinted(YELLOW, coil(s * 1.240, f + 0.42, -3.50, 0.09, 4, axis="x", seed=19 + s)))
        # Maniglie sul cielo della tuga.
        m.add("DETAIL", "metal", tube([(s * 0.90, roof_y(0.90, -2.2) - 0.01, -2.2), (s * 0.90, roof_y(0.90, -2.2) + 0.07, -2.12), (s * 0.90, roof_y(0.90, -1.2) + 0.07, -1.2), (s * 0.88, roof_y(0.88, -1.1) - 0.01, -1.1)], 0.013, 8, smooth=2))
        # Piano manovre ai lati del tambuccio: batteria di stopper, verricello, cime che vengono dall'albero.
        winch(m, s * 0.56, roof_y(0.56, -2.40) + 0.004, -2.40, 0.070, RED if s > 0 else GREEN, (s * 0.92, roof_y(0.92, -2.50) + 0.03, -2.52))
        for i, c in enumerate((RED, BLUE, GREEN, CREAM, YELLOW)):
            x = 0.40 + i * 0.062
            clutch(m, s * x, roof_y(x, -1.95) - 0.002, -1.95, c)
            lead = [(s * x, roof_y(x, -1.95) + 0.026, -1.87)] + [(s * x, roof_y(x, z) + 0.016, z) for z in (-1.6, -0.9, -0.24)] + [(s * (0.15 + i * 0.040), roof_y(0.15 + i * 0.040, 0.28) + 0.022, 0.28), (s * (0.09 + i * 0.011), roof_y(0.12, 0.50) + 0.06, 0.52)]
            m.add("DETAIL", "rope", tinted(c, tube(lead, 0.0056, 6, smooth=1)))
            if i in (0, 2, 3):  # code lasche che cadono in pozzetto dal labbro della tuga
                m.add("DETAIL", "rope", tinted(c, tube([(s * x, roof_y(x, -2.03) + 0.026, -2.02), (s * (x + 0.02), roof_y(x + 0.02, -2.45) + 0.012, -2.45), (s * (x + 0.03), roof_y(x + 0.03, -2.70) + 0.014, -2.725), (s * (x + 0.05), roof_y(x + 0.03, -2.70) - 0.22 - 0.05 * i, -2.735)], 0.0056, 6, smooth=1)))
        m.add("DETAIL", "matte", tinted(BLACK, box((0.40, 0.035, 0.06), (s * 0.53, roof_y(0.53, -0.24) + 0.016, -0.24), bevel=0.01)))
    # Tambuccio: apertura, cornice, portello scorrevole.
    z = COCKPIT_Z - 0.030
    m.add("DETAIL", "matte", tinted((0.006, 0.007, 0.008), box((0.60, 0.74, 0.015), (0, f + 0.57, z))), tinted(BLACK, *[box((0.035, 0.80, 0.035), (s * 0.315, f + 0.57, z - 0.012), bevel=0.008) for s in (1, -1)], box((0.66, 0.04, 0.05), (0, f + 0.185, z - 0.014), bevel=0.008)))
    m.add("DETAIL", "glass", grid(np.array([[(x, roof_y(x, zz) + 0.018, zz) for x in np.linspace(-0.30, 0.30, 7)] for zz in np.linspace(-2.58, -1.35, 10)])))
    m.add("DETAIL", "matte", tinted(BLACK, *[tube([(s * 0.32, roof_y(0.32, zz) + 0.012, zz) for zz in np.linspace(-2.60, -0.9, 8)], 0.012, 6) for s in (1, -1)]))
    # Consolle con tre schermi rivolti a poppa (la faccia accesa è nel nodo DISPLAY).
    top = roof_y(0.0, -2.60)
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.285, 0.185, 0.04), (x, top + 0.115, -2.60), (-0.16, 0, 0), bevel=0.012) for x in (0.30, 0.0, -0.30)], *[rod((x, top, -2.58), (x, top + 0.05, -2.58), 0.014) for x in (0.30, 0.0, -0.30)]))
    matrix = trimesh.transformations.euler_matrix(-0.16, 0, 0); matrix[:3, 3] = (0, top + 0.115, -2.60)
    m.node("DISPLAY", matrix)
    m.add("DISPLAY", "glass", *[grid(np.array([[(x + w, h, -0.0215) for w in (0.128, -0.128)] for h in (-0.078, 0.078)]), flip=True) for x in (0.30, 0.0, -0.30)])
    # Trasto della randa: carrello, bozzelli doppi, manovre ai lati, strozzatore della scotta.
    track = [(x, f + 0.14 + 0.03 * (1 - x * x), -4.95 + 0.05 * (1 - (x / 1.3) ** 2)) for x in np.linspace(-1.31, 1.31, 17)]
    m.add("DETAIL", "matte", tinted(BLACK, tube(track, 0.024, 8)), *[block(d, f + 0.265, -4.91, 0.036) for d in (0.030, -0.030)])
    m.add("DETAIL", "anod", box((0.12, 0.05, 0.10), (0, f + 0.19, -4.91), bevel=0.012), *[box((0.08, 0.14, 0.10), (s * 1.27, f + 0.07, -4.94), bevel=0.015) for s in (1, -1)])
    m.add("DETAIL", "rope", *[tinted(RED if s > 0 else GREEN, tube([(s * 0.07, f + 0.185, -4.93), (s * 0.7, f + 0.165, -4.95), (s * 1.22, f + 0.125, -4.965)], 0.0052, 6), tube([(s * 1.26, f + 0.13, -4.88), (s * 1.28, f + 0.05, -4.70), (s * 1.22, f + 0.012, -4.55)], 0.0052, 6, smooth=1)) for s in (1, -1)])


def deck_gear(m: Model) -> None:
    """Coperta: antisdrucciolo, battagliole, pulpito, oblò, pannelli, vela di rispetto nel sacco."""
    roof_edge = lambda z: (curve(ROOF_HALF, z) + 0.10) if z < 2.8 else 0.035
    outer = lambda z: half_beam(z) - 0.11
    for s in (1, -1):
        for z0, z1, inner in ((-1.90, 0.40, roof_edge), (0.50, 2.45, roof_edge), (2.98, 3.82, lambda z: 0.40)):
            left, right = (inner, outer) if s > 0 else (lambda z: -outer(z), lambda z, a=inner: -a(z))
            m.add("DETAIL", "nonskid", panel((z0, z1, left, right), deck_at, n=22))
        lo, hi = (0.36, 0.82) if s > 0 else (-0.82, -0.36)
        m.add("DETAIL", "nonskid", panel((-1.05, 0.05, lambda z, a=lo: a, lambda z, b=hi: b), lambda x, z: roof_y(x, z) + 0.003, n=14))
        # Pulpito e balcone in tubo piegato.
        bx, by = edge(5.45, 0.03)
        arch = [(s * bx, by, 5.45), (s * bx, by + 0.52, 5.45), (s * (bx - 0.05), by + 0.64, 5.52), (s * 0.26, 2.06, BOW - 0.16), (s * 0.12, 2.08, BOW - 0.03), (0, 2.08, BOW - 0.01)]
        m.add("DETAIL", "metal", tube(arch, 0.0145, 9, smooth=2),
              tube([(s * 0.22, deck_at(0.22, 5.80), 5.80), (s * 0.22, 2.05, BOW - 0.18)], 0.013, 8), tube([(s * bx, by + 0.31, 5.45), (s * 0.22, by + 0.36, 5.86)], 0.010, 7))
        lamp = bend(arch)[13]; nav_light(m, s, abs(lamp[0]) + 0.02, lamp[1] + 0.06, lamp[2])
        px, py = edge(-5.98)
        m.add("DETAIL", "metal", tube([(s * px, py, -5.0), (s * px, py + 0.55, -5.02), (s * px, py + 0.63, -5.12), (s * px, py + 0.63, -5.88), (s * (px - 0.10), py + 0.63, -6.00), (s * (px - 0.46), py + 0.63, -6.00), (s * (px - 0.54), py + 0.55, -6.00), (s * (px - 0.54), py, -6.00)], 0.0145, 9, smooth=2),
              tube([(s * px, py + 0.32, -5.02), (s * px, py + 0.32, -5.90), (s * (px - 0.08), py + 0.32, -6.00), (s * (px - 0.54), py + 0.32, -6.00)], 0.011, 8, smooth=2), tube([(s * px, py, -5.92), (s * px, py + 0.62, -5.90)], 0.013, 8))
        # Nastri di sicurezza.
        lane = lambda z: max(0.50, half_beam(z) - 0.63)
        web = np.array([[(s * (lane(z) + w), deck_at(lane(z), z) + 0.010, z) for w in (-0.013, 0.013)] for z in np.linspace(-4.6, 4.5, 50)])
        m.add("DETAIL", "matte", tinted(YELLOW, grid(web, flip=s < 0)))
        for z in (-1.42, -0.42):
            solar_panel(m, (s * 1.76, deck_at(1.76, z) + 0.012, z), (0.38, 0.92), (3, 6), (0, 0, -s * 0.10))
        m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.07, 0), (0.07, 0.03), (0.10, 0.045), (0.095, 0.07), (0.05, 0.085), (0, 0.088)], s * 0.30, roof_y(0.30, 2.18), 2.18, 18)))
    guardrail(m, SHAPE, [-4.55, -3.1, -1.6, 0.0, 1.6, 3.1, 4.4], (-5.0, 5.45), height=0.62, wires=(0.5, 1.0), inset=0.05)
    hatch(m, 3.40, 0.62, 0.62, deck_at)
    # Fiocco di rispetto nel suo sacco, rizzato sottovento alla draglia di sinistra.
    m.add("DETAIL", "matte", bag([(x, deck_at(abs(x), z) + 0.13, z) for x, z in ((0.92, 3.80), (1.18, 3.20), (1.50, 2.20), (1.66, 1.15))], 0.155, STEEL, 5, 7))
    # Piede d'albero.
    y = roof_y(0, MAST_Z)
    m.add("DETAIL", "matte", tinted(BLACK, *[block(x, y + 0.07, MAST_Z - 0.12 + dz, 0.032, 1.2) for x, dz in ((0.16, 0), (-0.16, 0), (0.18, 0.12), (-0.18, 0.12))]))
    mast_step(m, y - 0.012, MAST_Z, 0.085, 0.13)
    for s in (1, -1):
        for z in (4.90, -5.15):
            cleat(m, s * edge(z, 0.11)[0], edge(z, 0.11)[1], z)
        x, y = edge(-5.0, 0.05)
        for dy in (0.30, 0.61):
            m.add("DETAIL", "rope", lashing((s * x, y + dy, -5.0), (s * (edge(-4.72, 0.05)[0] + 0.002), edge(-4.72, 0.05)[1] + dy, -4.72)))
    deck_padeyes(m, [(s * x, z) for s in (1, -1) for x, z in ((1.72, 1.2), (1.45, 2.35), (1.90, -0.95), (0.30, 5.15), (0.30, 3.05), (1.92, -2.35))], deck_at)
    # Attacco dello strallo e punto di mura della trinchetta.
    y = deck_at(0, 5.55)
    m.add("DETAIL", "metal", box((0.012, 0.13, 0.11), (0, y + 0.03, 5.55), bevel=0.004), box((0.09, 0.010, 0.20), (0, y + 0.005, 5.55), bevel=0.004), padeye(0, deck_at(0, 4.80), 4.80, 0.035))


def stern_gear(m: Model) -> None:
    """Poppa: uscita di sicurezza, zattera, antenne, salvagente, asta, idrogeneratore."""
    # Portello di emergenza nello specchio, obbligatorio per la classe.
    x, y, z = -0.66, 0.355, STERN
    m.add("DETAIL", "paint", tinted(BLACK, box((0.56, 0.36, 0.026), (x, y, z - 0.006), bevel=0.012)))
    m.add("DETAIL", "glass", box((0.46, 0.26, 0.012), (x, y, z - 0.020), bevel=0.005))
    m.add("DETAIL", "metal", *[rod((x + d, y + 0.185, z - 0.018), (x + d + 0.06, y + 0.185, z - 0.018), 0.010, 8) for d in (-0.20, 0.14)], *[box((0.05, 0.018, 0.016), (x + d, y - 0.150, z - 0.024), bevel=0.004) for d in (-0.15, 0.15)])
    for s in (1, -1):  # scarichi e golfari di rimorchio
        m.add("DETAIL", "metal", turned((s * 1.18, 0.42, z + 0.004), (s * 1.18, 0.42, z - 0.02), [(0, 0.030), (0.010, 0.030), (0.012, 0.022), (0.012, 0.017), (0.002, 0.017)], 14), box((0.05, 0.05, 0.010), (s * 1.90, 0.80, z - 0.004), bevel=0.003), tube([(s * 1.90 - 0.018, 0.80, z - 0.006), (s * 1.90 - 0.018, 0.80, z - 0.05), (s * 1.90 + 0.018, 0.80, z - 0.05), (s * 1.90 + 0.018, 0.80, z - 0.006)], 0.006, 7, smooth=1))
    f, (px, py) = COCKPIT_FLOOR, edge(-5.98)
    m.add("DETAIL", "matte", tinted((0.62, 0.63, 0.62), box((0.78, 0.28, 0.48), (0, f + 0.18, -5.62), bevel=0.06)))
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.04, 0.295, 0.495), (x, f + 0.18, -5.62), bevel=0.05) for x in (-0.22, 0.22)], box((0.86, 0.05, 0.56), (0, f + 0.03, -5.62), bevel=0.01)))
    m.add("DETAIL", "accent", box((0.26, 0.14, 0.008), (0, f + 0.19, -5.378), bevel=0.003))
    # Antenne satellitare, GPS e AIS sul balcone.
    m.add("DETAIL", "paint", tinted(WHITE, lathe([(0, 0), (0.105, 0), (0.122, 0.014), (0.128, 0.035), (0.128, 0.09), *[(0.128 * math.cos(t), 0.09 + 0.122 * math.sin(t)) for t in np.linspace(0.15, math.pi / 2, 9)]], px - 0.22, py + 0.67, -5.94, 28), lathe([(0, 0), (0.045, 0), (0.048, 0.02), (0.03, 0.05), (0, 0.056)], -(px - 0.30), py + 0.69, -5.98, 18)))
    m.add("DETAIL", "metal", rod((px - 0.22, py + 0.62, -5.95), (px - 0.22, py + 0.68, -5.95), 0.02), rod((-(px - 0.30), py + 0.62, -5.98), (-(px - 0.30), py + 0.70, -5.98), 0.014))
    m.add("DETAIL", "matte", tinted(WHITE, tube([(-(px - 0.42), py + 0.6, -6.0), (-(px - 0.42), py + 1.75, -6.02)], [0.012, 0.004], 7)))
    # Salvagente a ferro di cavallo e asta con bandierina.
    horseshoe(m, -(px + 0.055), py + 0.34, -5.45, 0.0, YELLOW)
    m.add("DETAIL", "matte", tinted(YELLOW, tube([(px + 0.04, py + 0.02, -5.60), (px + 0.04, py + 1.15, -5.72), (px + 0.04, py + 2.05, -5.82)], [0.028, 0.015, 0.008], 9)), tinted(BLACK, tube([(px + 0.04, py + 0.02, -5.60), (px + 0.04, py + 0.34, -5.634)], 0.042, 10)))
    flag = np.array([[(px + 0.04 + 0.02 * math.sin(i * 1.4), py + 1.95 - h, -5.83 - i * 0.055) for h in (0, 0.22)] for i in range(6)])
    m.add("DETAIL", "accent", grid(flag), grid(flag, flip=True))
    # Idrogeneratore sollevato sullo specchio di poppa, a dritta del timone.
    x, z = -1.80, STERN - 0.03
    m.add("DETAIL", "anod", box((0.15, 0.20, 0.03), (x, 0.80, z), bevel=0.008), *[box((0.02, 0.20, 0.14), (x + d, 0.82, z - 0.07), bevel=0.006) for d in (-0.055, 0.055)])
    m.add("DETAIL", "paint", tinted(WHITE, tube([(x, 0.84, z - 0.08), (x, 1.14, z - 0.22), (x, 1.50, z - 0.38)], [0.038, 0.034, 0.030], 12)))
    hub = np.array((x, 1.58, z - 0.36))
    m.add("DETAIL", "paint", tinted(WHITE, tube([hub + (0, -0.02, 0.16), hub + (0, 0.0, 0.08), hub, hub + (0, 0.02, -0.14)], [0.012, 0.045, 0.048, 0.020], 14, smooth=1)))
    for k in range(3):
        a = k * 2.094 + 0.4
        tip = np.array((math.cos(a), math.sin(a), 0)) * 0.15
        m.add("DETAIL", "matte", tinted(BLACK, tube([hub + (0, 0, 0.15), hub + (0, 0, 0.15) + tip * 0.5, hub + (0, 0, 0.16) + tip], [0.016, 0.022, 0.006], 6)))
    m.add("DETAIL", "paint", tinted(WHITE, box((0.06, 0.07, 0.05), (px - 0.48, py + 0.70, -6.0), bevel=0.012)))


def check(bounds: dict, triangles: int) -> dict[str, float]:
    """Controlla i limiti di stazza sul modello appena scritto."""
    low, high = np.min([b[0] for b in bounds.values()], 0), np.max([b[1] for b in bounds.values()], 0)
    hull_low, hull_high = bounds[("BASE", "hull")]
    size = hull_high - hull_low
    report = {"lunghezza": size[2], "baglio": size[0], "pescaggio": -low[1], "altezza": high[1], "bompresso": bounds[("BASE", "carbon")][1][2] - hull_high[2], "larghezza_2m": 2 * (half_beam(BOW - 2) + ROUND)}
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
