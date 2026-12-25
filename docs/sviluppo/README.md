# Dietro le quinte

Come è fatto Class40 Ocean Master. Per giocare basta la [pagina principale](../../README.md).

- [FISICA.md](FISICA.md): modello velico, dati delle barche, fonti e stime
- [GRAFICA.md](GRAFICA.md): cielo, mare, barche, livelli di qualità
- [MONDO.md](MONDO.md): globo, coste, ridossi e previsioni, con le fonti dei dati
- [ONLINE.md](ONLINE.md): come funzionano le regate fra amici
- [CHANGELOG.md](CHANGELOG.md): tutte le modifiche, versione per versione

## Barche

| | Mini 6.50 | Class40 | TP52 | IMOCA 60 |
|---|---|---|---|---|
| Lunghezza (m) | 6,50 | 12,19 | 15,85 | 18,28 |
| Baglio (m) | 3,00 | 4,47 | 4,42 | 5,68 |
| Pescaggio (m) | 1,98 | 2,97 | 3,49 | 4,46 |
| Dislocamento | 0,9 t | 4,6 t | 6,8 t | 9,1 t |
| Equipaggio | 1 | 2 | 12 | 2 |
| Peso mobile | chiglia, 40° per lato | 750 l d'acqua per lato | 900 kg di persone | chiglia, 38° per lato |
| Randa, fiocco, gennaker (m²) | 31, 17, 88 | 63, 50, 195 | 98, 66, 270 | 168, 98, 400 |
| Bolina con 12 nodi | 6,2 kn | 7,7 kn | 8,8 kn | 10,9 kn |
| Lasco (120°) con 20 nodi | 14,7 kn | 14,8 kn | 16,1 kn | 27,3 kn |

L'IMOCA ha anche i foil, che dai 9 nodi in su alzano lo scafo e lo raddrizzano.

Per aggiungerne una servono una scheda in `src/boats`, una in `src/render/looks.js` e un modello.

## Pagina web

Il gioco si apre da <https://hapoyo.github.io/Class40-Ocean-Master/>.

A ogni modifica su `main` GitHub compila il gioco, fa le prove dei calcoli e quelle nel browser e, se passano tutte, lo mette online: ci vuole qualche minuto. Se una prova fallisce resta online la versione di prima, e le foto delle pagine si scaricano dall'esecuzione, nella scheda **Actions**. Chi ha il gioco sulla schermata Home riceve la versione nuova alla prima apertura con la rete. Nel codice non c'è nessuna copia compilata: in **Settings > Pages** la sorgente deve restare **GitHub Actions**.

## Lavorare sul codice

Serve Node.js 20.19 o successivo. Nella cartella con `package.json`:

```powershell
npm ci
npm run dev
```

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Avvia il gioco su http://localhost:5173, visibile solo dal tuo computer |
| `npm test` | Esegue i test: vela, vento, mare, urti, regate complete, percorsi disegnati, coste, campionato, regata rivista, regate online, meteo, modello 3D |
| `npm run build` | Crea la versione per un sito in `dist/` (percorsi relativi, va bene anche GitHub Pages) |
| `npm run build:single` | Crea il file unico in `dist-single/index.html` |
| `npm run test:browser` | Prova in Chrome il gioco già compilato: menu, barche, globo, percorsi, amici, senza rete, guasti, misure di schermo. Serve Chrome installato. Senza scheda video ci vogliono parecchi minuti |
| `npm run check` | Tutte le prove e tutte e due le build |

Quando chi gioca manda i dettagli di un guasto, `node tools/leggi_guasto.mjs dettagli.txt` dice a quali righe del codice puntano. Serve il codice della stessa versione.

## Struttura

| Cartella | Contenuto |
|---|---|
| `src/boats` | Scheda di ogni barca: polare, stabilità, vele, contorno, equipaggio |
| `src/sim` | Polari, vele, dinamica, urti, vento, onde, navigazione, previsioni (`ahead.js`), pilota. Nessuna dipendenza dal browser |
| `src/race` | Percorsi pronti e disegnati (`course.js`), partenza, regole (`rules.js`), avversari (`skipper.js`, `tactics.js`, `planner.js`, il varco alla boa in `slot.js`), giri di penalità (`turns.js`), classifica, campionato (`series.js`), registrazione e analisi della regata (`recorder.js`, `review.js`) |
| `src/geo` | Coordinate, mappa del mondo, rilievi, riva e ridossi |
| `src/render` | Mare, cielo, barca, vele, scie, telecamere |
| `src/net` | Regate fra amici: collegamento, sala, sincronizzazione |
| `src/ui` | Menu (`menu.js`, la frase in `brief.js`, i disegni in `glyphs.js`), globo, foglio del percorso (`editor.js`), regata rivista (`replay.js`), sala, strumenti, carta, comandi, consigli, suoni |
| `src/services` | Previsioni Open-Meteo, salvataggi, versione, guasti |
| `src/sw.js` | Il gioco senza rete: cosa si tiene da parte e quando si aggiorna |
| `tests` | Prove dei calcoli. In `tests/browser` quelle nel browser, con il banco comune in `bench.js`: se una fallisce lascia una foto in `tests/browser/foto` |
| `tools` | Generatori Python dei modelli 3D e della mappa del mondo, lettore dei guasti |
| `docs/vetrina` | Foto e animazioni della pagina principale, scattate nel gioco |
| [GRAFICA.md](GRAFICA.md) | Come nascono cielo, mare e barca, e livelli di qualità |
| [ONLINE.md](ONLINE.md) | Come funzionano le regate fra amici |
| [FISICA.md](FISICA.md) | Come funziona il modello velico, con formule, fonti e limiti |

## Modelli 3D

I quattro modelli in `src/assets` nascono dai programmi in `tools`, che controllano i limiti di stazza a ogni esportazione:

```powershell
python -m pip install -r tools/requirements.txt
python tools/build_mini650_glb.py
python tools/build_class40_glb.py
python tools/build_tp52_glb.py
python tools/build_imoca60_glb.py
```

Quando si compila il gioco, `src/core/pack.js` li riduce a circa un decimo.

Puoi aprire il GLB in Blender, modificarlo e riesportarlo conservando i colori dei vertici (tinta e ombre di contatto) e applicando posizione, rotazione e scala ai pezzi. Devono restare i nodi elencati in `nodes` dentro `src/render/looks.js`. Le convenzioni sono metri, Y in alto, prua verso +Z, sinistra verso +X e galleggiamento a Y = 0. Le vele non sono nel file: si calcolano in `src/render/sails.js`.

## Limiti

- Le polari sono certificate fra 6 e 20 nodi. Sotto e sopra sono estrapolate.
- Del TP52 sono stimate la stabilità, le superfici di J4 e code 0 e le mani di terzaroli: il certificato non le riporta. Di Mini e IMOCA anche quelle delle vele di prua.
- Il calcolo ORC non vede i foil: al lasco le velocità dell'IMOCA vengono da uno studio pubblicato dalla classe e valgono per mare regolare.
- Gli scow più recenti sono più veloci del Mach 40.3 al lasco.
- Le precedenze seguono le regole da 10 a 18 in forma ridotta. Lo spazio a un ostacolo vale solo per una barca mure a dritta. Mancano le proteste e i casi più rari.
- Le penalità si scelgono nel menu. In secondi: 30 per un contatto, 15 per una boa. A giri: due e uno. La partenza anticipata costa sempre 20 secondi più 2 per ogni secondo di anticipo.
- Gli avversari evitano quasi tutti i contatti, non tutti: nelle prove con undici barche ne resta meno di uno ogni due regate, metà dei quali all'arrivo.
- Le sale passano da due servizi pubblici gratuiti, senza garanzie di funzionamento.
- Le coste vengono da rilievi con un punto ogni 30-40 metri: moli, scogli e spiagge piccole non ci sono, e non ci sono i fondali. Servono la rete la prima volta che si va in un posto. Il ridosso è una stima, non un calcolo del flusso.
- La schermata Home di iPhone tiene i suoi primati, separati da quelli del browser.
- Dentro un artifact di Claude la rete esterna è chiusa: niente coste né previsioni.
- Online non c'è un arbitro contro chi bara.
- Le previsioni Open-Meteo sono gratuite solo per uso non commerciale.
- Non usare il gioco per navigare.

## Licenze di terzi

Three.js (MIT), Barlow e Barlow Condensed (SIL OFL 1.1), dati meteo Open-Meteo (CC BY 4.0), dati di barca dai certificati pubblici ORC. Coste Natural Earth (pubblico dominio) e rilievi Terrain Tiles, con le [attribuzioni richieste](MONDO.md#attribuzioni). Barca, livrea e avversari sono originali e non riproducono uno scafo reale.
