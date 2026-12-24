# Resa grafica

| File | Cosa fa |
|---|---|
| `src/render/atmosphere.js` | Tabella del cielo: Rayleigh, Mie, ozono e diffusione multipla (schema di Hillaire 2020) |
| `src/render/clouds.js` | Nuvole attraversate da raggi e salvate in una mappa, rinnovata a pezzi durante la navigazione |
| `src/render/sky.js` | Sole, luna, stelle, pioggia, luce diffusa e ombra delle nuvole |
| `src/render/ocean.js` | Superficie del mare: riflessi, corpo dell'acqua, luccichio, schiuma |
| `src/core/pack.js` | Formato compatto dei modelli: lo scrive Vite, lo riapre il gioco |
| `src/render/model.js` | Carica il modello e fonde i pezzi rigidi di ogni nodo in una mesh |
| `src/render/yacht.js` | Barca visibile: equipaggio, pezzi che si muovono, livelli di dettaglio |
| `src/render/livery.js` | Livree: cinque disegni, nomi, numeri, segni del tempo |
| `src/render/marks.js` | Boe e barca comitato |
| `src/render/land.js` | Coste e rilievi veri: maglie, roccia, macchia, neve, foschia |
| `src/render/foam.js` | Mappa dall'alto di scie, baffi di prua e onde di scafo |
| `src/render/mirror.js` | Immagine riflessa di barche e boe |
| `src/render/materials.js` | Luce negli angoli, antisdrucciolo, cavi sottili, tela traslucida, superfici bagnate |
| `src/render/deckwater.js` | Acqua che scorre in coperta |
| `src/render/sails.js` | Vele: disegno della tela, randa, filetti, scotte |
| `src/render/shapes.js` | Forma di progetto delle vele di prua |
| `src/render/fabric.js` | Tela simulata delle vele di prua di chi gioca |
| `src/render/ropes.js` | Scotte con peso e vento |
| `src/render/effects.js` | Spruzzi e veli di raffica |
| `src/render/looks.js` | Aspetto di ogni barca: forma delle vele, posti a bordo, coperta, luci, scotte |
| `tools/build_*_glb.py` | Generano le barche, un programma ciascuna |
| `tools/boatkit.py`, `tools/crew.py` | Attrezzi comuni ed equipaggio |

## Scala della luce

Tutte le luci usano la stessa unità. `gain` in `DAYTIMES` è l'esposizione, cioè l'intensità del sole fuori dall'atmosfera. Cambiandola si schiarisce o si scurisce un'ora del giorno senza alterare i rapporti fra sole, cielo e mare.

## Qualità

| | Bassa | Media | Alta | Ultra |
|---|---|---|---|---|
| Ombre e riflesso della barca | no | sì | sì | sì |
| Onde di scafo, ombra delle nuvole, brina di raffica | no | sì | sì | sì |
| Bagliore | no | no | sì | sì |
| Mappa delle nuvole | 1536 × 384 | 2560 × 640 | 4096 × 896 | 6144 × 1280 |

Se il dispositivo non tiene il ritmo, il gioco riduce prima la risoluzione e poi la qualità (vedi Consumo).

## Rigenerare i modelli

```
pip install -r tools/requirements.txt
python tools/build_mini650_glb.py
python tools/build_class40_glb.py
python tools/build_tp52_glb.py
python tools/build_imoca60_glb.py
```

Nel GLB il colore dei vertici contiene la tinta (RGB) e la luce diffusa che arriva in quel punto (A).

Il gioco non legge il GLB: Vite lo trasforma in un file circa dieci volte più piccolo. Le posizioni si arrotondano al millimetro, normali e tinte restano a 8 bit, la luce ambiente passa a 6. I triangoli si riordinano da vicino a vicino, che aiuta anche la scheda grafica.

La ferramenta comune sta in `tools/fittings.py`, l'equipaggio in `tools/crew.py`. La livrea è una texture sola: fianco sinistro, fianco dritto, specchio di poppa e riquadro col numero in coperta.

I pezzi che si muovono sono nodi a parte, con l'origine sul loro perno: boma, timoni, ruote e volanti per tutti, `KEEL` (chiglia basculante) su Mini e IMOCA, `BOARD_*` (derive) e `TILLER` (barra) sul Mini, `FOIL_*` e `MAST` (albero alare) sull'IMOCA.

## Livelli di dettaglio

Contano i metri coperti da un pixel, non la distanza: su uno schermo più definito la barca resta intera più lontano.

| Metri per pixel | Cosa si disegna |
|---|---|
| fino a 0,017 | tutto, anche la minuteria (`TRIM`, `BOOM_TRIM`): arridatoi, bulloni, fasce, legature |
| fino a 0,03 | equipaggio fine e filetti |
| fino a 0,048 | barca intera, equipaggio semplificato |
| oltre | modello leggero (`FAR`), circa seimila facce |

Per chi gioca le soglie sono 2,2 volte più alte. Il riflesso usa sempre il modello leggero. I nodi `FAR` e `*_FAR` li genera `Model.far` in `tools/boatkit.py`.

Nel pozzetto l'acqua non entra grazie a un coperchio invisibile (`lid` in `looks.js`), disegnato prima del mare. Dove lo sguardo esce dalla poppa aperta il coperchio non copre, così si vede la scia.

Schiuma, spruzzi, acqua in coperta, ombre e telecamere si adattano alla barca in acqua.

## Vele

Tutte seguono gli stessi numeri che spingono la barca: incidenza, flusso staccato, quanto la vela portante è piena, raffica.

- **Gennaker**: si costruisce dai bordi. Inferitura e balumina sono lunghe quanto dicono i certificati di stazza (di veri TP52, scalati sulle altre barche) e si incurvano di quanto avanza rispetto alla retta fra gli angoli. Le larghezze misurate a più altezze danno la profondità di ogni sezione. Le lunghezze restano le stesse a ogni angolo di scotta e nessun bordo cambia verso: lo controlla un test.
- **Vele di prua di chi gioca**: tela vera (`Fabric`), una rete da 135 a 180 nodi con massa. Su ogni quadretto preme il vento apparente meno la velocità della tela, i fili non si allungano, la scotta trattiene la bugna, albero e randa la respingono. Finché la vela porta, i nodi tendono alla forma di progetto (`headShape`); appena il vento non la tiene più sono liberi. Da qui nascono da soli inferitura che si arriccia, sventata, strambata, virata e issata. Gira a 90 passi al secondo e costa meno di un millisecondo a fotogramma. La superficie disegnata è una B-spline sui nodi.
- **Randa**: ha le stecche, quindi resta sulla forma di progetto. Si smagrisce con il vento, si svergola lascando, fa la bolla all'inferitura quando rifiuta e sbatte quando fileggia.
- **Altre barche**: la stessa forma di progetto con pieghe e sventate imitate, molto più leggera.

## Coste

Due maglie ricavate dalle quote: una fitta sui 16 km attorno alla regata, una larga fino a 64 km per i monti sull'orizzonte. Si tengono solo i triangoli emersi, da 16.000 a 90.000 secondo la qualità.

- La Terra è curva: a 30 km il piede di un monte sta già sotto il mare. Ciò che è oltre il disco del mare si disegna più vicino e più piccolo, con lo stesso angolo.
- Il primo vertice in acqua si accosta alla riva vera, così la costa segue la sua linea e dove è alta diventa una falesia.
- Colore: suolo, macchia, roccia a strati, spiaggia, neve. Aridità e quota della neve dipendono dal posto e dalla stagione.
- Il mare legge una carta della costa: colore più chiaro sul basso fondale, frangenti a riva, increspature più piccole dove c'è ridosso.

## Dietro al menu

La barca naviga nelle condizioni scelte. `Stage.compose` riceve la zona lasciata libera dal menu e sposta la barca lì dentro, alla distanza giusta. `CameraRig.glide` scivola verso l'inquadratura adatta al comando aperto, finché chi gioca non trascina la scena. Se c'è una costa, la barca si mette dove la terra fa da sfondo.

## Consumo

- `src/render/pace.js` decide quando disegnare: 30 o 60 fotogrammi in regata, altrettanti nel menu finché lo tocchi e poi 20-30, 10 in sala d'attesa, 2 in pausa. Se il ritmo non regge riduce la risoluzione in cinque passi, fino al 60%, poi la qualità.
- A 60 fotogrammi riflessi e mappa larga della schiuma si rinnovano a turno. Le ombre no: un'ombra vecchia di un fotogramma fa lampeggiare le vele.
- A qualità Bassa e Media la scena va dritta sullo schermo, già compressa nei toni. Il riflesso si disegna allo stesso modo e il mare ne ricostruisce la luce con l'inverso della curva ACES. Se fossero diversi, three.js cambierebbe programma a ogni materiale due volte per fotogramma.
- Ordine di disegno: barche, coperchi dei pozzetti, mare, cielo. Così i pixel coperti non si calcolano. Nello shader del mare non ci deve essere `discard`, che annullerebbe il vantaggio.
- Il cielo riflesso è una mezza volta su disco (`dish` in `sky.js`), rifatta ogni dodici fotogrammi.
- Foschia e ombra delle nuvole si calcolano ai vertici. La schiuma si salta dove di sicuro non c'è.
