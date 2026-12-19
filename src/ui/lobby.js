/**
 * Sale d'attesa delle regate fra amici, dentro il menu.
 * Pubbliche: quattro porti fissi, sempre in elenco. Chi entra per primo fa da comitato; se sparisce la guida passa a un altro.
 * Private: si entra solo col codice. La sala resta di chi l'ha aperta anche se esce dal gioco e poi torna.
 */
import { COURSES } from '../race/course.js';
import { FLEET, livery } from '../race/race.js';
import { Session, cleanName } from '../net/session.js';
import { CODE_LENGTH, HARBOURS, chooseTransport, cleanCode } from '../net/transport.js';
import { saveSettings } from '../services/storage.js';
import { $, put } from './dom.js';

const RECORD = 'class40-sala';
const KEEP_HOURS = 6;     // per quanto si ricorda la sala dopo l'ultima volta
const ALIVE = 6000;       // un'altra scheda che ha scritto da meno è ancora aperta
const read = (box, key) => { try { return JSON.parse(box()?.getItem(key) ?? 'null'); } catch { return null; } };
const write = (box, key, value) => { try { if (value) box().setItem(key, JSON.stringify(value)); else box().removeItem(key); } catch { /* memoria chiusa: si gioca lo stesso */ } };
const long = () => localStorage, short = () => sessionStorage;
const random = (p) => p + Math.random().toString(36).slice(2, 12);

export class Lobby {
  constructor(settings, { onRace, onLobby, onEnd, onNotice, onChange, transport = chooseTransport }) {
    Object.assign(this, { settings, onRace, onLobby, onEnd, onNotice, onChange, transport, session: null, opening: null, infos: {} });
    $('myName').value = settings.name; $('myName').oninput = () => { settings.name = $('myName').value; };
    $('openRoom').onclick = () => this.open();
    $('joinRoom').onclick = () => this.enter($('roomCode').value);
    $('roomCode').oninput = () => { $('roomCode').value = $('roomCode').value.toUpperCase(); };
    for (const id of ['myName', 'roomCode']) $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (id === 'roomCode') this.enter($('roomCode').value); else e.target.blur(); } });
    $('leaveRoom').onclick = () => this.leave(); $('cancelJoin').onclick = () => this.leave();
    $('invite').onclick = () => this.invite();
    $('harbours').replaceChildren(...Object.entries(HARBOURS).map(([code, name]) => {
      const li = document.createElement('li'), text = document.createElement('span'), note = document.createElement('small'), button = document.createElement('button');
      text.textContent = name; note.id = `port-${code}`; note.textContent = 'Guardo chi c’è…'; button.type = 'button'; button.className = 'btn'; button.textContent = 'Entra'; button.setAttribute('aria-label', `Entra nella sala ${name}`);
      button.onclick = () => this.harbour(code); li.append(text, note, button); return li;
    }));
    this.tab = read(short, 'class40-tab') ?? random('t'); write(short, 'class40-tab', this.tab);
    this.pid = read(short, 'class40-pid') ?? random('g');
    // Invito aperto da un link, oppure pagina ricaricata dal telefono mentre si era in sala.
    const invited = cleanCode(/sala=([A-Za-z0-9]+)/.exec(location.hash)?.[1]), record = read(long, RECORD);
    const mine = record && (record.tab === this.tab || Date.now() - record.beat > ALIVE) && Date.now() - record.at < KEEP_HOURS * 3.6e6;
    if (mine && (!invited || invited === record.code)) { this.record = record; this.pid = record.pid; } else if (invited) $('roomCode').value = invited;
    write(short, 'class40-pid', this.pid);
    this.invited = !!this.record || !!invited;
    setInterval(() => this.#tend(), 1000);
  }
  /** Da chiamare quando il gioco è pronto: si rientra da soli dove si era rimasti. */
  resume() {
    const { record } = this; this.record = null;
    if (record) this.#enter(record.code, { role: record.role, token: record.token, saved: record.saved, again: true });
    else if ($('roomCode').value && cleanName(this.settings.name, '')) this.enter($('roomCode').value);
  }
  get active() { return !!this.session; }
  get hosting() { return !!this.session?.hosting; }
  status(text) { put($('netStatus'), text); }

  #make(open) {
    const s = new Session(this.transport(), { pid: this.pid, name: this.settings.name, open });
    s.onChange = () => { if (this.session === s) this.refresh(); };
    s.onRace = (race) => this.onRace(race, s);
    s.onLobby = () => { this.refresh(); this.onLobby(); };
    s.onNotice = (text, alert) => { if (this.session === s) { this.status(text); this.onNotice(text, alert); } };
    s.onWait = (error) => { if (this.opening === s) this.status(error.type === 'peer-unavailable' || error.type === 'timeout' ? `Nella sala ${s.code} per ora non risponde nessuno. Entro appena chi ospita riapre il gioco. Intanto controlla il codice.` : error.message); };
    s.onEnd = (text, why) => this.#ended(s, text, why);
    return s;
  }
  /** Una sala pubblica non muore con chi la guidava: chi resta ci rientra, il primo dell'elenco prende la guida. */
  #ended(s, text, why) {
    if (this.session !== s) return;
    const rank = Math.max(0, s.crew.filter((c) => !c.away).slice(1).findIndex((c) => c.id === this.pid)), racing = s.phase === 'race';
    this.session = null; this.onEnd(text, why);
    if (s.open && !racing && why !== 'out') { this.status('Chi guidava è uscito: riapro la sala…'); this.refresh(); setTimeout(() => { if (!this.session && !this.opening) this.#enter(s.code, { again: true, lead: why !== 'taken' && !rank }); }, why === 'taken' ? 300 : 1200 + rank * 4000); return; }
    this.#forget(); this.status(why === 'taken' ? 'La sala è aperta in un’altra scheda.' : text); this.refresh();
  }
  /** Entra o apre. `role` host riapre la propria sala; nelle pubbliche si entra e, se è vuota, la si guida. */
  async #enter(code, { role = null, token = null, saved = null, again = false, lead = false } = {}) {
    if (this.opening || this.session) return;
    const name = cleanName(this.settings.name, '');
    if (!name) { this.status('Scrivi prima il tuo nome.'); $('myName').focus(); return; }
    this.settings.name = name; $('myName').value = name; saveSettings(this.settings);
    const open = code in HARBOURS;
    this.status(role === 'host' && !code ? 'Apro la sala…' : again ? 'Rientro nella sala…' : 'Entro nella sala…');
    const attempt = async (work) => {
      const s = this.opening = this.#make(open); s.saved = saved; this.refresh();
      try { await work(s); } catch (error) { s.close(); if (this.opening === s) this.opening = null; throw error; }
      if (this.opening !== s) { s.close(); throw Object.assign(new Error(''), { type: 'closed' }); }
      this.opening = null; this.session = s;
      return s;
    };
    try {
      if (role === 'host') await this.#claim(attempt, code, token, saved);
      else if (!open) await attempt((s) => s.join(code, { patient: true }));
      else for (let i = 0; ; i++) {
        if (i || !lead) try { await attempt((s) => s.join(code)); break; } catch (e) { if (!['peer-unavailable', 'timeout'].includes(e.type) || i > 4) throw e; }
        try { await attempt((s) => s.host(code, random('k'))); break; } catch (e) { if (e.type !== 'unavailable-id') throw e; }
      }
      this.status(''); this.#remember();
    } catch (error) { if (error.type !== 'closed') { this.status(error.message); this.#forget(); } }
    this.refresh();
  }
  /** La propria sala privata: il codice può risultare occupato per un minuto, finché il servizio non dimentica la vecchia pagina. */
  async #claim(attempt, code, token, saved) {
    for (let i = 0; ; i++) {
      try { await attempt((s) => s.host(code, token, saved)); return; } catch (e) {
        if (e.type === 'unavailable-id' && code in HARBOURS) { await attempt((s) => s.join(code, { patient: true })); return; }
        if (!['unavailable-id', 'network'].includes(e.type) || !code || i > 25) throw e;
        const pause = this.opening = { close() {} }; this.status('Riapro la tua sala…'); this.refresh();
        await new Promise((r) => { setTimeout(r, 3500); });
        if (this.opening !== pause) throw Object.assign(new Error(''), { type: 'closed' });
      }
    }
  }
  open() { return this.#enter(null, { role: 'host' }); }
  harbour(code) { return this.#enter(code); }
  enter(text) {
    const code = cleanCode(text);
    if (code.length !== CODE_LENGTH) { this.status(`Il codice ha ${CODE_LENGTH} caratteri.`); $('roomCode').focus(); return undefined; }
    return this.#enter(code);
  }
  leave() {
    const s = this.session ?? this.opening;
    this.session = this.opening = null;
    s?.close(); this.#forget(); this.status(''); this.refresh();
  }

  /* ---- memoria della sala ---- */
  #remember() {
    const s = this.session;
    if (!s?.code) return;
    const other = read(long, RECORD);
    if (other && other.tab !== this.tab && other.code === s.code && other.pid === this.pid && Date.now() - other.beat < ALIVE) { s.onEnd = () => {}; this.session = null; s.transport.close(); s.ended = true; this.status('La sala è aperta in un’altra scheda.'); this.refresh(); this.onEnd('', 'taken'); return; }
    write(long, RECORD, { code: s.code, role: s.hosting ? 'host' : 'guest', token: s.token, pid: this.pid, tab: this.tab, at: Date.now(), beat: Date.now(), saved: s.save() });
  }
  #forget() {
    const record = read(long, RECORD);
    if (record?.tab === this.tab) write(long, RECORD, null);
    if (/sala=/.test(location.hash)) { try { history.replaceState(null, '', location.pathname + location.search); } catch { /* non importa */ } }
    $('roomCode').value = '';
  }
  #tend() {
    const { session } = this;
    if (session) { session.tend(); if (this.session === session && ((this.turn = (this.turn ?? 0) + 1) % 2 || document.hidden)) this.#remember(); }
    const watching = !session && !this.opening && this.settings.mode === 'online' && !$('menu').hidden && !document.hidden;
    if (watching && !this.watcher) this.#watch(); else if (!watching && this.watcher) { this.watcher.close(); this.watcher = null; }
  }
  /** Il telefono ha sospeso la pagina e ora ci si torna, oppure sta per sospenderla. */
  wake() { this.session?.transport.wake(); this.session?.tend(); this.watcher?.refresh?.(); }
  sleep() { if (this.session) { this.#remember(); const r = read(long, RECORD); if (r?.tab === this.tab) write(long, RECORD, { ...r, beat: 0 }); } }

  /* ---- elenco delle sale pubbliche ---- */
  #watch() {
    const t = this.watcher = this.transport();
    t.browse(Object.keys(HARBOURS), (code, info) => {
      const n = Math.min(FLEET, Math.max(0, Math.round(+info?.n || 0)));
      put($(`port-${code}`), !n ? 'Vuota: entra e guida tu' : `${n} ${n === 1 ? 'giocatore' : 'giocatori'}, ${info.race ? 'in regata' : 'in attesa'}${COURSES[info.course] ? `, ${COURSES[info.course].name.toLowerCase()}` : ''}${Number.isFinite(info.tws) ? `, ${Math.round(info.tws)} nodi` : ''}`);
      $(`port-${code}`).classList.toggle('busy', !!n);
    }).catch((error) => { for (const code of Object.keys(HARBOURS)) put($(`port-${code}`), 'Non riesco a vedere chi c’è'); if (!this.session) this.status(error.message); });
  }

  async invite() {
    const { code, open } = this.session, name = HARBOURS[code];
    // Un link apre direttamente la sala solo se il gioco sta su un sito; da file o da Claude si manda il codice.
    const site = !window.claude?.use && /^https?:$/.test(location.protocol) ? `${location.origin}${location.pathname}` : null, url = site && (open ? site : `${site}#sala=${code}`);
    const text = open ? `Regata su Class40 Ocean Master: scegli "Con gli amici" ed entra nella sala pubblica ${name}` : url ? `Regata su Class40 Ocean Master. Codice della sala: ${code}` : `Regata su Class40 Ocean Master: apri il gioco, scegli "Con gli amici" e scrivi il codice ${code}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share(url ? { text, url } : { text });
      else { await navigator.clipboard.writeText(url ? `${text}\n${url}` : text); this.status('Invito copiato: incollalo in un messaggio.'); }
    } catch (error) { if (error.name !== 'AbortError') this.status(url ? `Manda agli amici questo link: ${url}` : `Dai agli amici il codice ${code}.`); }
  }

  /** Aggiorna la sala sullo schermo. */
  refresh() {
    const s = this.session, guest = s && !s.hosting;
    $('doorway').hidden = !!s || !!this.opening; $('room').hidden = !s; $('cancelJoin').hidden = !this.opening;
    this.onChange?.();
    if (!s) return;
    put($('codeLabel'), s.open ? 'Sala pubblica' : 'Codice della sala'); put($('codeOut'), HARBOURS[s.code] ?? s.code ?? ''); $('codeOut').classList.toggle('name', s.open);
    $('crewList').replaceChildren(...s.crew.map((c, i) => {
      const li = document.createElement('li'), dot = document.createElement('i'), name = document.createElement('span'), role = document.createElement('small');
      dot.style.background = `#${livery(i).color.toString(16).padStart(6, '0')}`; name.textContent = c.name; role.textContent = [i === 0 && 'comitato', c.id === s.pid && 'tu', (c.away || (i === 0 && s.down)) && 'lontano dal gioco'].filter(Boolean).join(', ');
      li.append(dot, name, role);
      if (s.hosting && i) { const out = document.createElement('button'); out.type = 'button'; out.textContent = 'Togli'; out.setAttribute('aria-label', `Togli ${c.name} dalla sala`); out.onclick = () => s.remove(c.id); li.append(out); }
      return li;
    }));
    const { cfg } = s, pc = cfg ? Math.min(cfg.rivals, FLEET - s.crew.length) : 0;
    put($('raceCard'), s.late ? 'C’è una regata in corso: entri alla prossima.' : guest && cfg ? `${COURSES[cfg.courseId].name}, vento ${Math.round(cfg.conditions.tws)} nodi${COURSES[cfg.courseId].legs.length && pc ? `, più ${pc} ${pc === 1 ? 'barca' : 'barche'} del computer` : ''}.` : s.hosting ? (s.crew.length > 1 ? 'Scegli percorso e vento qui sotto, poi dai il via.' : s.open ? 'Guidi tu: scegli percorso e vento. Chi entra lo vedi qui.' : 'Manda il codice agli amici. Puoi uscire dal gioco e tornare: la sala resta tua.') : '');
  }
}
