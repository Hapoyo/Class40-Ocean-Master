# Regate fra amici

## Come si gioca

Nel menu scegli **Con gli amici** e scrivi il tuo nome. Poi hai due strade.

- **Sale pubbliche**: Ventotene, Ponza, Capri, Ischia. Ci sono sempre e l'elenco dice chi c'è. Chi entra per primo guida: sceglie percorso e vento e dà il via. Se esce, o non risponde per 20 secondi, la guida passa a un altro. Ci può entrare chiunque abbia il gioco.
- **Sala privata**: la apri tu e mandi il codice di cinque caratteri. Puoi uscire dal gioco e tornare: la sala resta tua, con lo stesso codice, per sei ore dall'ultima volta. Chi arriva mentre non ci sei aspetta ed entra appena torni.

In acqua ci sono al massimo 11 barche. Ogni amico prende il posto di una barca del computer. Chi guida può togliere una persona con **Togli**.

La regata online non si mette in pausa e non si accelera. Se perdi la linea o ricarichi la pagina, la tua barca prosegue col pilota e la riprendi dov'è. Vale anche per chi guida.

## Come funziona

| Cosa | Chi la decide |
|---|---|
| La propria barca, le boe girate, l'arrivo, le penalità | Il dispositivo di chi la governa |
| Orologio, barche del computer, contatti | Chi ha aperto la sala |
| Vento, raffiche, onde | Nessuno: nascono da un seme comune e sono uguali per tutti |

Ogni barca trasmette il proprio stato dieci volte al secondo, quelle del computer cinque. Chi riceve continua a simularla con gli stessi comandi e assorbe lo scarto in un terzo di secondo. Con 60-100 ms di ritardo lo scarto medio resta sotto i 60 cm, e i test lo controllano.

Il codice sta in `src/net`:

| File | Contenuto |
|---|---|
| `transport.js` | I due collegamenti: diretto fra browser (WebRTC, libreria PeerJS) e stanza degli artifact di Claude |
| `session.js` | Sala, orologio comune, regata, rientri |
| `../ui/lobby.js` | Pannello delle sale, memoria della propria sala, passaggio di guida |
| `snapshot.js` | Stato di una barca, controlli sui dati ricevuti, correzione dello scarto |

## Rete e riservatezza

Fuori da Claude i browser si collegano fra loro. Per trovarsi usano il servizio pubblico di PeerJS, che riceve il codice della sala ma non i dati della regata. Non c'è un nostro server: una sala pubblica è un nome fisso tenuto dal browser di chi la guida. Chi è in sala può vedere l'indirizzo di rete degli altri: nelle sale pubbliche può essere uno sconosciuto. Su reti aziendali o scolastiche il collegamento diretto può essere bloccato.

Per usare un [PeerServer](https://github.com/peers/peerjs-server) proprio, compila con queste variabili:

```powershell
$env:VITE_PEER_HOST="peer.esempio.it"; $env:VITE_PEER_PORT="443"; $env:VITE_PEER_PATH="/"; npm run build
```

Dentro un artifact di Claude la rete esterna è chiusa e si usa la stanza dell'artifact: possono entrare solo le persone con cui hai condiviso la pagina, ognuna con il proprio account. Una sala aperta in un artifact non si vede dal gioco scaricato, e viceversa.

## Limiti

- Non c'è un arbitro contro chi bara: ognuno dichiara la posizione della propria barca.
- Il collegamento diretto fra browser è stato provato con tre giocatori sulla stessa macchina e un servizio locale, non ancora fra reti diverse.
- Con le previsioni reali il vento resta quello dell'ora di partenza.
