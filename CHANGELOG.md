# Modifiche

## 6.1.0

### Sale

- Quattro sale pubbliche fisse, sempre in elenco con chi c'è dentro: Ventotene, Ponza, Capri, Ischia. Chi entra per primo guida. Se esce o sparisce, la guida passa a un altro.
- Le sale private restano aperte con lo stesso codice anche se chi le ha aperte esce dal gioco, cambia app o ricarica la pagina. Prima si chiudevano.
- Se chi ospita ricarica la pagina durante una regata, la riprende da dove era e gli ospiti restano in acqua.
- Chi arriva mentre chi ospita è lontano aspetta ed entra da solo appena torna.
- A chi si allontana si tiene il posto per tre minuti. Chi ospita può togliere una persona.

### Consumo e fluidità

- Nuova scelta **Consumo** in Pausa: Risparmio (30 fotogrammi, iniziale sul telefono) o Più fluido (60). Menu, sala d'attesa e pausa disegnano molto meno.
- Riflessi e scena usano gli stessi programmi grafici: prima ogni fotogramma ricontrollava tutti i materiali due volte.
- Shader del mare più leggero a qualità Media, con lo stesso aspetto.
- Le altre barche si simulano a passi alterni e il calcolo delle onde è più rapido: la simulazione costa circa la metà.
- Se il dispositivo fatica si riduce prima la risoluzione, un poco alla volta, e poi la qualità. Quando regge si risale.
- L'etichetta della meta non copre più gli strumenti in alto.

## 6.0.0

### Partenza

- Cinque minuti prima del via, con la sequenza vera: bandiera di classe a cinque, P a quattro, P ammainata a uno, via. Le bandiere salgono sulla barca comitato e suona la tromba.
- Il riquadro in alto dice quanto manca alla linea e in quanti secondi ci arrivi. I consigli dicono se sei in anticipo o in ritardo e quale lato conviene.
- Il pilota aspetta dietro la linea, prende posto e parte. Niente vele volanti né zavorra prima del lancio.
- Da soli si può accelerare l'attesa. All'ultimo minuto si torna in tempo reale.

### Flotta

- Dieci avversari, undici barche in tutto. Il numero si sceglie nel menu.
- Linea di partenza più lunga quando la flotta è numerosa.
- Gli avversari girano dietro la linea, scelgono il posto e calcolano il lancio. Valutano più rotte contro tutte le barche vicine, non una alla volta.
- Le barche lontane pesano meno sulla grafica.

### Regate fra amici

- Sala con codice di cinque caratteri, invito, elenco dei giocatori, via dato da chi ospita.
- Stesso vento, stesse onde e stesso orologio per tutti. Nomi sopra le barche degli amici.
- Chi perde la linea prosegue col pilota e può rientrare. Se chi ospita esce, la regata continua.
- Funziona fra browser e dentro un artifact di Claude.

## 5.3.0

### Contatti

- Barche, boe e barca comitato hanno contorni veri e si urtano con impulsi: una botta a prua fa girare, una al centro sposta di lato. Gli urti forti danneggiano l'attrezzatura.
- Le boe galleggiano all'ormeggio, seguono onde e corrente, si coricano e scappano se le tocchi.
- L'acqua sale in coperta quando la falchetta va sotto o la prua prende un'onda, scorre secondo lo sbandamento ed esce. Coperta e fianchi restano bagnati e lucidi finché non asciugano.
- Gli spruzzi che ricadono a bordo si fermano lì. Urti e colpi di prua fanno onde circolari, schiuma, suono e una breve scossa della vista.

### Oggetti in movimento

- Boma con inerzia: in strambata attraversa la barca e si ferma sulla scotta.
- Scotte con peso e vento, compresa quella sopravento in bando.
- L'equipaggio perde e ritrova l'equilibrio, si sporge in raffica e gira la maniglia quando si regola.
- Segnavento in testa d'albero e bandierina seguono il vento apparente.

### Raffiche

- Zampate scure dal bordo frastagliato, veli d'aria che corrono sull'acqua, vele che si gonfiano e balumina che vibra.
- Avviso con conto alla rovescia prima che la raffica arrivi. Macchie azzurre sulla carta.

### Carta

- A tutto schermo: si trascina, si ingrandisce con le dita o la rotella, si torna sulla barca con un tasto.
- Il punto si posa con un tocco, si trascina o si muove con le frecce, e vale solo dopo la conferma. Mostra rilevamento, distanza, tempo stimato e angolo al vento.
- Rotte a più tappe.

### Strumenti

- Riquadri più piccoli e ai bordi. Pilota e vele si aprono quando servono.
- Quando il pilota governa e non tocchi nulla, i comandi si ritirano. In Pausa si sceglie fra Dinamici, Sempre e Solo mare.
- Se la meta è fuori dallo schermo, la targhetta si sposta al bordo con una freccia.

## 5.2.0

### Cielo e luce

- Colore del cielo calcolato dalla diffusione della luce nell'aria, per ogni altezza del sole. Alba e tramonto non sono più gradienti scelti a mano.
- Nuvole volumetriche che si muovono, cambiano forma e fanno ombra sul mare e sulla barca.
- Sole, luce diffusa e riflessi nella stessa scala fisica. Notte con luna, stelle e luci di bordo.

### Mare

- Luccichio del sole e rugosità dalle pendenze misurate da Cox e Munk.
- Riflesso e ombra della barca sull'acqua.
- Schiuma a trina che si dirada in filamenti. Scia, baffi di prua e frangenti hanno la stessa materia.
- Onde di scafo a V e acqua turchese dove c'è aria.
- Spruzzi con gocce e nebbia, più fitti sottovento e nei colpi di prua.

### Barca

- Modello rifatto: spigolo di carena, antisdrucciolo, verricelli, stopper, manovre colorate, oblò, pannelli, zattera, antenne, idrogeneratore.
- Ombre di contatto calcolate negli angoli.
- Due velisti dalle forme umane al posto del pupazzo.
- Schermi in pozzetto con velocità, angolo e vento veri.
- Vele con ferzi, fibre, stecche, rinforzi e pieghe. Il sole le attraversa.

### Corretti

- Dopo aver ammainato code 0 o gennaker, la vela restava disegnata.
- Con la barca sbandata l'acqua compariva dentro il pozzetto.
- Le sartie lontane si spezzavano in trattini.
- La randa passava attraverso le crocette alle andature larghe.
- I frangenti sparivano con la distanza.

## 5.1.0

### Barca

- Polari del certificato ORC di un vero Class40, il Mach 40.3 "Velocity" USA 145, al posto delle mie stime.
- Dinamica a forze: spinta, resistenza di attrito e d'onda, gravità lungo l'onda. La barca surfa e può superare la polare.
- Stabilità dal momento raddrizzante certificato. Superfici veliche certificate.
- Nuovo code 0 per gli angoli stretti. L'equipaggio ammaina le vele volanti prima delle boe.
- Rollio e beccheggio cambiano il vento apparente e le vele smorzano il rollio.

### Mare

- Mare vivo e onda lunga separati, con spettro JONSWAP e spazio di crescita diverso fra costa e altura.
- Lo scafo galleggia per sezioni: sale, beccheggia, sbatte e straorza sull'onda che trova davvero.
- La corrente contraria accorcia e alza le onde.
- Frangenti proporzionati al vento, con schiuma che resta indietro e strisce da forza 7.

### Vento

- Raffiche con fronte ripido e coda lenta, che ruotano a destra e si aprono a ventaglio.
- Coperta delle vele avversarie. Gli avversari cercano aria pulita.

### Pilota automatico

- Riquadro sempre visibile con luce, testo e quattro modi separati. La barra del timone diventa verde quando governa il pilota.
- Tasti −10, −1, +1 e +10, segnali sonori, prua del pilota sul plotter.
- Una virata chiesta in modo Rotta resta valida almeno mezzo minuto.

### Corretti

- Il moto ondoso spingeva lo sbandamento dal lato sbagliato.
- Dopo un clic sui selettori i tasti del timone non rispondevano.
- I numeri degli strumenti ballavano con le onde: ora sono smorzati.

## 5.0.0

### Errori della 4.0.3 corretti

- Lo scarroccio andava sopravento.
- Boma e randa aprivano sul lato di sopravento.
- Il beccheggio ruotava attorno all'asse del mondo: a certe prue diventava rollio, e la prua scendeva sulla cresta.
- I terzaroli rallentavano la barca a ogni intensità di vento.
- La barca non raggiungeva mai la propria polare, e il calcolo di rotta usava velocità diverse da quelle reali.
- La rotta consigliata cambiava secondo le scotte del momento.
- Il tocco sul plotter usava una scala diversa dal disegno, con nord e sud invertiti.
- L'altezza d'onda delle previsioni non modificava il mare, e la burrasca non aumentava il vento.
- Spegnendo il meteo reale non tornava lo scenario locale.
- Senza dati marini venivano scartate anche le previsioni del vento.
- L'apparente era indicato due volte come AWA. Ora c'è AWS.
- Luci di via invertite, poppa a punta, fiocco staccato dallo strallo, boma di traverso nella barca di riserva.
- I tasti restavano premuti cambiando finestra e le scorciatoie scattavano scrivendo nei campi.
- Il modello 3D si cercava a un indirizzo assoluto e non si caricava in una sottocartella.

### Nuovo

- Regate con conto alla rovescia, partenza anticipata, boe, precedenze, penalità, quattro avversari, classifica e primati.
- Cinque percorsi, da 0,9 miglia all'altura di 12.
- Tre mani di terzaroli, solent, trinchetta, gennaker e zavorra, con tempi di manovra.
- Pilota a prua, a vento e in rotta. Virata e strambata assistite. Tempo accelerato fino a ×8.
- Timone a schermo e comandi per telefono.
- Plotter con layline, scia e avversari. Diagramma polare in tempo reale.
- Consigli di regolazione e filetti segnavento.
- Raffiche visibili sull'acqua, mare in scala reale, alba, giorno, tramonto, notte e pioggia.
- Suoni sintetizzati.
- Previsioni reali per zona e ora, che evolvono durante la navigazione.
- Versione in un solo file.

### Tolto

- La seconda barca di riserva in JavaScript e i due script per Blender: c'erano quattro versioni della stessa barca. Ora il modello nasce da un solo generatore Python e il GLB si apre direttamente in Blender.
