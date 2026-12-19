# Class40 Ocean Master 5.3

Simulatore di regata 3D su un Class40 moderno, per computer e telefono.

## Giocare subito

Apri `Gioca.html` con un doppio clic. È un file unico: non serve installare nulla e funziona senza rete. La connessione serve solo per le previsioni reali.

## Lavorare sul codice

Serve Node.js 20.19 o successivo. Nella cartella con `package.json`:

```powershell
npm ci
npm run dev
```

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Avvia il gioco su http://localhost:5173, visibile solo dal tuo computer |
| `npm test` | Esegue i test: vela, vento, mare, urti, regate complete, carta, meteo, modello 3D |
| `npm run build` | Crea la versione per un sito in `dist/` (percorsi relativi, va bene anche GitHub Pages) |
| `npm run build:single` | Crea il file unico in `dist-single/index.html` |
| `npm run check` | Test e tutte e due le build |

## Struttura

| Cartella | Contenuto |
|---|---|
| `src/sim` | Polari, vele, dinamica, urti, vento, onde, navigazione, pilota. Nessuna dipendenza dal browser |
| `src/race` | Percorsi, partenza, precedenze, avversari, classifica |
| `src/render` | Mare, cielo, barca, vele, scie, telecamere |
| `src/ui` | Menu, strumenti, carta, comandi, consigli, suoni |
| `src/services` | Previsioni Open-Meteo, salvataggi |
| `tools` | Generatore Python del modello 3D |
| `docs/GRAFICA.md` | Come nascono cielo, mare e barca, e livelli di qualità |
| `docs/FISICA.md` | Come funziona il modello velico, con formule, fonti e limiti |

## Modello 3D

`src/assets/class40.glb` nasce da `tools/build_class40_glb.py`, che controlla i limiti di stazza a ogni esportazione:

```powershell
python -m pip install -r tools/requirements.txt
python tools/build_class40_glb.py
```

Puoi aprire il GLB in Blender, modificarlo e riesportarlo conservando i colori dei vertici (tinta e ombre di contatto). Devono restare i nodi `BASE`, `DETAIL`, `BOOM`, `RUDDER_PORT`, `RUDDER_STARBOARD`, `HELM`, `CREW`, `DISPLAY` e la mesh `BASE_HULL`. Le convenzioni sono metri, Y in alto, prua verso +Z, sinistra verso +X e galleggiamento a Y = 0. Le vele non sono nel file: si calcolano in `src/render/sails.js`.

## Limiti

- Le polari sono certificate fra 6 e 20 nodi. Sotto e sopra sono estrapolate.
- Gli scow più recenti sono più veloci del Mach 40.3 al lasco.
- Le precedenze coprono mure opposte, sopravento e sottovento, libera dalla poppa. Non c'è la zona delle boe.
- Le penalità sono in secondi, non in giri.
- Non ci sono coste, fondali o multigiocatore.
- Le previsioni Open-Meteo sono gratuite solo per uso non commerciale.
- Non usare il gioco per navigare.

## Licenze di terzi

Three.js (MIT), Barlow e Barlow Condensed (SIL OFL 1.1), dati meteo Open-Meteo (CC BY 4.0), dati di barca dai certificati pubblici ORC. Barca, livrea e avversari sono originali e non riproducono uno scafo reale.
