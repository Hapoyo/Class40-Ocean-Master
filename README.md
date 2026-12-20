# Class40 Ocean Master 6.2

Simulatore di regata 3D su un Class40 moderno, per computer e telefono. Da solo contro dieci avversari o online con gli amici.

## Giocare subito

Apri `Gioca.html` con un doppio clic. È un file unico: non serve installare nulla. La rete serve solo per le regate fra amici e le previsioni reali.

Il file non sta nel codice: si crea con `npm run build:single` (esce in `dist-single/index.html`) oppure si scarica da **Actions**, dentro l'archivio `sito` dell'ultimo controllo riuscito.

## Regate fra amici

Nel menu scegli **Con gli amici**. Vedi chi è online, entri in una delle quattro sale pubbliche oppure apri una sala privata e mandi il codice. Se chi guida se ne va, la guida passa a un altro e la regata continua. I dettagli sono in [docs/ONLINE.md](docs/ONLINE.md).

## Pagina web

Il gioco si apre da <https://hapoyo.github.io/Class40-Ocean-Master/>.

A ogni modifica su `main` il gioco viene controllato, compilato e messo online in circa tre minuti.

Nel frattempo GitHub mostra i file del ramo così come sono: per questo la cartella `gioca/` contiene una versione già compilata e la pagina principale vi rimanda. Rigenerala con `npm run build:pagina` prima di caricare una versione nuova. Se in **Settings > Pages** scegli **GitHub Actions** come sorgente, questo passaggio non serve più.

## Lavorare sul codice

Serve Node.js 20.19 o successivo. Nella cartella con `package.json`:

```powershell
npm ci
npm run dev
```

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Avvia il gioco su http://localhost:5173, visibile solo dal tuo computer |
| `npm test` | Esegue i test: vela, vento, mare, urti, regate complete, regate online, carta, meteo, modello 3D |
| `npm run build` | Crea la versione per un sito in `dist/` (percorsi relativi, va bene anche GitHub Pages) |
| `npm run build:pagina` | Aggiorna la pagina web in `gioca/` |
| `npm run build:single` | Crea il file unico in `dist-single/index.html` |
| `npm run check` | Test e tutte e due le build |

## Struttura

| Cartella | Contenuto |
|---|---|
| `src/sim` | Polari, vele, dinamica, urti, vento, onde, navigazione, pilota. Nessuna dipendenza dal browser |
| `src/race` | Percorsi, partenza, regole (`rules.js`), avversari (`skipper.js`, `planner.js`), classifica |
| `src/render` | Mare, cielo, barca, vele, scie, telecamere |
| `src/net` | Regate fra amici: collegamento, sala, sincronizzazione |
| `src/ui` | Menu, sala, strumenti, carta, comandi, consigli, suoni |
| `src/services` | Previsioni Open-Meteo, salvataggi |
| `tools` | Generatore Python del modello 3D |
| `docs/GRAFICA.md` | Come nascono cielo, mare e barca, e livelli di qualità |
| `docs/ONLINE.md` | Come funzionano le regate fra amici |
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
- Le precedenze seguono le regole da 10 a 18 in forma ridotta. Mancano le proteste e i casi rari, come lo spazio a un ostacolo.
- Le penalità sono in secondi, non in giri: 30 per un contatto, 15 per una boa, 20 più 2 per ogni secondo di anticipo per chi parte prima del via.
- Gli avversari evitano quasi tutti i contatti, non tutti: nelle prove con undici barche ne resta in media uno ogni due regate.
- Le sale passano da due servizi pubblici gratuiti, senza garanzie di funzionamento.
- Non ci sono coste né fondali.
- Online non c'è un arbitro contro chi bara.
- Le previsioni Open-Meteo sono gratuite solo per uso non commerciale.
- Non usare il gioco per navigare.

## Licenze di terzi

Three.js (MIT), Barlow e Barlow Condensed (SIL OFL 1.1), dati meteo Open-Meteo (CC BY 4.0), dati di barca dai certificati pubblici ORC. Barca, livrea e avversari sono originali e non riproducono uno scafo reale.
