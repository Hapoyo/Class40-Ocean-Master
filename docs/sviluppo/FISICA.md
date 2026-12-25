# Modello fisico

## Convenzioni

Rotte bussola in gradi, vento e onde indicati per provenienza, corrente per direzione verso cui va. TWA e AWA sono positivi con vento da dritta. Nel mondo x è est e z è sud. Il vento è quello a 10 m, come nelle polari ORC.

## Dati del Mini 6.50

"Loukkoum'Mama", prototipo del 2006, certificato internazionale ORC 2022 (GER/MINI614). Limiti di classe: Jauge Mini 2026.

| Dato | Valore | Fonte |
|---|---|---|
| Lunghezza, baglio | 6,50, 3,00 m | certificato e regola di classe |
| Pescaggio | 1,98 m (massimo 2,00) | regola di classe |
| Dislocamento | 881 kg | certificato |
| Superficie bagnata | 11,37 m² | certificato |
| Randa, solent, spi | 30,9, 17,4, 88 m² | certificato |

I 24 nodi usano i rapporti del Mini "Svemar" (certificato 2024, NOR/NOR267). Sono stime mie: stabilità, bulbo da 340 kg, chiglia che bascula di 40°, trinchetta da 8,4 m², code 5 da 34 m² e mani di terzaroli. La prua a cucchiaio del modello è più recente della polare.

## Dati del Class40

Mach 40.3 "Velocity", USA 145, certificato internazionale ORC US7589 (rif. 04560002S83).

| Dato | Valore |
|---|---|
| Dislocamento | 4.636 kg |
| Lunghezza IMS | 11,469 m |
| Superficie bagnata | 35,30 m² |
| Momento raddrizzante | 372,2 kg·m per grado |
| Stabilità positiva | fino a 121,8° |
| Randa, fiocco | 63,12 e 50,43 m² |
| Vela di prua volante, asimmetrico | 79,92 e 194,70 m² |

Le colonne da 6 a 20 nodi sono quelle del certificato. I 4 e i 24 nodi usano i rapporti del Class40 "Longbow" USA 143 (rif. 04560003VJ6). Oltre i 24 nodi e sotto l'angolo di bolina la tabella è estrapolata.

Sono stime mie: la curva di stabilità oltre i 10°, la resistenza d'onda, le inerzie, le superfici terzarolate e la trinchetta.

## Dati del TP52

"Crioula 52", certificato internazionale ORC 2022 (rif. 044200027HJ). Limiti di classe: TP52 Rule 2026.

| Dato | Valore | Fonte |
|---|---|---|
| Lunghezza, baglio, pescaggio | 15,85, 4,42, 3,494 m | certificato |
| Dislocamento | 6.829 kg | certificato |
| Lunghezza IMS | 15,536 m | certificato |
| Superficie bagnata | 40,36 m² | certificato |
| Randa, fiocco, gennaker | 98, 66, 270 m² | massimi di classe |
| Bulbo | 3.800 kg | regola di classe |
| Equipaggio | fino a 1.130 kg | regola di classe |

Il certificato dà i tempi in secondi per miglio da 6 a 20 nodi di vento: nel gioco sono convertiti in nodi. Sotto e sopra la tabella è estrapolata.

Sono stime mie: momento raddrizzante (circa 730 kg·m per grado senza equipaggio) e curva di stabilità, inerzie, J4 da 41 m², code 0 da 118 m², randa terzarolata a 82 e 67 m². In regata i TP52 usano di rado i terzaroli; qui servono col vento forte.

La zavorra è l'equipaggio: 900 kg spostati a 2 m dall'asse. È già nel peso della barca, quindi non la appesantisce.

## Dati dell'IMOCA 60

"11th Hour Racing Mālama", progetto Verdier del 2021, certificato internazionale ORC 2022 (FRA/_1). Limiti: regole della classe IMOCA.

| Dato | Valore | Fonte |
|---|---|---|
| Lunghezza, baglio, pescaggio | 18,28, 5,68, 4,46 m | limiti di classe: 18,28, 5,85, 4,50 |
| Dislocamento | 9.100 kg | certificato |
| Superficie bagnata | 72,67 m² | certificato |
| Randa | 167,7 m² | certificato |
| Chiglia | 38° per lato | regola di classe |

Il calcolo ORC non vede i foil. Con poco vento e di bolina stretta valgono le velocità del certificato. Al lasco e al traverso, sopra i 10 nodi di vento, sono portate ai valori dello studio AIM45 pubblicato dalla classe nel 2023.

Sono stime mie: stabilità, bulbo da 3.200 kg, spinta dei foil, vele di prua (J2 98, J3 48, FR0 150, A3 400 m²) e tutto ciò che sta oltre i 20 nodi di vento.

## Vele

Il modello sta in `src/sim/aero.js` e `src/sim/sails.js`. Ogni vela è divisa in tre strisce, dal basso alla penna, svergolate l'una rispetto all'altra. Per ogni striscia conta l'incidenza, cioè l'angolo fra vento apparente e corda:

- **poca**: la vela fileggia, non spinge e frena;
- **giusta**: il flusso resta attaccato. È la regolazione ideale, quella che dà la velocità della polare;
- **troppa**: il flusso si stacca. La portanza cala, la resistenza sale e la barca continua a sbandare. Di bolina costa molto, in poppa poco, perché lì la resistenza spinge.

Lo stallo ha memoria: una vela stallata riattacca solo dopo aver lascato qualche grado in più.

Le due vele si parlano. Un fiocco troppo cazzato soffia sulla randa e la fa rifiutare all'inferitura. Se una lavora più dell'altra la barca tira: randa troppo cazzata orza, fiocco troppo cazzato poggia. Pilota e avversari compensano col timone, a mano tocca a chi gioca.

**Vele portanti** (gennaker e code 0). Salgono chiuse e si aprono quando sono quasi a riva. Se l'incidenza scende sotto tre quarti di quella ideale (metà per il code 0) l'inferitura si arriccia; più giù la vela si sgonfia e smette di tirare. Per riaprirla serve più incidenza di quella che bastava a tenerla: si poggia o si cazza. Quando si riempie dà uno strappo che affatica la vela e fa sbandare. In poppa piena la randa le toglie il vento. L'automatico cazza in fretta quando la barca accelera e l'apparente gira a prua.

Alla regolazione ideale la resa vale sempre 1, quindi questi effetti non cambiano le polari. Sono stime mie i coefficienti: portanza massima, allungamento efficace, svergolamento, soglie di stallo e di sventata.

## Avanzamento

La resistenza somma attrito (formula ITTC 1957) e resistenza d'onda per numero di Froude. La spinta a velatura perfetta è quella che pareggia la resistenza alla velocità certificata. Poi si applicano:

1. velatura e regolazione, in proporzione alla forza;
2. sbandamento oltre 22°;
3. vento apparente effettivo alle andature portanti: se la barca corre più della polare la spinta cala. Non vale per l'IMOCA, che va più forte del vento e l'apparente se lo crea da sola;
4. gravità lungo l'onda e velocità orbitale dell'acqua: da qui nascono le surfate;
5. resistenza aggiunta dal mare di prua rispetto al mare tipico di quel vento.

## Sbandamento

Momento delle vele contro raddrizzamento e peso mobile: 750 l d'acqua sul Class40, l'equipaggio sul TP52, il bulbo su Mini e IMOCA. La chiglia bascula fino a 40° sul Mini e 38° sull'IMOCA. Il bulbo è già nel peso della barca e ci mette qualche secondo a cambiare lato, quindi in virata si muove prima della prua. Il raddrizzamento è riferito alla superficie inclinata dell'onda. Con il rinforzo le vele si smagriscono. Il vento apparente è calcolato al centro velico, che si muove con rollio e beccheggio.

## Foil

Solo sull'IMOCA. Cominciano a portare a 9 nodi e a 24 danno tutta la loro spinta: 11.500 kg·m di raddrizzamento, 75 cm di alzata e circa 2,5° di prua in su. La resistenza in meno è già nella polare, quindi qui non si conta due volte. Il foil è sempre quello sottovento.

## Moto sulle onde

Quattordici punti lungo lo scafo ricevono la spinta dell'acqua che hanno sotto. Ne risultano moto verticale, beccheggio, colpi di prua e tendenza a straorzare con onda al giardinetto. Gli avversari usano tre punti.

## Mare

- Crescita con vento e fetch secondo JONSWAP (Hasselmann 1973), fino al mare sviluppato. Fetch: 60 km in regata, 120 in uscita libera. Vicino a una costa si misura: è lo spazio di mare libero da cui arriva il vento, su cinque direzioni.
- 17 onde di mare vivo e 5 di onda lunga, con dispersione direzionale di Mitsuyasu (1975).
- Quando le condizioni cambiano, ogni onda si spegne e al suo posto cresce la nuova, una alla volta: l'energia del mare passa da uno stato all'altro senza vuoti.
- Onda su corrente: conservazione dell'azione d'onda (Longuet-Higgins e Stewart).
- Copertura dei frangenti secondo Monahan e O'Muircheartaigh (1980).

## Vento

Celle di raffica che viaggiano all'80% del vento, con fronte ripido e coda di circa un minuto. Nel rinforzo il vento ruota fino a 5° a destra e si apre ai lati della cella. Sopra ci sono turbolenza breve e due oscillazioni lente. Dietro le vele di un'altra barca il vento cala fino al 40% circa e si riprende in un paio di centinaia di metri.

Dietro a un rilievo cala per una distanza pari a una quindicina di volte la sua altezza, fino all'80% in meno sotto una parete. Le raffiche arrivano quasi intere e la direzione oscilla di più, come succede sotto costa. È una stima: non c'è il calcolo del flusso attorno all'isola, né brezza né vento che accelera ai capi.

## Urti

Ogni scafo è un poligono convesso ricavato dalla coperta del modello 3D. Il contatto si trova con il metodo degli assi separatori. Nel punto di contatto si applica un impulso con rimbalzo (0,12 fra scafi, 0,45 con le boe) e attrito. La parte lungo la rotta cambia la velocità, quella di lato diventa uno spostamento che la carena smorza in circa un secondo.

Le boe pesano 520 kg e la barca comitato 7 t. Sono legate all'ancora da una molla che lavora solo quando la catena è tesa. Il percorso di regata resta riferito all'ancora, il contatto alla posizione vera. Masse, rimbalzi e smorzamenti sono stime mie.

## Acqua in coperta

`src/render/deckwater.js` usa una griglia di 20 × 64 celle con la quota vera di coperta, tuga e pozzetto. L'acqua passa da una cella all'altra in base al dislivello, che cambia con sbandamento e beccheggio. È un effetto visivo: non pesa sulla stabilità.

## Aiuti

Scotte automatiche costano il 2% di velocità, manovre automatiche l'1%, pilota in rotta l'1%.

## Avversari

Usano la stessa barca e le stesse leve di chi gioca. Tre livelli, che cambiano velocità di conduzione, partenza e tattica.

Le precedenze (`src/race/planner.js`) valgono per tutti i livelli. Chi deve dare strada si muove fino a 15 secondi prima e passa di poppa. Chi ha diritto, contro una persona, tiene la rotta fino a 7 secondi dal contatto, 3 se l'altro sta già accostando, poi si scosta col timone. Fra computer le intenzioni sono note, quindi basta un piccolo margine. Chi vuole virare ma ha qualcuno accanto si accontenta man mano di meno spazio e dopo 4 secondi rallenta per farlo sfilare.

Due barche a contatto si staccano subito, ognuna dalla propria parte. Chi sta facendo i giri di penalità (`src/race/turns.js`) si tiene discosto da tutti.

A tutti i livelli:

- **Dopo il via** la flotta si divide. Chi è partito a destra vira presto, gli altri tirano a sinistra: tutti dalla stessa parte arriverebbero in coda alla boa.
- **Ultimo bordo** (`src/sim/nav.js`). Alla boa di bolina è quello che la lascia dal lato giusto, mure a dritta se va lasciata a sinistra, lungo da 8 a 13 barche. Di lì in poi si controlla un passo alla volta con quanta acqua si passa. A chi manca poco basta stringere fino a 5,5°, chi se ne accorge per tempo fa due virate corte, chi è troppo sotto poggia, stramba prima della boa e si rimette in fila. Attorno alla boa al contrario non si gira. Il pilota in Rotta fa lo stesso.
- **Varco** (`src/race/slot.js`). Prima di virare si prova la manovra intera, fino alla boa, adesso o fra un numero di secondi che arriva a 34, contro la strada prevista delle altre barche, e si sceglie il momento che costa meno. Fra computer ci si dice dove si va. Di chi ha solo annunciato una virata non ci si fida: si guarda anche dove andrebbe tirando dritto.
- **Previsioni** (`src/sim/ahead.js`). Accostata, velocità persa e ripresa, vele e corrente, tarate su manovre fatte davvero con le quattro barche: dopo quindici secondi l'errore è di pochi metri.

In 24 regate intere di prova, con undici Class40 e 14 o 24 nodi, è girata al contrario una barca su 264. Con la versione 7.0.1 e gli stessi venti erano 43.

Gli esperti hanno in più:

- **Tattico** (`src/race/tactics.js`). Ogni 2,5 secondi naviga sulla carta sei bordi possibili per un minuto e mezzo: virare subito, dopo 15, 30, 50 o 75 secondi, oppure solo sulla layline. Conta il vento che le raffiche in viaggio porteranno in quel punto, le scie di vento sporco delle altre barche, la corrente e il tempo perso in manovra (7 secondi per una virata, 8 per una strambata). Vira solo se il guadagno è netto e se c'è spazio per farlo. Finire nell'angolo del campo costa fino a 6 secondi, con un lato preferito diverso per ogni barca.
- **Partenza**. Simula l'accelerazione vera, comprese le scotte da ricazzare, per sapere quando lanciare. Lasca se taglierebbe prima dello sparo e sceglie un punto di lancio più vicino se è in ritardo.

Non vedono nulla che non veda anche chi gioca: le raffiche sono disegnate sull'acqua. Le rotazioni lente del vento non le conoscono in anticipo.

## Fonti

- https://data.orc.org/public/WPub.dll/CC/04560002S83
- https://data.orc.org/public/WPub.dll/CC/04560003VJ6
- https://data.orc.org/public/WPub.dll/CC/044200027HJ
- TP52 Rule 2026, TP52 Class Association
- Certificati ORC di Mini 6.50 e IMOCA 60: https://github.com/jieter/orc-data
- Studio AIM45 sulle prestazioni degli IMOCA con i foil: https://www.sail-world.com/news/268052/
- Jauge Mini 2026, Classe Mini
- https://media.sailing.org/sailing/wp-content/uploads/2025/03/27093829/CLASS40-CLASS-RULES-2026-V1.pdf
- https://airsea.ucsd.edu/wp-content/uploads/sites/10/2019/10/Jonswap-Hasselmann1973.pdf
- https://open-meteo.com/en/docs/marine-weather-api
