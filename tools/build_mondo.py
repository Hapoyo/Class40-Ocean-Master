#!/usr/bin/env python3
"""Genera src/assets/mondo.bin: coste, laghi, nomi dei mari e porti per il globo del gioco.

Dati Natural Earth (pubblico dominio), scala 1:10 e 1:50 milioni. Le terre sono tagliate in riquadri, così ogni pezzo sta
tutto da una parte del globo e si può disegnare senza aprirlo sull'orizzonte. Ci sono tre misure: da lontano, da mezza
distanza e da vicino. Quella da vicino serve anche al gioco, per sapere dove c'è acqua di sicuro.
Uso:  pip install shapely numpy  &&  python tools/build_mondo.py [cartella con i geojson]
Se la cartella manca i file si scaricano da github.com/nvkelso/natural-earth-vector.

Formato (tutto dentro un gzip): "MND2", poi intero a 32 bit con la lunghezza e JSON { seas, lakes, places, groups, sea },
poi i pezzi (numeri a lunghezza variabile, differenze dal punto prima) e la griglia dei mari (valore, ripetizioni).
`groups` dice di ogni gruppo quanti pezzi ha, in quanti passi è diviso un grado, quanto è largo un riquadro e quanti byte occupa:
il gioco legge un gruppo solo quando gli serve.
"""
from __future__ import annotations

import gzip
import json
import struct
import sys
import urllib.request
from pathlib import Path

import numpy as np
from shapely import STRtree, contains_xy, prepare
from shapely.geometry import LineString, Polygon, box, shape
from shapely.validation import make_valid

SOURCE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
COARSE, MIDDLE, FINE, LAKE = 0, 1, 2, 3  # da lontano, da mezza distanza, da vicino, laghi
UNIT = [100, 100, 300, 400]              # passi per grado di ogni gruppo
CELL = [30, 30, 15, 360]                 # gradi per riquadro: i laghi restano interi
SEA = 0.5                                # gradi per cella nella griglia dei nomi

# Posti di mare scelti a mano: nome, latitudine, longitudine, importanza (1 si vede da lontano, 3 solo da vicino).
PLACES = [
    ('Ventotene', 40.797, 13.430, 1), ('Ponza', 40.895, 12.965, 2), ('Capri', 40.551, 14.243, 2), ('Ischia', 40.738, 13.948, 2), ('Procida', 40.757, 14.020, 3),
    ('Gaeta', 41.213, 13.572, 3), ('Anzio', 41.447, 12.628, 3), ('Portoferraio', 42.815, 10.332, 2), ('Isola del Giglio', 42.360, 10.920, 3), ('Giannutri', 42.253, 11.100, 3),
    ('Capraia', 43.050, 9.840, 3), ('Porto Santo Stefano', 42.436, 11.120, 3), ('Portofino', 44.303, 9.210, 3), ('Sanremo', 43.817, 7.777, 3), ('Porto Cervo', 41.136, 9.536, 2),
    ('La Maddalena', 41.214, 9.408, 3), ('Alghero', 40.558, 8.313, 3), ('Carloforte', 39.145, 8.306, 3), ('Stromboli', 38.802, 15.235, 2), ('Lipari', 38.467, 14.955, 3),
    ('Favignana', 37.930, 12.330, 3), ('Ustica', 38.710, 13.190, 3), ('Pantelleria', 36.830, 11.945, 2), ('Lampedusa', 35.500, 12.610, 2), ('Siracusa', 37.060, 15.290, 3),
    ('Isole Tremiti', 42.120, 15.500, 3), ('Otranto', 40.146, 18.490, 3), ('Santa Maria di Leuca', 39.797, 18.360, 3), ('Taormina', 37.852, 15.292, 3), ('Riva del Garda', 45.880, 10.845, 3),
    ('Bonifacio', 41.387, 9.157, 3), ('Porquerolles', 43.000, 6.200, 3), ('Saint-Tropez', 43.273, 6.640, 3), ('Mahón', 39.890, 4.265, 3), ('Ibiza', 38.907, 1.430, 3),
    ('Corfù', 39.620, 19.920, 3), ('Itaca', 38.365, 20.720, 3), ('Mykonos', 37.450, 25.330, 3), ('Santorini', 36.420, 25.430, 2), ('Rodi', 36.450, 28.225, 3), ('Bodrum', 37.034, 27.430, 3),
    ('Dubrovnik', 42.640, 18.110, 3), ('Lissa', 43.060, 16.185, 3), ('Lesina', 43.172, 16.440, 3), ('Lorient', 47.730, -3.365, 2), ('La Trinité-sur-Mer', 47.585, -3.027, 3),
    ('Les Sables-d’Olonne', 46.490, -1.795, 1), ('Saint-Malo', 48.650, -2.020, 2), ('Concarneau', 47.870, -3.920, 3), ('Cowes', 50.765, -1.300, 2), ('Falmouth', 50.150, -5.060, 3),
    ('Fastnet', 51.389, -9.603, 1), ('Kinsale', 51.700, -8.520, 3), ('Cascais', 38.692, -9.420, 3), ('Horta', 38.530, -28.630, 1), ('Lanzarote', 28.960, -13.550, 3), ('Mindelo', 16.890, -24.985, 1),
    ('Kiel', 54.330, 10.150, 3), ('Skagen', 57.720, 10.590, 3), ('Marstrand', 57.887, 11.580, 3), ('Lofoten', 68.230, 14.570, 1), ('Jan Mayen', 70.980, -8.500, 2),
    ('Pointe-à-Pitre', 16.240, -61.530, 2), ('Antigua', 17.007, -61.765, 3), ('Saint-Barthélemy', 17.900, -62.850, 3), ('Bermuda', 32.300, -64.780, 1), ('Newport', 41.490, -71.315, 1),
    ('Marblehead', 42.500, -70.850, 3), ('Annapolis', 38.978, -76.484, 3), ('Key West', 24.555, -81.800, 2), ('Galápagos', -0.742, -90.310, 1), ('Itajaí', -26.900, -48.650, 2),
    ('Ushuaia', -54.807, -68.305, 1), ('Capo Horn', -55.980, -67.270, 1), ('Falkland', -51.692, -57.860, 1), ('Georgia del Sud', -54.280, -36.500, 1), ('Tristan da Cunha', -37.067, -12.312, 1),
    ('Sant’Elena', -15.925, -5.718, 1), ('Fernando de Noronha', -3.840, -32.410, 2), ('Zanzibar', -6.160, 39.190, 2), ('Seychelles', -4.620, 55.455, 1), ('Kerguelen', -49.350, 70.215, 1),
    ('Maldive', 4.175, 73.510, 1), ('Phuket', 7.880, 98.390, 2), ('Fremantle', -32.056, 115.740, 2), ('Capo Leeuwin', -34.375, 115.136, 2), ('Hamilton Island', -20.350, 148.955, 3),
    ('Hobart', -42.880, 147.330, 1), ('Bay of Islands', -35.250, 174.120, 3), ('Bora Bora', -16.500, -151.745, 1), ('Isola di Pasqua', -27.120, -109.360, 1), ('Punto Nemo', -48.877, -123.393, 1),
    ('Capo di Buona Speranza', -34.357, 18.474, 2), ('Capo Finisterre', 42.880, -9.270, 3), ('Hiva Oa', -9.800, -139.030, 2), ('Pitcairn', -25.067, -130.100, 2), ('Clipperton', 10.300, -109.217, 3),
]
# Laghi da vela più piccoli di 900 chilometri quadrati, col nome che si usa. Il primo elenco è nel file dei laghi del mondo, che scambia
# due nomi: il suo lago di Como è il Maggiore e il suo Bracciano è quello di Bolsena. Il secondo è nel file dei laghi europei.
LAKES = {'Balaton': 'Balaton', 'Lemano': 'Lemano', 'Tahoe': 'Tahoe', 'Costanza': 'di Costanza', 'Garda': 'di Garda', 'Como': 'Maggiore', 'Bracciano': 'di Bolsena'}
EUROPE = {'Como': 'di Como', 'Neuchâtel': 'di Neuchâtel', 'Neusiedl': 'di Neusiedl', 'dei Quattro Cantoni': 'dei Quattro Cantoni', 'Trasimeno': 'Trasimeno', 'Zurigo': 'di Zurigo', 'Chiemsee': 'Chiemsee',
          "d'Iseo": 'd’Iseo', 'Starnberg': 'di Starnberg', 'Bracciano': 'di Bracciano', 'Lugano': 'di Lugano', 'Ammersee': 'Ammersee', 'Thun': 'di Thun', 'Attersee': 'Attersee', 'Bourget': 'del Bourget', 'Annecy': 'di Annecy'}
CASPIAN = 'mar Caspio'        # nelle terre è un buco, qui diventa un lago


def read(folder: Path, name: str):
    path = folder / f'{name}.geojson'
    if not path.exists():
        folder.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(f'{SOURCE}{name}.geojson', path)
    return [f for f in json.loads(path.read_text('utf8'))['features'] if f['geometry']]


def rings(geometry):
    g = geometry if geometry.is_valid else make_valid(geometry)
    return [p for p in getattr(g, 'geoms', [g]) if isinstance(p, Polygon)] if g.geom_type != 'Polygon' else [g]


def polygons(features):
    return [p for f in features for p in rings(shape(f['geometry']))]


def area(p):
    """Chilometri quadrati."""
    return p.area * np.cos(np.radians(p.centroid.y)) * 111.2 ** 2


def pieces(p, side):
    """Il poligono tagliato in riquadri di `side` gradi, senza buchi: i laghi si disegnano sopra."""
    x0, y0, x1, y1 = p.bounds
    for i in range(int(np.floor(x0 / side)), int(np.floor((x1 - 1e-9) / side)) + 1):
        for j in range(int(np.floor(y0 / side)), int(np.floor((y1 - 1e-9) / side)) + 1):
            cell = box(i * side, j * side, (i + 1) * side, (j + 1) * side)
            part = p if cell.contains(p) else p.intersection(cell)
            for q in rings(part) if not part.is_empty and part.geom_type in ('Polygon', 'MultiPolygon', 'GeometryCollection') else []:
                yield q


def trimmed(p, side):
    """Costa da vicino: mezzo chilometro di tolleranza, un po' di più fra i ghiacci. I punti sul bordo del riquadro restano, così due pezzi combaciano."""
    x, y = p.centroid.x, p.centroid.y
    far = 0.015 if y > 72 or y < -60 or (y > 66 and not 5 < x < 32) else min(0.006, 0.003 * area(p) ** 0.5)
    ring = list(p.exterior.coords)[:-1]
    edge = [i for i, (a, b) in enumerate(ring) if a % side == 0 or b % side == 0]
    if not edge:
        return rings(p.simplify(far))
    ring, edge, out = ring[edge[0]:] + ring[:edge[0]], [i - edge[0] for i in edge] + [len(ring)], []
    ring.append(ring[0])
    for a, b in zip(edge, edge[1:]):
        out += list(LineString(ring[a:b + 1]).simplify(far).coords)[:-1] if b - a > 1 else [ring[a]]
    return [Polygon(out)] if len(out) > 2 else []


def quantize(ring, unit):
    out = []
    for x, y in ring.exterior.coords[:-1]:
        q = (round(x * unit), round(y * unit))
        if not out or q != out[-1]:
            out.append(q)
    while len(out) > 1 and out[0] == out[-1]:
        out.pop()
    return out if len(set(out)) > 2 else None


def varint(n, out):
    n = (n << 1) ^ (n >> 63)
    while n > 127:
        out.append(n & 127 | 128); n >>= 7
    out.append(n)


def main():
    folder = Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/natural-earth')
    big, small = polygons(read(folder, 'ne_50m_land')), polygons(read(folder, 'ne_10m_land'))
    groups, lakes = {COARSE: [], MIDDLE: [], FINE: [], LAKE: []}, []
    for p in big:
        if area(p) > 6000:
            groups[COARSE].append(p.simplify(0.22))
        groups[MIDDLE].append(p.simplify(0.022))
    # Le isole che alla scala piccola mancano: servono a chi naviga più che a chi guarda da lontano.
    tree = STRtree(big)
    for p in small:
        a, y = area(p), abs(p.centroid.y)
        if a > (0.9 if y < 60 else 40) and not len(tree.query(p, 'intersects')):
            groups[MIDDLE].append(p.simplify(min(0.02, 0.0035 * a ** 0.5)))
        if a > (0.3 if y < 62 else 2):
            groups[FINE] += [r for q in pieces(p, CELL[FINE]) for r in trimmed(q, CELL[FINE])]
    water = [(CASPIAN, Polygon(hole)) for p in small for hole in p.interiors if area(Polygon(hole)) > 1e5]
    for source, names in (('ne_10m_lakes', LAKES), ('ne_10m_lakes_europe', EUROPE)):
        for f in read(folder, source):
            name = f['properties'].get('name_it') or f['properties'].get('name')
            for p in rings(shape(f['geometry'])):
                if (area(p) > 900 and names is LAKES) or (name in names and area(p) > 20):
                    water.append((names.get(name, name) or '', p))
    for name, p in sorted(water, key=lambda v: -area(v[1])):
        groups[LAKE].append(p.simplify(0.008 if area(p) > 900 else 0.003)); lakes.append(name)

    data, heads = bytearray(), []
    for kind, group in groups.items():
        n, points, last, start = 0, 0, (0, 0), len(data)
        for p in sorted(group, key=area, reverse=True) if kind != LAKE else group:
            for q in pieces(p, CELL[kind]) if kind < FINE else [p]:
                ring = quantize(q, UNIT[kind])
                if not ring:
                    if kind == LAKE:
                        raise ValueError('lago troppo piccolo')
                    continue
                varint(len(ring), data)
                for x, y in ring:
                    varint(x - last[0], data); varint(y - last[1], data)
                    last = (x, y)
                n += 1; points += len(ring)
        heads.append([n, UNIT[kind], CELL[kind], len(data) - start])
        print(['da lontano', 'da mezza distanza', 'da vicino', 'laghi'][kind], n, 'pezzi', points, 'punti')

    # Nomi dei mari: in ogni cella vince il più piccolo, così un golfo non sparisce dentro il suo mare.
    marine = []
    for f in read(folder, 'ne_10m_geography_marine_polys'):
        name = f['properties'].get('name_it')
        if name and name not in ('Rio delle Amazzoni', 'Fiume Azzurro', 'Columbia', 'San Lorenzo', 'Kaliningrad', 'Sarmiento') and 'lago' not in name.lower().split():
            marine += [(area(p), name, p) for p in rings(shape(f['geometry']))]
    size = {}
    for a, name, _ in marine:
        size[name] = size.get(name, 0) + a
    marine.sort(key=lambda m: size[m[1]])
    lon, lat = np.arange(-180 + SEA / 2, 180, SEA), np.arange(90 - SEA / 2, -90, -SEA)
    gx, gy = np.meshgrid(lon, lat)
    where = np.zeros(gx.shape, int)
    names = [''] + sorted({m[1] for m in marine})
    for _, name, p in marine:
        p = p.buffer(0.2) if size[name] < 4e5 else p.simplify(0.05)
        x0, y0, x1, y1 = p.bounds
        cols, rows = slice(*np.searchsorted(lon, (x0, x1 + 1e-9))), slice(*np.searchsorted(-lat, (-y1, -y0 + 1e-9)))
        if gx[rows, cols].size:
            prepare(p)
            where[rows, cols] = np.where((where[rows, cols] == 0) & contains_xy(p, gx[rows, cols], gy[rows, cols]), names.index(name), where[rows, cols])
    where = where.ravel()
    grid, k = bytearray(), 0
    while k < where.size:
        run = 1
        while k + run < where.size and where[k + run] == where[k]:
            run += 1
        varint(int(where[k]), grid); varint(run, grid); k += run

    # Città di mare: le più grandi, lontane fra loro e dai posti già scelti.
    coast, places = STRtree([p.exterior for p in small]), [list(p) for p in PLACES]
    far = lambda la, lo, d: all(np.hypot((la - p[1]), (lo - p[2]) * np.cos(np.radians(la))) > d for p in places)
    towns = sorted((f['properties'] for f in read(folder, 'ne_10m_populated_places')), key=lambda p: (p['SCALERANK'], -p['POP_MAX']))
    for t in towns:
        la, lo, pop = t['LATITUDE'], t['LONGITUDE'], t['POP_MAX']
        if t['SCALERANK'] > 7 or not far(la, lo, 2.2 if t['SCALERANK'] > 3 else 1.0):
            continue
        spot = shape({'type': 'Point', 'coordinates': [lo, la]})
        if not len(coast.query(spot, 'dwithin', 0.12)):
            continue  # troppo dentro la terra
        name = (t.get('NAME_IT') or t.get('name_it') or t['NAME']).strip()
        places.append([name, round(la, 3), round(lo, 3), 1 if t['SCALERANK'] <= 1 else 2 if t['SCALERANK'] <= 4 else 3])
        if len(places) >= 330:
            break
    print(len(names) - 1, 'mari,', len(places), 'posti')
    head = json.dumps({'seas': names, 'lakes': lakes, 'places': places, 'groups': heads, 'sea': SEA}, ensure_ascii=False, separators=(',', ':')).encode()
    body = b'MND2' + struct.pack('<I', len(head)) + head + bytes(data) + bytes(grid)
    out = Path(__file__).resolve().parents[1] / 'src/assets/mondo.bin'
    out.write_bytes(gzip.compress(body, 9, mtime=0))
    print(out, len(body), 'byte,', out.stat().st_size, 'compressi')


if __name__ == '__main__':
    main()
