/** Gioco sulla schermata Home: a tutto schermo e anche senza rete. Solo per la pagina web: da file o dentro Claude non serve. */
import { $, put } from './dom.js';

const alone = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
let offer = null; // invito del browser, dove c'è

export function offerHome() {
  if (!import.meta.env.PROD || !__WEB__ || window.claude || !isSecureContext) return;
  navigator.serviceWorker?.register('./sw.js').then((r) => r.update()).catch(() => { /* senza, si gioca lo stesso con la rete */ });
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const refresh = () => {
    $('homeBox').hidden = alone() || (!offer && !apple); $('install').hidden = !offer;
    put($('homeNote'), offer ? 'Parte a tutto schermo e da solo funziona anche senza rete.' : 'Per averlo a tutto schermo, e da solo anche senza rete: tocca Condividi e poi «Aggiungi alla schermata Home». I primati fatti nel browser restano nel browser.');
  };
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; refresh(); });
  addEventListener('appinstalled', () => { offer = null; refresh(); });
  $('install').onclick = async () => { const ask = offer; offer = null; await ask?.prompt(); refresh(); };
  refresh();
}
