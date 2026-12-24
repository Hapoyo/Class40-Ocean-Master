# Il mondo

Il globo, le coste e le previsioni. Tutto gratuito e senza chiavi di accesso.

## Tre strati

| Cosa | Da dove | Quando arriva |
|---|---|---|
| Coste, laghi, nomi dei mari, porti | `src/assets/mondo.bin`, 140 KB, da Natural Earth | aprendo il globo |
| Rilievi | Terrain Tiles, nei dati aperti di Amazon | avvicinandosi sul globo e scegliendo un posto |
| Vento, onda, corrente, nomi cercati | Open-Meteo | toccando un punto, cercando un nome |

`src/geo` contiene i calcoli, senza dipendenze dal browser:

| File | Contenuto |
|---|---|
| `geo.js` | Distanze, rotte, coordinate scritte e lette, il posto detto a parole |
| `atlas.js`, `mondo.js` | La mappa del mondo: terra o acqua, nome di un punto, posto a caso |
| `tiles.js` | Tasselli dei rilievi: scaricamento, lettura del PNG, quote in quarti di metro |
| `land.js`, `lands.js` | La terra attorno a una regata e il magazzino di quelle già scaricate |

## La terra attorno alla regata

Due griglie di quote: 512 × 512 punti ogni 32 m vicino, 256 × 256 ogni 500 m per l'orizzonte. Sui laghi il livello dell'acqua è quello del lago.

- **Riva**: distanza esatta da ogni punto (trasformata di Felzenszwalb), con il confine dove la quota taglia il livello dell'acqua.
- **Campo di regata**: se nel punto scelto il percorso non sta tutto in acqua, si sposta nel punto più vicino in cui ci sta, entro 16 km. Se non c'è, si corre in mare aperto e il gioco lo dice.
- **Ridosso**: il vento cala dietro ai rilievi secondo altezza e distanza. Vedi [FISICA.md](FISICA.md#vento).
- **Secche**: la barca si ferma a 7 m dalla riva e l'equipaggio la gira verso il largo. Avversari e pilota in Rotta tengono almeno una trentina di metri.

## Rifare la mappa

```powershell
python -m pip install -r tools/requirements.txt
python tools/build_mondo.py
```

I porti e i nomi italiani dei mari sono scelti a mano in testa al programma.

## Attribuzioni

- Natural Earth, pubblico dominio.
- Previsioni e ricerca dei nomi: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), con i nomi di GeoNames. Gratuito solo per uso non commerciale.
- Rilievi: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), con queste fonti:
  - ArcticDEM terrain data DEM(s) were created from DigitalGlobe, Inc., imagery and funded under National Science Foundation awards 1043681, 1559691, and 1542736;
  - Australia terrain data © Commonwealth of Australia (Geoscience Australia) 2017;
  - Austria terrain data © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich;
  - Canada terrain data contains information licensed under the Open Government Licence – Canada;
  - Europe terrain data produced using Copernicus data and information funded by the European Union - EU-DEM layers;
  - Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration;
  - Mexico terrain data source: INEGI, Continental relief, 2016;
  - New Zealand terrain data Copyright 2011 Crown copyright (c) Land Information New Zealand and the New Zealand Government (All rights reserved);
  - Norway terrain data © Kartverket;
  - United Kingdom terrain data © Environment Agency copyright and/or database right 2015. All rights reserved;
  - United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.
