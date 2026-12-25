# Regate online: come funzionano

Le istruzioni per chi gioca sono in [AMICI.md](../AMICI.md).

## Come funziona

| Cosa | Chi la decide |
|---|---|
| La propria barca, le boe girate, l'arrivo, le penalità | Il dispositivo di chi la governa |
| Orologio, barche del computer, contatti | Chi guida in quel momento |
| Vento, raffiche, onde | Nessuno: nascono da un seme comune e sono uguali per tutti |
| Posto, percorso, campionato | Chi guida: viaggiano nel programma della regata. La costa la scarica ognuno per conto suo |

Se a qualcuno la costa non arriva entro sette secondi, parte in mare aperto: vede gli altri dove sono, ma non la riva. Chi prende la guida eredita le scelte e i punti di chi c'era prima.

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

## Versioni diverse

Ogni gioco dice la propria versione insieme al nome. Chi ne ha una vecchia resta in sala e può correre, con qualche differenza: gli altri leggono chi deve ricaricare, e a lui compare il pulsante.

Quando cambia il linguaggio della sala cambia anche il nome dei canali, quindi versioni lontane non si vedono. Per scoprirle ogni sala ascolta anche i canali di prima (`PAST` in `transport.js`) e uno che dalla 7.1 in poi resta sempre uguale (`ROLL`), dove ognuno dice nome, versione e linguaggio. Nelle sale private anche questo è cifrato con la chiave del codice. Se il linguaggio cambia ancora, il nome vecchio va aggiunto a `PAST`.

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
- Provato con quattro browser e due servizi locali, compresa la caduta di uno dei due. A ogni modifica lo riprovano da soli due browser con un servizio finto.
- Con le previsioni reali il vento resta quello dell'ora di partenza.
