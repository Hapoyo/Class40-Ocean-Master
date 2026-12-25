/** Gioco sulla schermata Home, a tutto schermo e anche senza rete, e avviso quando esce una versione nuova. */
import { SITE, VERSION, newer, published } from '../services/version.js';
import { $, put } from './dom.js';

const PAUSE = 10 * 60000; // ogni quanto si chiede al sito se c'è una versione nuova
const ASKED = 'class40-versione';

/** Aperto dalla schermata Home. */
export const installed = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
let offer = null; // invito del browser, dove c'è

/** Solo per la pagina web: da file o dentro Claude non serve. */
export function offerHome() {
  if (!import.meta.env.PROD || !__WEB__ || window.claude || !isSecureContext) return;
  navigator.serviceWorker?.register('./sw.js').then((r) => r.update()).catch(() => { /* senza, si gioca lo stesso con la rete */ });
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const refresh = () => {
    $('homeBox').hidden = installed() || (!offer && !apple); $('install').hidden = !offer;
    put($('homeNote'), offer ? 'Parte a tutto schermo e da solo funziona anche senza rete.' : 'Per averlo a tutto schermo, e da solo anche senza rete: tocca Condividi e poi «Aggiungi alla schermata Home». I primati fatti nel browser restano nel browser.');
  };
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; refresh(); });
  addEventListener('appinstalled', () => { offer = null; refresh(); });
  $('install').onclick = async () => { const ask = offer; offer = null; await ask?.prompt(); refresh(); };
  refresh();
}

/* ---- versione nuova ---- */
const wants = new Map(); // chi chiede di ricaricare, e perché
/** Riga nel menu con il pulsante per ricaricare. `from`: chi la chiede. Con un testo vuoto si toglie. */
export function renewal(from, text) {
  if (text) wants.set(from, text); else wants.delete(from);
  const say = wants.get('sala') ?? wants.get('sito') ?? ''; $('fresh').hidden = !say; put($('freshText'), say);
}
/** Il file scaricato non può aggiornarsi da solo: si va sul sito, dove c'è sempre l'ultima versione. */
export const renew = () => { if (__WEB__ || window.claude) location.reload(); else location.href = SITE; };

/** All'avvio e quando si torna sulla pagina si guarda se ne è uscita una nuova: una scheda può restare aperta per giorni. */
export function watchVersion() {
  const page = __WEB__ || window.claude, just = (v) => { try { const [last, at] = (sessionStorage.getItem(ASKED) ?? '').split('|'); return last === v && Date.now() - at < PAUSE; } catch { return false; } };
  put($('about'), `Class40 Ocean Master ${VERSION}`); put($('renew'), page ? 'Ricarica' : 'Vai al sito');
  let at = -PAUSE, last = null;
  // Il sito può metterci qualche minuto a dare la pagina nuova a tutti: se si è appena ricaricato non si insiste.
  $('renew').onclick = () => { try { sessionStorage.setItem(ASKED, `${last}|${Date.now()}`); } catch { /* memoria chiusa */ } renew(); };
  const ask = async () => {
    if (document.hidden || performance.now() - at < PAUSE) return;
    at = performance.now(); last = await published(); renewal('sito', last && newer(last, VERSION) && !just(last) ? `È uscita la versione ${last}, tu hai la ${VERSION}.` : '');
  };
  addEventListener('visibilitychange', ask); ask();
}
