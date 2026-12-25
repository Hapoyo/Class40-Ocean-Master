/** Avviso di guasto: una riga discreta se il gioco va avanti, una finestra se si è fermato. Da qui si mandano i dettagli. */
import { faults } from '../services/faults.js';
import { $, put } from './dom.js';
import { renew } from './home.js';

const SAY = {
  small: ['Qualcosa non ha funzionato', 'Il gioco va avanti. Se succede ancora, copia i dettagli e mandali a chi ti ha dato il gioco.'],
  stop: ['Il gioco si è fermato', 'Ricarica la pagina: primati, percorsi e campionato restano, e se eri in acqua con gli amici ritrovi la tua barca. Copia i dettagli e mandali a chi ti ha dato il gioco.'],
  gone: ['Manca un pezzo del gioco', 'Forse è uscita una versione nuova, oppure la rete è caduta. Ricarica la pagina.'],
  away: ['Manca la rete', 'Questa parte del gioco non è ancora sul dispositivo. Riprova quando sei in linea.'],
};

export class Alarm {
  /** `about`: funzione che dice com'è il gioco adesso. */
  constructor(about) {
    this.about = about;
    $('oopsMore').onclick = () => this.show('small'); $('oopsClose').onclick = () => { $('oops').hidden = true; };
    $('faultRenew').onclick = renew; $('faultClose').onclick = () => $('fault').close(); $('faultSend').onclick = () => this.send($('faultSaid'));
  }
  /** Prende un errore, da qualunque parte arrivi. */
  hear(raw) {
    const fault = faults.take(raw);
    if (fault?.gone) this.show(navigator.onLine ? 'gone' : 'away'); else if (fault?.fresh) $('oops').hidden = false;
  }
  show(kind) {
    const [title, note] = SAY[kind], heavy = kind !== 'small';
    put($('faultTitle'), title); put($('faultNote'), note); put($('faultSaid'), ''); put($('faultText'), this.text()); put($('faultClose'), kind === 'away' ? 'Chiudi' : 'Continua');
    $('faultRenew').hidden = kind === 'away'; $('faultSend').hidden = kind === 'gone' || kind === 'away'; $('faultBox').hidden = $('faultSend').hidden; $('faultBox').open = false;
    $('faultRenew').classList.toggle('main', heavy); $('faultSend').classList.toggle('main', !heavy);
    $('oops').hidden = true; if (!$('fault').open) $('fault').showModal();
  }
  text() { let about = []; try { about = this.about(); } catch { /* il guasto può essere proprio lì */ } return faults.report(about); }
  /** Dal telefono si manda con il pannello di condivisione, altrove si copia. `out`: dove si scrive com'è andata. */
  async send(out) {
    const text = this.text();
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); put(out, 'Copiati: incollali in un messaggio.'); }
    } catch (error) {
      if (error.name === 'AbortError') return;
      // Niente appunti: si mostra il testo già selezionato.
      put($('faultText'), text); if (!$('fault').open) this.show('small'); $('faultBox').open = true; getSelection()?.selectAllChildren($('faultText')); put($('faultSaid'), 'Copia da qui il testo selezionato.');
    }
  }
}
