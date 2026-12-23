"""Ferramenta di coperta e attrezzatura, comune a tutte le barche. Il nodo TRIM raccoglie i pezzi minuti, che si disegnano solo da pochi metri."""
from __future__ import annotations

import math

import numpy as np
import trimesh

from boatkit import *  # noqa: F403


def turned(a, b, profile, sections: int = 10) -> trimesh.Trimesh:
    """Pezzo tornito lungo il segmento a-b: coppie (distanza da a in metri, raggio)."""
    a, b = np.array(a, float), np.array(b, float)
    d = (b - a) / np.linalg.norm(b - a)
    at = [s + i * 1e-4 for i, (s, _) in enumerate(profile)]
    pts, radii = [a + d * s for s in at], [r for _, r in profile]
    u = np.cross(d, [0, 0, 1.0] if abs(d[2]) < 0.9 else [1.0, 0, 0]); u /= np.linalg.norm(u)
    w, ang = np.cross(d, u), np.linspace(0, 2 * math.pi, sections + 1)
    return grid(np.array([[p + r * (math.cos(t) * u + math.sin(t) * w) for t in ang] for p, r in zip(pts, radii)]), flip=True)


def turnbuckle(a, b, k: float = 1.0) -> tuple[trimesh.Trimesh, trimesh.Trimesh]:
    """Arridatoio alla base di una sartia: forcella, viti, corpo e terminale; più la calza scura che lo protegge."""
    metal = turned(a, b, [(0, 0), (0, 0.013 * k), (0.045 * k, 0.013 * k), (0.045 * k, 0.007 * k), (0.085 * k, 0.007 * k), (0.085 * k, 0.0145 * k), (0.225 * k, 0.0145 * k), (0.225 * k, 0.007 * k),
                          (0.27 * k, 0.007 * k), (0.27 * k, 0.0125 * k), (0.37 * k, 0.0105 * k), (0.38 * k, 0.005 * k)])
    pin = np.array(a, float) + (np.array(b, float) - np.array(a, float)) / np.linalg.norm(np.array(b, float) - np.array(a, float)) * 0.022 * k
    cover = turned(a, b, [(0.12 * k, 0.0150 * k), (0.12 * k, 0.0175 * k), (0.19 * k, 0.0175 * k), (0.19 * k, 0.0150 * k)])
    return merge([metal, rod(pin - (0, 0, 0.022 * k), pin + (0, 0, 0.022 * k), 0.0065 * k, 8)]), cover


def chainplate(m, x, y, z, lean: float = 0.0) -> None:
    """Landa: piastra che esce dalla coperta con la sua flangia avvitata."""
    m.add("TRIM", "carbon", box((0.13, 0.014, 0.24), (x, y + 0.006, z), bevel=0.006))
    m.add("TRIM", "metal", *[box((0.010, 0.085, 0.062), (x + d, y + 0.045, z), (0, 0, lean), bevel=0.004) for d in (-0.016, 0.016)],
          *[lathe([(0, 0), (0.0085, 0), (0.0075, 0.005), (0, 0.006)], x + dx, y + 0.013, z + dz, 8) for dx in (-0.045, 0.045) for dz in (-0.09, 0.0, 0.09)])


def shroud_base(m, x, y, z, up, k: float = 1.0) -> None:
    """Landa con i due arridatoi, verticale e diagonale."""
    chainplate(m, x, y, z)
    metal, cover = turnbuckle((x, y + 0.055, z), up, k)
    m.add("TRIM", "metal", metal); m.add("TRIM", "matte", tinted(BLACK, cover))


def spreader_root(m, y, z, rx, rz) -> None:
    """Attacco delle crocette: fascia in carbonio, piastra e testa della sartia diagonale."""
    ring = lambda k, h: [(rx * k * math.cos(a), y + h, z + rz * k * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 21)]
    m.add("TRIM", "carbon", grid(np.array([ring(1.0, -0.13), ring(1.07, -0.11), ring(1.09, 0.0), ring(1.07, 0.09), ring(1.0, 0.11)])))
    for s in (1, -1):
        m.add("TRIM", "carbon", turned((s * rx * 0.85, y, z - 0.02), (s * (rx + 0.16), y, z - 0.09), [(0, 0.055), (0.10, 0.040), (0.17, 0.028)], 12))
        m.add("TRIM", "metal", box((0.006, 0.11, 0.045), (s * rx * 1.08, y - 0.13, z - 0.01), bevel=0.002), rod((s * rx * 0.95, y - 0.10, z - 0.01), (s * rx * 1.2, y - 0.10, z - 0.01), 0.007, 8))


def spreader_tip(m, tip) -> None:
    """Punta della crocetta: forcella e cuffia che protegge le vele."""
    t = np.array(tip, float)
    m.add("TRIM", "matte", tinted(DARK, turned(t - (0, 0.045, 0), t + (0, 0.06, 0), [(0, 0.008), (0.006, 0.020), (0.05, 0.026), (0.095, 0.020), (0.105, 0.008)], 10)))


def halyard_exits(m, z, rx, rz, heights) -> None:
    """Uscite delle drizze: feritoie con cornice in acciaio sui fianchi dell'albero."""
    for i, y in enumerate(heights):
        s = 1 if i % 2 else -1
        x, dz = s * rx * 0.93, rz * 0.36
        m.add("TRIM", "metal", box((0.010, 0.21, 0.044), (x + s * 0.003, y, z + dz), (0, -s * 0.55, 0), bevel=0.004))
        m.add("TRIM", "matte", tinted((0.004, 0.004, 0.005), box((0.012, 0.15, 0.022), (x + s * 0.004, y, z + dz), (0, -s * 0.55, 0))))


def gooseneck(m, y, z, vang_y=None) -> None:
    """Trozza: piastra all'albero, forcella e perno; sotto, l'attacco del vang. `z` è la faccia di poppa dell'albero."""
    m.add("TRIM", "metal", box((0.085, 0.24, 0.012), (0, y, z - 0.004), bevel=0.004), *[box((0.012, 0.075, 0.075), (0, y + d, z - 0.035), (0, 0, math.pi / 2), bevel=0.004) for d in (-0.045, 0.045)],
          rod((0, y - 0.075, z - 0.045), (0, y + 0.075, z - 0.045), 0.012, 10))
    if vang_y is not None:
        m.add("TRIM", "metal", box((0.075, 0.15, 0.012), (0, vang_y, z - 0.004), bevel=0.004), *[box((0.010, 0.06, 0.075), (d, vang_y, z - 0.035), bevel=0.004) for d in (-0.028, 0.028)], rod((-0.042, vang_y, z - 0.045), (0.042, vang_y, z - 0.045), 0.009, 8))


def mast_step(m, y, z, rx, rz) -> None:
    """Mastra: anello, cuffia a pieghe e tiranti verso la coperta."""
    ring = lambda k, h: [((rx + k) * math.cos(a), y + h, z + (rz + k) * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)]
    m.add("TRIM", "metal", grid(np.array([ring(0.085, 0.0), ring(0.085, 0.022), ring(0.03, 0.022)])))
    m.add("TRIM", "matte", tinted(DARK, grid(np.array([ring(0.062, 0.020), ring(0.055, 0.045), ring(0.060, 0.062), ring(0.040, 0.085), ring(0.045, 0.10), ring(0.022, 0.12), ring(0.002, 0.15)]))),
          tinted(GREY, grid(np.array([ring(0.003, 0.130), ring(0.007, 0.132), ring(0.007, 0.146), ring(0.003, 0.148)]))))
    for a in np.linspace(0, 2 * math.pi, 9)[:-1]:
        m.add("TRIM", "metal", lathe([(0, 0), (0.010, 0), (0.009, 0.008), (0, 0.009)], (rx + 0.070) * math.cos(a), y + 0.021, z + (rz + 0.070) * math.sin(a), 8))


def strop(z, hw, hh, color=CREAM, turns: int = 4, y: float = 0.0) -> trimesh.Trimesh:
    """Fasce di dyneema strette attorno al boma."""
    loops = []
    for i in range(turns):
        dz = (i - (turns - 1) / 2) * 0.0125
        loops.append(tube([((hw + 0.006) * math.cos(a), y + (hh + 0.006) * math.sin(a), z + dz) for a in np.linspace(0, 2 * math.pi, 23)[:-1]], 0.0062, 5, closed=True))
    return tinted(color, *loops)


def rail_track(m, x, z0, z1, y_at, car_z, r=0.045) -> None:
    """Rotaia con fori, fermi e carrello col suo bozzello."""
    zs = np.linspace(z0, z1, max(3, int(abs(z1 - z0) / 0.3) + 1))
    base = [[(x + w, y_at(x, z) + h, z) for w, h in ((-0.019, 0.0), (-0.019, 0.016), (-0.013, 0.022), (0.013, 0.022), (0.019, 0.016), (0.019, 0.0))] for z in zs]
    m.add("DETAIL", "matte", tinted(BLACK, grid(np.array(base))))
    m.add("TRIM", "metal", *[lathe([(0, 0), (0.0058, 0), (0.0058, 0.0008), (0, 0.0012)], x, y_at(x, z) + 0.0225, z, 8) for z in np.arange(z0 + 0.05, z1, 0.10)],
          *[box((0.050, 0.030, 0.035), (x, y_at(x, z) + 0.020, z), bevel=0.006) for z in (z0, z1)])
    y = y_at(x, car_z)
    m.add("TRIM", "metal", box((0.062, 0.026, 0.135), (x, y + 0.036, car_z), bevel=0.008), rod((x - 0.024, y + 0.085, car_z), (x + 0.024, y + 0.085, car_z), 0.007, 8), *[box((0.006, 0.075, 0.032), (x + d, y + 0.078, car_z), bevel=0.002) for d in (-0.020, 0.020)])
    m.add("TRIM", "matte", tinted(BLACK, block(x, y + 0.092, car_z, r)), tinted(RED, rod((x, y + 0.048, car_z + 0.045), (x, y + 0.066, car_z + 0.045), 0.008, 8)))


def frame(path, r=0.007, color=BLACK) -> trimesh.Trimesh:
    """Guarnizione lungo un contorno chiuso."""
    return tinted(color, tube(path, r, 6, closed=True))


def hatch(m, z, w, l, y_at) -> None:
    """Oblò di coperta: battuta stampata, telaio in alluminio, vetro fumé, cerniere e maniglie."""
    y = y_at(0, z)
    m.add("DETAIL", "deck", box((w + 0.11, 0.030, l + 0.11), (0, y + 0.004, z), bevel=0.014))
    m.add("DETAIL", "metal", *[box((w, 0.026, 0.030), (0, y + 0.030, z + s * (l / 2 - 0.015)), bevel=0.007) for s in (1, -1)], *[box((0.030, 0.026, l), (s * (w / 2 - 0.015), y + 0.030, z), bevel=0.007) for s in (1, -1)])
    m.add("DETAIL", "matte", tinted(BLACK, *[box((w - 0.052, 0.012, 0.008), (0, y + 0.036, z + s * (l / 2 - 0.034))) for s in (1, -1)], *[box((0.008, 0.012, l - 0.052), (s * (w / 2 - 0.034), y + 0.036, z)) for s in (1, -1)]))
    m.add("DETAIL", "glass", box((w - 0.075, 0.012, l - 0.075), (0, y + 0.034, z), bevel=0.004))
    m.add("DETAIL", "metal", *[rod((s * w * 0.30 - 0.035, y + 0.036, z + l / 2 + 0.008), (s * w * 0.30 + 0.035, y + 0.036, z + l / 2 + 0.008), 0.011, 8) for s in (1, -1)])
    m.add("DETAIL", "matte", tinted(BLACK, *[box((0.075, 0.014, 0.020), (s * w * 0.28, y + 0.048, z - l / 2 + 0.075), bevel=0.005) for s in (1, -1)], *[lathe([(0, 0), (0.014, 0), (0.012, 0.010), (0, 0.011)], s * w * 0.28, y + 0.040, z - l / 2 + 0.075, 10) for s in (1, -1)]))


def winch_handle(x, y, z, angle, k: float = 1.0) -> tuple[trimesh.Trimesh, trimesh.Trimesh]:
    """Maniglia del verricello: braccio in lega e impugnatura girevole."""
    c, s = math.cos(angle), math.sin(angle)
    end = np.array((x + 0.25 * k * c, y + 0.012, z + 0.25 * k * s))
    arm = turned((x, y, z), end, [(0, 0), (0, 0.020), (0.03, 0.020), (0.05, 0.012), (0.235 * k, 0.010), (0.25 * k, 0.014), (0.252 * k, 0)], 8)
    return arm, tinted(BLACK, lathe([(0, 0), (0.017, 0.0), (0.020, 0.02), (0.017, 0.055), (0.020, 0.095), (0.012, 0.112), (0, 0.114)], *end, 12))


def cleat(m, x, y, z) -> None:
    """Galloccia di ormeggio."""
    m.add("DETAIL", "metal", tube([(x, y + 0.042, z - 0.13), (x, y + 0.050, z - 0.05), (x, y + 0.050, z + 0.05), (x, y + 0.042, z + 0.13)], [0.006, 0.013, 0.013, 0.006], 9, smooth=1),
          *[turned((x, y, z + d), (x, y + 0.05, z + d), [(0, 0.020), (0.008, 0.018), (0.012, 0.010), (0.045, 0.011)], 10) for d in (-0.035, 0.035)])


def stanchion(m, x, y, z, s, height=0.62, r=0.0135) -> None:
    """Candeliere: basetta avvitata, tubo, passacavi e cappuccio."""
    top = (s * (x + 0.012), y + height, z)
    m.add("DETAIL", "metal", tube([(s * x, y, z), top], [r, r * 0.86], 8))
    m.add("TRIM", "metal", box((0.085, 0.010, 0.085), (s * x, y + 0.004, z), bevel=0.004),
          lathe([(0.030, 0.008), (0.021, 0.018), (0.0195, 0.085), (0.0165, 0.090)], s * x, y, z, 12), *[lathe([(0, 0), (0.0065, 0), (0.005, 0.005), (0, 0.006)], s * x + dx, y + 0.008, z + dz, 6) for dx in (-0.031, 0.031) for dz in (-0.031, 0.031)])
    m.add("TRIM", "matte", tinted(BLACK, turned((top[0], y + height - 0.012, z), (top[0], y + height + 0.03, z), [(0, 0.0145), (0.016, 0.0155), (0.022, 0.011), (0.025, 0)], 9), turned((s * (x + 0.006), y + height / 2 - 0.012, z), (s * (x + 0.006), y + height / 2 + 0.03, z), [(0, 0.0128), (0.003, 0.0165), (0.021, 0.0165), (0.024, 0.0128)], 9)))


def lashing(a, b, color=CREAM, turns=3) -> trimesh.Trimesh:
    """Legatura fra draglia e pulpito: più giri di sagola sottile."""
    a, b = np.array(a, float), np.array(b, float)
    return tinted(color, *[rod(a + (0, d, 0), b + (0, d * 0.6, 0), 0.0032, 5) for d in np.linspace(-0.012, 0.012, turns)], turned(b - (b - a) * 0.2, b, [(0, 0.005), (0.02, 0.011), (0.05, 0.011), (0.06, 0.005)], 7))


def nav_light(m, s, x, y, z) -> None:
    """Fanale di via piccolo: guscio scuro, vetro colorato e staffa sul pulpito."""
    m.add("DETAIL", "matte", tinted(BLACK, box((0.030, 0.062, 0.050), (s * (x - 0.012), y, z), bevel=0.008), box((0.050, 0.008, 0.052), (s * x, y + 0.031, z), bevel=0.003), box((0.050, 0.008, 0.052), (s * x, y - 0.031, z), bevel=0.003), rod((s * (x - 0.02), y - 0.07, z), (s * (x - 0.02), y - 0.02, z), 0.009, 8)))
    m.add("DETAIL", "port" if s > 0 else "starboard", turned((s * (x + 0.006), y - 0.027, z), (s * (x + 0.006), y + 0.027, z), [(0, 0), (0, 0.021), (0.054, 0.021), (0.054, 0)], 12))


def on_side(shape, y: float, z: float) -> tuple[float, float]:
    """Punto del fianco alla quota y: distanza dall'asse e inclinazione verso prua, in radianti."""
    def half(at):
        p = np.vstack(shape.section(at)); return float(np.interp(y, p[:, 1], p[:, 0]))
    return half(z), math.atan2(half(z - 0.05) - half(z + 0.05), 0.1)


def side_plate(m, shape, s, y, z, toward, k=0.7) -> tuple[float, float, float]:
    """Landa avvitata sul fianco per una sartiola del bompresso; restituisce il punto d'attacco."""
    x, yaw = on_side(shape, y, z)
    at = (s * (x + 0.012), y, z)
    m.add("TRIM", "metal", box((0.012, 0.075, 0.17), (s * (x + 0.004), y, z), (0, -s * yaw, 0), bevel=0.004), *[turned((s * (x + 0.006 - d * math.tan(yaw)), y, z + d), (s * (x + 0.02 - d * math.tan(yaw)), y, z + d), [(0, 0.009), (0.008, 0.008), (0.010, 0)], 8) for d in (-0.055, 0.0, 0.055)],
          turnbuckle(at, toward, k)[0])
    return at


def deck_padeyes(m, spots, y_at) -> None:
    for x, z in spots:
        y = y_at(abs(x), z)
        m.add("TRIM", "metal", box((0.034, 0.007, 0.082), (x, y + 0.003, z), bevel=0.003), padeye(x, y + 0.004, z, 0.026))


def transom_trim(shape, color=WHITE, r=0.011) -> trimesh.Trimesh:
    """Bordo stondato dove lo specchio di poppa incontra fianchi e coperta."""
    p = np.vstack(shape.section(shape.stern)); z = shape.stern + 0.002
    low = [(x, y, z) for x, y in p[::2]]
    c, floor = shape.cockpit_half, shape.cockpit_floor
    top = [(x, shape.deck_at(x, shape.stern), z) for x in np.linspace(p[-1][0], c, 7)] + [(c, floor, z), (0.0, floor, z)]
    half = low + top[1:]
    return tinted(color, *[tube([(s * x, y, zz) for x, y, zz in half], r, 6) for s in (1, -1)])


def clutch(m, x, y, z, color=GREY, yaw: float = 0.0, node="DETAIL") -> None:
    """Stopper: corpo nero smussato, leva tonda col filetto del colore della cima."""
    put = lambda tint, mesh: tinted(tint, placed(mesh, (x, y, z), (0, yaw, 0)))
    m.add(node, "matte", put(BLACK, box((0.034, 0.052, 0.150), (0, 0.026, 0), bevel=0.010)), put(BLACK, box((0.040, 0.030, 0.050), (0, 0.030, -0.052), bevel=0.008)),
          put((0.05, 0.053, 0.058), tube([(0, 0.052, 0.050), (0, 0.068, 0.028), (0, 0.072, -0.035), (0, 0.060, -0.070)], [0.010, 0.0145, 0.0150, 0.011], 9, smooth=1)),
          put(color, box((0.017, 0.004, 0.052), (0, 0.0865, 0.0), bevel=0.0015)))


def bag(path, r, color=STEEL, straps=3, seed=0, strap_color=BLACK) -> trimesh.Trimesh:
    """Vela nel suo sacco lungo, stretta dalle legature: la tela gonfia fra una e l'altra e fa pieghe."""
    p = np.array(path, float)
    for _ in range(2):
        a, b = p[:-1], p[1:]; q = np.empty((2 * len(a), 3)); q[0::2] = a * 0.75 + b * 0.25; q[1::2] = a * 0.25 + b * 0.75; p = np.vstack([p[:1], q, p[-1:]])
    at = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; n = max(26, int(at[-1] / 0.07)); s = np.linspace(0, at[-1], n)
    p = np.stack([np.interp(s, at, p[:, k]) for k in range(3)], 1); u = s / at[-1]
    pinch = 1 - 0.26 * np.exp(-((((u * straps) % 1) - 0.5) / 0.09) ** 2); ends = np.clip(np.minimum(u, 1 - u) / 0.045, 0.12, 1) ** 0.5
    d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]; side = np.cross(d, (0, 1.0, 0)); side /= np.linalg.norm(side, axis=1)[:, None]; up = np.cross(side, d)
    ang, rnd = np.linspace(0, 2 * math.pi, 25), np.random.default_rng(seed); ph = rnd.uniform(0, 6.28, 6)
    rows = []
    for i in range(n):
        crease = 1 + 0.045 * np.sin(5 * ang + ph[0] + 9 * u[i] * straps) + 0.03 * np.sin(9 * ang + ph[1] - 23 * u[i] * straps) + 0.025 * np.sin(3 * ang + ph[2] + 31 * u[i])
        k = r * pinch[i] * ends[i] * crease; rows.append(p[i] + (k * np.cos(ang) * 1.18)[:, None] * side[i] + (k * np.sin(ang) * 0.80)[:, None] * up[i])
    body = tinted(color, grid(np.array(rows))); bands = []
    for j in range(straps):
        i = min(n - 2, max(1, int(round((j + 0.5) / straps * (n - 1))))); ring = rows[i] + (rows[i] - p[i]) * 0.03
        bands.append(tinted(strap_color, grid(np.array([ring[:] + d[i] * w for w in (-0.014, 0.014)]))))
    return merge([body, *bands])


def solar_panel(m, center, size, cells, tilt=(0, 0, 0), node="DETAIL") -> None:
    """Pannello solare con cornice e celle. `size`: larghezza e lunghezza."""
    w, l = size; put = lambda mesh: placed(mesh, center, tilt)
    m.add(node, "paint", tinted(GREY, put(box((w, 0.014, l), (0, 0, 0), bevel=0.005))))
    nx, nz = cells; cw, cl = (w - 0.03) / nx, (l - 0.03) / nz
    m.add(node, "solar", *[put(box((cw - 0.006, 0.004, cl - 0.006), ((i - (nx - 1) / 2) * cw, 0.0088, (k - (nz - 1) / 2) * cl))) for i in range(nx) for k in range(nz)])


def horseshoe(m, x, y, z, yaw=0.0, color=FLUO) -> None:
    """Salvagente a ferro di cavallo nella sua custodia, appeso al balcone, con la sagola."""
    a = np.linspace(math.radians(-55), math.radians(235), 22); r = trimesh.transformations.rotation_matrix(yaw, [0, 1, 0])
    path = np.stack([np.zeros(22), 0.21 * np.sin(a), 0.19 * np.cos(a)], 1) @ r[:3, :3].T + (x, y, z)
    m.add("DETAIL", "matte", tinted(color, tube(path, 0.056, 12)), *[tinted(WHITE, tube(path[i:i + 3], 0.0575, 12)) for i in (4, 15)])


def guardrail(m, shape, posts, ends, height=0.62, wires=(0.5, 1.0), inset=0.07, radius=0.0135) -> None:
    """Candelieri e draglie sui due lati. `ends`: quote z dei due estremi, dove le draglie si legano ai pulpiti."""
    for s in (1, -1):
        tops = [(s * shape.edge(ends[0], inset)[0], shape.edge(ends[0], inset)[1], ends[0])]
        for z in posts:
            x, y = shape.edge(z, inset); stanchion(m, x, y, z, s, height, radius); tops.append((s * (x + 0.006), y, z))
        x, y = shape.edge(ends[1], inset); tops.append((s * x, y, ends[1]))
        for k in wires:
            m.add("DETAIL", "wire", tube([(x, y + height * k - 0.01, z) for x, y, z in tops], 0.0042, 5))


def outline(points, r=0.008, color=BLACK) -> trimesh.Trimesh:
    return tinted(color, tube(points, r, 6, closed=True))
