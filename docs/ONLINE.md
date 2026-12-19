# Regate fra amici

## Come si gioca

1. Nel menu scegli **Con gli amici** e scrivi il tuo nome.
2. Uno apre la sala e manda il codice di cinque caratteri agli altri, che lo scrivono e premono **Entra**.
3. Chi ha aperto la sala sceglie percorso, vento e barche del computer, poi dà il via.

In acqua ci sono al massimo 11 barche. Ogni amico prende il posto di una barca del computer.

La regata online non si mette in pausa e non si accelera. Se perdi la linea, la tua barca prosegue col pilota. Quando rientri con lo stesso codice la riprendi dov'è. Se esce chi ha aperto la sala, gli altri finiscono la regata contro il computer.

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
| `snapshot.js` | Stato di una barca, controlli sui dati ricevuti, correzione dello scarto |

## Rete e riservatezza

Fuori da Claude i browser si collegano fra loro. Per trovarsi usano il servizio pubblico di PeerJS, che riceve il codice della sala ma non i dati della regata. Chi è in sala può vedere l'indirizzo di rete degli altri: gioca con persone che conosci. Su reti aziendali o scolastiche il collegamento diretto può essere bloccato.

Per usare un [PeerServer](https://github.com/peers/peerjs-server) proprio, compila con queste variabili:

```powershell
$env:VITE_PEER_HOST="peer.esempio.it"; $env:VITE_PEER_PORT="443"; $env:VITE_PEER_PATH="/"; npm run build
```

Dentro un artifact di Claude la rete esterna è chiusa e si usa la stanza dell'artifact: possono entrare solo le persone con cui hai condiviso la pagina, ognuna con il proprio account. Una sala aperta in un artifact non si vede dal gioco scaricato, e viceversa.

## Limiti

- Non c'è un arbitro contro chi bara: ognuno dichiara la posizione della propria barca.
- Il collegamento diretto fra browser è stato provato con tre giocatori sulla stessa macchina e un servizio locale, non ancora fra reti diverse.
- Con le previsioni reali il vento resta quello dell'ora di partenza.
