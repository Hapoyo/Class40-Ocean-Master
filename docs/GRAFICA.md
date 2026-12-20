# Resa grafica

| File | Cosa fa |
|---|---|
| `src/render/atmosphere.js` | Tabella del cielo: Rayleigh, Mie, ozono e diffusione multipla (schema di Hillaire 2020) |
| `src/render/clouds.js` | Nuvole attraversate da raggi e salvate in una mappa, rinnovata a pezzi durante la navigazione |
| `src/render/sky.js` | Sole, luna, stelle, pioggia, luce diffusa e ombra delle nuvole |
| `src/render/ocean.js` | Superficie del mare: riflessi, corpo dell'acqua, luccichio, schiuma |
| `src/render/foam.js` | Mappa dall'alto di scie, baffi di prua e onde di scafo |
| `src/render/mirror.js` | Immagine riflessa di barche e boe |
| `src/render/materials.js` | Luce negli angoli, antisdrucciolo, cavi sottili, tela traslucida, superfici bagnate |
| `src/render/deckwater.js` | Acqua che scorre in coperta |
| `src/render/ropes.js` | Scotte con peso e vento |
| `src/render/effects.js` | Spruzzi e veli di raffica |
| `src/render/looks.js` | Aspetto di ogni barca: forma delle vele, posti a bordo, coperta, luci, scotte |
| `tools/build_class40_glb.py`, `tools/build_tp52_glb.py` | Generano le barche |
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
python tools/build_class40_glb.py
python tools/build_tp52_glb.py
```

Nel GLB il colore dei vertici contiene la tinta (RGB) e la luce diffusa che arriva in quel punto (A).

Schiuma, spruzzi, acqua in coperta, taglio dello scafo nel mare, ombre e telecamere si adattano alla barca in acqua.

## Consumo

- `src/render/pace.js` decide quando disegnare: 30 o 60 fotogrammi in regata, 10-30 nei menu, 2 in pausa. Se il ritmo non regge riduce la risoluzione in cinque passi, fino al 60%, poi la qualità.
- A 60 fotogrammi riflessi e mappa larga della schiuma si rinnovano a turno. Le ombre no: un'ombra vecchia di un fotogramma fa lampeggiare le vele.
- A qualità Bassa e Media la scena va dritta sullo schermo, già compressa nei toni. Il riflesso si disegna allo stesso modo e il mare ne ricostruisce la luce con l'inverso della curva ACES. Se fossero diversi, three.js cambierebbe programma a ogni materiale due volte per fotogramma.
- Nel mare la ricerca degli scafi parte solo entro la distanza della barca più lontana che conta.
