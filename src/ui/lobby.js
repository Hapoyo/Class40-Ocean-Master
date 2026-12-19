/** Sala d'attesa delle regate fra amici, dentro il menu. */
import { COURSES } from '../race/course.js';
import { FLEET, livery } from '../race/race.js';
import { Session, cleanName } from '../net/session.js';
import { CODE_LENGTH, chooseTransport, cleanCode } from '../net/transport.js';
import { saveSettings } from '../services/storage.js';
import { $, comma, put } from './dom.js';

/** Dove gli amici trovano il gioco se questa copia è aperta da un file. */
export const HOME_URL = 'https://hapoyo.github.io/Class40-Ocean-Master/';
const tab = { get: (k) => { try { return sessionStorage.getItem(`class40-${k}`); } catch { return null; } }, set: (k, v) => { try { if (v) sessionStorage.setItem(`class40-${k}`, v); else sessionStorage.removeItem(`class40-${k}`); } catch { /* memoria chiusa: si gioca lo stesso */ } } };

export class Lobby {
  constructor(settings, { onRace, onLobby, onEnd, onNotice, onChange, transport = chooseTransport }) {
    Object.assign(this, { settings, onRace, onLobby, onEnd, onNotice, onChange, transport, session: null, busy: false });
    $('myName').value = settings.name; $('myName').oninput = () => { settings.name = $('myName').value; };
    $('openRoom').onclick = () => this.open();
    $('joinRoom').onclick = () => this.enter($('roomCode').value);
    $('roomCode').oninput = () => { $('roomCode').value = $('roomCode').value.toUpperCase(); };
    for (const id of ['myName', 'roomCode']) $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (id === 'roomCode') this.enter($('roomCode').value); else $('roomCode').focus(); } });
    $('leaveRoom').onclick = () => this.leave();
    $('invite').onclick = () => this.invite();
    this.pid = tab.get('pid') ?? `g${Math.random().toString(36).slice(2, 12)}`; tab.set('pid', this.pid);
    // Invito aperto da un link, oppure pagina ricaricata a metà regata.
    const invited = cleanCode(/sala=([A-Za-z0-9]+)/.exec(location.hash)?.[1]) || tab.get('room');
    if (invited) { $('roomCode').value = invited; this.invited = true; }
  }
  get active() { return !!this.session; }
  get hosting() { return !!this.session?.hosting; }
  status(text) { put($('netStatus'), text); }

  #make() {
    const s = new Session(this.transport(), { pid: this.pid, name: this.settings.name });
    s.onChange = () => this.refresh();
    s.onRace = (race) => this.onRace(race, s);
    s.onLobby = () => { this.refresh(); this.onLobby(); };
    s.onNotice = (text, alert) => { this.status(text); this.onNotice(text, alert); };
    s.onEnd = (text) => { this.session = null; tab.set('room', null); this.status(text); this.refresh(); this.onEnd(text); };
    return s;
  }
  async #attempt(work, text) {
    if (this.busy || this.session) return;
    const name = cleanName(this.settings.name, '');
    if (!name) { this.status('Scrivi prima il tuo nome.'); $('myName').focus(); return; }
    this.settings.name = name; $('myName').value = name; saveSettings(this.settings);
    this.busy = true; this.status(text); this.refresh();
    const s = this.#make();
    try { this.opening = s; await work(s); this.session = s; tab.set('room', s.hosting ? null : s.code); this.status(''); } catch (error) { s.close(); this.status(error.message); } finally { this.busy = false; this.opening = null; this.refresh(); }
  }
  open() { return this.#attempt((s) => s.host(), 'Apro la sala…'); }
  enter(text) {
    const code = cleanCode(text);
    if (code.length !== CODE_LENGTH) { this.status(`Il codice ha ${CODE_LENGTH} caratteri.`); $('roomCode').focus(); return undefined; }
    return this.#attempt((s) => s.join(code), 'Entro nella sala…');
  }
  leave() { this.session?.close(); this.session = null; tab.set('room', null); this.status(''); this.refresh(); }
  async invite() {
    const { code } = this.session, inClaude = !!window.claude?.use;
    const base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : HOME_URL, url = `${base}#sala=${code}`;
    const text = inClaude ? `Regata su Class40 Ocean Master: apri il gioco, scegli "Con gli amici" e scrivi il codice ${code}` : `Regata su Class40 Ocean Master. Codice della sala: ${code}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share(inClaude ? { text } : { text, url });
      else { await navigator.clipboard.writeText(inClaude ? text : `${text}\n${url}`); this.status('Invito copiato: incollalo in un messaggio.'); }
    } catch (error) { if (error.name !== 'AbortError') this.status(inClaude ? `Dai agli amici il codice ${code}.` : `Manda agli amici questo link: ${url}`); }
  }

  /** Aggiorna la sala sullo schermo. */
  refresh() {
    const s = this.session, guest = s && !s.hosting;
    $('doorway').hidden = !!s; $('room').hidden = !s;
    $('openRoom').disabled = $('joinRoom').disabled = this.busy;
    this.onChange?.();
    if (!s) return;
    put($('codeOut'), s.code ?? '');
    $('crewList').replaceChildren(...s.crew.map((c, i) => {
      const li = document.createElement('li'), dot = document.createElement('i'), name = document.createElement('span'), role = document.createElement('small');
      dot.style.background = `#${livery(i).color.toString(16).padStart(6, '0')}`; name.textContent = c.name; role.textContent = [i === 0 && 'comitato', c.id === s.pid && 'tu'].filter(Boolean).join(', ');
      li.append(dot, name, role); return li;
    }));
    const { cfg } = s, pc = cfg ? Math.min(cfg.rivals, FLEET - s.crew.length) : 0;
    put($('raceCard'), s.late ? 'C’è una regata in corso: entri alla prossima.' : guest && cfg ? `${COURSES[cfg.courseId].name}, vento ${Math.round(cfg.conditions.tws)} nodi${COURSES[cfg.courseId].legs.length && pc ? `, più ${pc} ${pc === 1 ? 'barca' : 'barche'} del computer` : ''}.` : s.hosting ? (s.crew.length > 1 ? 'Scegli percorso e vento qui sotto, poi dai il via.' : 'Manda il codice agli amici. Appena entrano li vedi qui.') : '');
  }
}
