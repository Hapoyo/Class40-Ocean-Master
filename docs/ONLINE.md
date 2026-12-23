# Regate fra amici

## Come si gioca

Nel menu tocca **Con gli amici** e scrivi il tuo nome. Poi hai due strade.

- **Sale pubbliche**: Ventotene, Ponza, Capri, Ischia. Ci sono sempre e l'elenco dice chi c'è, per nome. Chi entra per primo guida: sceglie barca, percorso, vento e attesa, e dà il via. Ci può entrare chiunque abbia il gioco.
- **Sala privata**: la apri tu e mandi il codice di cinque caratteri. Puoi uscire dal gioco e tornare: la sala resta tua, con lo stesso codice, per sei ore dall'ultima volta. Chi arriva mentre è vuota aspetta ed entra appena torni.

Sotto l'elenco leggi chi è **online adesso**, nel menu o in una sala pubblica. Le sale private non compaiono.

In acqua ci sono al massimo 11 barche. Ogni amico prende il posto di una barca del computer. Chi guida può togliere una persona con la **×** accanto al nome.

La regata online non si mette in pausa e non si accelera, nemmeno dopo che qualcuno è uscito.

### Se qualcuno se ne va

- **Esce chi guida**: la guida passa subito al primo dell'elenco, in sala come in regata. Se sparisce senza uscire ci vogliono da 7 a 10 secondi, in una sala privata ancora in attesa circa 25. Nessuno viene buttato fuori e la regata non si ferma.
- **Torna chi ha aperto la sala privata**: riprende la guida appena si è in attesa.
- **Perdi la linea, ricarichi o chiudi la pagina**: la barca prosegue col pilota. Riaprendo il gioco rientri da solo e la ritrovi dov'è.
- **Esci apposta**: nel menu resta il pulsante per rientrare, in sala o in regata.
- **Arrivi a regata iniziata**: prendi il timone dell'ultima barca del computer. Se non ce ne sono, aspetti la regata dopo.

## Come funziona

| Cosa | Chi la decide |
|---|---|
| La propria barca, le boe girate, l'arrivo, le penalità | Il dispositivo di chi la governa |
| Orologio, barche del computer, contatti | Chi guida in quel momento |
| Vento, raffiche, onde | Nessuno: nascono da un seme comune e sono uguali per tutti |

Ogni barca trasmette il proprio stato circa cinque volte al secondo, dieci se un altro giocatore è vicino. Quelle del computer quattro. Chi riceve continua a simularla con gli stessi comandi e assorbe lo scarto in un terzo di secondo. Con 60-100 ms di ritardo lo scarto medio resta sotto i 60 cm, e i test lo controllano.

Il codice sta in `src/net`:

| File | Contenuto |
|---|---|
| `transport.js` | I due collegamenti: canale su servizi di messaggi e stanza degli artifact di Claude |
| `mqtt.js` | Client MQTT minimo, senza librerie |
| `session.js` | Sala, orologio comune, regata, rientri, passaggio di guida |
| `ticker.js` | Battito regolare anche con la scheda in secondo piano |
| `../ui/lobby.js` | Pannello delle sale, chi è online, memoria della propria sala |
| `snapshot.js` | Stato di una barca, controlli sui dati ricevuti, correzione dello scarto |

## Rete e riservatezza

Fuori da Claude ogni sala è un canale su due servizi pubblici di messaggi, HiveMQ ed EMQX, raggiunti con una connessione web cifrata. Nessun collegamento diretto fra i dispositivi: funziona dietro qualunque router, da PC e da telefono, e nessuno vede l'indirizzo di rete degli altri. Il gioco li usa insieme: se uno cade si continua con l'altro.

- Il nome che scrivi e le sale pubbliche sono visibili a chiunque. Non usare nome e cognome.
- Nelle sale private il contenuto è cifrato con una chiave ricavata dal codice, e il codice non viaggia mai. È una protezione adatta a un gioco, non a un segreto: il codice è corto.
- Sono servizi gratuiti per prove, senza garanzie. Usano le porte 8884 e 8084, che qualche rete aziendale o scolastica blocca.

Per usare servizi propri, compila con gli indirizzi separati da una virgola:

```powershell
$env:VITE_BROKERS="wss://messaggi.esempio.it/mqtt"; npm run build
```

Dentro un artifact di Claude la rete esterna è chiusa e si usa la stanza dell'artifact: possono entrare solo le persone con cui hai condiviso la pagina, ognuna con il proprio account. Una sala aperta in un artifact non si vede dal gioco scaricato, e viceversa.

## Limiti

- Non c'è un arbitro contro chi bara: ognuno dichiara la posizione della propria barca.
- Provato con quattro browser e due servizi locali, compresa la caduta di uno dei due.
- Con le previsioni reali il vento resta quello dell'ora di partenza.
