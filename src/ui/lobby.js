/**
 * Sale d'attesa delle regate fra amici, dentro il menu.
 * Pubbliche: quattro porti fissi, sempre in elenco, con i nomi di chi c'è. Private: si entra solo col codice.
 * Se chi guida se ne va, la guida passa al primo dell'elenco e nessuno esce. Chi ricarica la pagina, la chiude o perde la linea
 * ritrova da solo la sala e la barca; chi è uscito apposta trova il pulsante per rientrare.
 */
import { BOATS, cleanBoat } from '../boats/index.js';
import { COURSES } from '../race/course.js';
import { FLEET, livery } from '../race/race.js';
import { Session, cleanName } from '../net/session.js';
import { every } from '../net/ticker.js';
import { CODE_LENGTH, HARBOURS, chooseTransport, cleanCode, newCode } from '../net/transport.js';
import { saveSettings } from '../services/storage.js';
import { VERSION, newer } from '../services/version.js';
import { $, put } from './dom.js';
import { renewal } from './home.js';

const RECORD = 'class40-sala:', PID = 'class40-pid';
const KEEP = 6 * 3.6e6;  // per quanto si ricorda la sala dopo l'ultima volta
const read = (box, key) => { try { return JSON.parse(box()?.getItem(key) ?? 'null'); } catch { return null; } };
const write = (box, key, value) => { try { if (value) box().setItem(key, JSON.stringify(value)); else box().removeItem(key); } catch { /* memoria chiusa: si gioca lo stesso */ } };
const long = () => localStorage, short = () => sessionStorage;
const list = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`);
const roomName = (code) => HARBOURS[code] ?? code;

/**
 * Chi sono: la stessa persona a ogni ritorno con questo browser, ma due schede aperte insieme sono due persone.
 * Un lucchetto del browser dice se l'identità è già in uso; si apre da solo quando la scheda si chiude.
 */
async function identify() {
  const hold = (id) => new Promise((done) => {
    if (!navigator.locks) { done(Date.now() - (read(long, RECORD + id)?.beat ?? 0) > 6000); return; }
    navigator.locks.request(`class40-${id}`, { ifAvailable: true }, (lock) => { done(!!lock); return lock ? new Promise(() => {}) : undefined; }).catch(() => done(true));
  });
  const mine = read(short, PID), usual = read(long, PID);
  for (const id of [mine, mine, usual]) { // due volte la propria: dopo una ricarica il lucchetto può aprirsi con un attimo di ritardo
    if (typeof id !== 'string') continue;
    if (await hold(id)) { write(short, PID, id); return id; }
    await new Promise((r) => { setTimeout(r, 250); });
  }
  const id = `g${Math.random().toString(36).slice(2, 12)}`;
  await hold(id); write(short, PID, id); if (!usual) write(long, PID, id);
  return id;
}

export class Lobby {
  constructor(settings, { onRace, onLobby, onEnd, onNotice, onChange, onLead, onOpen, transport = chooseTransport }) {
    Object.assign(this, { settings, onRace, onLobby, onEnd, onNotice, onChange, onLead, onOpen, transport, session: null, opening: null });
    $('myName').value = settings.name; $('myName').oninput = () => { settings.name = $('myName').value; this.watcher?.greet(cleanName(settings.name, '')); };
    $('openRoom').onclick = () => this.open();
    $('joinRoom').onclick = () => this.enter($('roomCode').value);
    $('roomCode').oninput = () => { $('roomCode').value = $('roomCode').value.toUpperCase(); };
    for (const id of ['myName', 'roomCode']) $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (id === 'roomCode') this.enter($('roomCode').value); else e.target.blur(); } });
    $('leaveRoom').onclick = () => this.leave(); $('cancelJoin').onclick = () => this.leave();
    $('invite').onclick = () => this.invite(); $('back').onclick = () => this.#return(this.last);
    $('harbours').replaceChildren(...Object.entries(HARBOURS).map(([code, name]) => {
      const li = document.createElement('li'), button = document.createElement('button'), text = document.createElement('b'), note = document.createElement('small');
      text.textContent = name; note.id = `port-${code}`; note.textContent = 'Guardo chi c’è…'; button.type = 'button';
      button.onclick = () => this.harbour(code); button.append(text, note); li.append(button); return li;
    }));
    // Col battito del worker la sala resta viva anche con la scheda in secondo piano.
    every(1000, () => this.#tend());
  }
  /** Da chiamare quando il gioco è pronto: si rientra da soli dove si era rimasti. */
  async resume() {
    const invited = cleanCode(/sala=([A-Za-z0-9]+)/.exec(location.hash)?.[1]);
    this.pid = await identify();
    try { for (const key of Object.keys(localStorage)) if (key === 'class40-sala' || (key.startsWith(RECORD) && Date.now() - (read(long, key)?.at ?? 0) > KEEP)) localStorage.removeItem(key); } catch { /* memoria chiusa */ }
    this.last = read(long, RECORD + this.pid);
    const { last } = this;
    if (invited && invited !== last?.code) { $('roomCode').value = invited; this.onOpen(); if (cleanName(this.settings.name, '')) this.enter(invited); else { this.status('Scrivi il tuo nome e premi Entra.'); $('myName').focus(); } } else if (last && (!last.left || invited)) { this.onOpen(); this.#return(last, true); }
    this.refresh();
  }
  get active() { return !!this.session; }
  get hosting() { return !!this.session?.hosting; }
  status(text) { put($('netStatus'), text); }

  #make(open) {
    const s = new Session(this.transport(this.pid), { pid: this.pid, name: this.settings.name, open });
    s.onChange = () => { if (this.session === s) this.refresh(); };
    s.onRace = (race) => { this.session = s; this.opening = null; this.onRace(race, s); this.refresh(); };
    s.onLobby = () => { this.refresh(); this.onLobby(); };
    s.onNotice = (text, alert) => { if (this.session === s) { this.status(text); this.onNotice(text, alert); } };
    s.onWait = () => { if (this.opening === s) this.status(`Nella sala ${s.code} per ora non c’è nessuno. Entro appena arriva qualcuno. Intanto controlla il codice.`); };
    s.onLead = (cfg) => { if (this.session === s || this.opening === s) { this.session = s; this.onLead(cfg); } };
    s.onEnd = (text, why) => this.#ended(s, text, why);
    return s;
  }
  #ended(s, text, why) {
    if (this.session !== s && this.opening !== s) return;
    this.session = this.opening = null;
    if (why === 'out' || why === 'taken') this.#forget(); else this.#step();
    this.onEnd(text, why); this.status(why === 'taken' ? 'Sei entrato da un’altra scheda o da un altro dispositivo.' : text); this.refresh();
  }
  async #enter(code, { lead, owner = null, saved = null, again = false } = {}) {
    if (this.opening || this.session || !this.pid) return;
    const name = cleanName(this.settings.name, '');
    if (!name) { this.status('Scrivi prima il tuo nome.'); $('myName').focus(); return; }
    this.settings.name = name; $('myName').value = name; saveSettings(this.settings);
    this.status(again ? 'Rientro nella sala…' : lead && !(code in HARBOURS) ? 'Apro la sala…' : 'Entro nella sala…');
    const s = this.opening = this.#make(code in HARBOURS); this.refresh();
    try {
      await s.enter(code, { lead, owner, saved });
      if (this.opening !== s && this.session !== s) { s.close(); return; }
      this.opening = null; this.session = s; this.status(''); this.#remember();
    } catch (error) {
      if (this.opening === s || this.session === s) { this.opening = this.session = null; this.status(error.type === 'closed' ? '' : error.message); }
      s.close();
    }
    this.refresh();
  }
  open() { return this.#enter(newCode(), { lead: true }); }
  harbour(code) { const { last } = this; return this.#enter(code, { lead: true, saved: last?.code === code ? last.saved : null }); }
  enter(text) {
    const code = cleanCode(text);
    if (code.length !== CODE_LENGTH) { this.status(`Il codice ha ${CODE_LENGTH} caratteri.`); $('roomCode').focus(); return undefined; }
    return this.#enter(code, { lead: this.last?.code === code && this.last.role === 'host', owner: this.last?.code === code ? this.last.owner : null });
  }
  #return(last, again = true) { return last && this.#enter(last.code, { lead: last.code in HARBOURS || last.role === 'host', owner: last.owner, saved: last.saved, again }); }
  leave() {
    const s = this.session ?? this.opening, inside = !!this.session;
    if (inside) this.#remember();
    this.session = this.opening = null;
    s?.close(); if (inside) this.#step(); this.status(''); this.refresh();
  }

  /* ---- memoria della sala ---- */
  #remember() {
    const s = this.session;
    if (!s?.code) return;
    this.last = { code: s.code, role: s.hosting ? 'host' : 'guest', owner: s.owner, at: Date.now(), beat: Date.now(), saved: s.save() };
    write(long, RECORD + this.pid, this.last);
  }
  /** Uscito apposta: non si rientra da soli, ma il pulsante per tornare resta. */
  #step() { if (this.last) { this.last = { ...this.last, left: 1 }; write(long, RECORD + this.pid, this.last); } this.#clean(); }
  #forget() { this.last = null; write(long, RECORD + this.pid, null); this.#clean(); }
  #clean() {
    if (/sala=/.test(location.hash)) { try { history.replaceState(null, '', location.pathname + location.search); } catch { /* non importa */ } }
    $('roomCode').value = '';
  }
  #tend() {
    const { session } = this;
    if (session) { session.tend(); if (this.session === session && ((this.turn = (this.turn ?? 0) + 1) % 3 === 0 || document.hidden)) this.#remember(); }
    const watching = !session && !this.opening && this.pid && this.settings.mode === 'online' && !$('menu').hidden && !document.hidden;
    if (watching && !this.watcher) this.#watch(); else if (!watching && this.watcher) { this.watcher.close(); this.watcher = null; this.#versions(); }
  }
  /** Il telefono ha sospeso la pagina e ora ci si torna, oppure sta per sospenderla. */
  wake() { this.session?.transport.wake(); this.session?.tend(); this.watcher?.wake(); }
  sleep() { if (this.session) this.#remember(); }

  /* ---- chi è online ---- */
  #watch() {
    const t = this.watcher = this.transport(this.pid), codes = Object.keys(HARBOURS);
    t.onStrangers = (list) => { if (this.watcher === t) { t.strangers = list; this.#versions(); } };
    const unknown = (text) => { for (const code of codes) put($(`port-${code}`), text); put($('people'), ''); };
    t.browse(codes, (news) => {
      if (this.watcher !== t) return;
      if (!news) { unknown('Linea caduta, riprovo…'); return; }
      const online = news.people.map((n) => cleanName(n, '')).filter(Boolean).map((n) => `${n} (nel menu)`);
      for (const code of codes) {
        const info = news.rooms[code], note = $(`port-${code}`), n = Math.min(FLEET, Math.max(0, Math.round(+info?.n || 0)));
        const names = (Array.isArray(info?.names) ? info.names.slice(0, FLEET) : []).map((x) => cleanName(x));
        online.push(...names.map((x) => `${x} (${HARBOURS[code]})`));
        put(note, info === undefined ? 'Guardo chi c’è…' : !n ? 'Vuota: entra e guida tu' : `${names.length ? list(names) : `${n} ${n === 1 ? 'giocatore' : 'giocatori'}`}, ${info.race ? 'in regata' : 'in attesa'}${COURSES[info.course] ? `. ${BOATS[cleanBoat(info.boat)].name}, ${info.course === 'mio' ? 'percorso disegnato' : COURSES[info.course].name.toLowerCase()}` : ''}${Number.isFinite(info.tws) ? `, ${Math.round(info.tws)} nodi` : ''}`);
        note.classList.toggle('busy', !!n);
      }
      put($('people'), online.length ? `Online adesso: ${list(online.slice(0, 14))}${online.length > 14 ? ` e altri ${online.length - 14}` : ''}.` : 'Online adesso ci sei solo tu.');
    }, cleanName(this.settings.name, '')).catch((error) => {
      if (error.type === 'closed') return;
      unknown('Non riesco a vedere chi c’è'); if (!this.session) this.status(error.message);
      if (this.watcher === t) setTimeout(() => { if (this.watcher === t) this.watcher = null; }, 15000); // si riprova più tardi
    });
  }

  async invite() {
    const { code, open } = this.session, name = HARBOURS[code];
    // Un link apre direttamente la sala solo se il gioco sta su un sito; da file o da Claude si manda il codice.
    const site = !window.claude?.use && /^https?:$/.test(location.protocol) ? `${location.origin}${location.pathname}` : null, url = site && (open ? site : `${site}#sala=${code}`);
    const text = open ? `Regata su Class40 Ocean Master: tocca "Con gli amici" ed entra nella sala pubblica ${name}` : url ? `Regata su Class40 Ocean Master. Codice della sala: ${code}` : `Regata su Class40 Ocean Master: apri il gioco, tocca "Con gli amici" e scrivi il codice ${code}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share(url ? { text, url } : { text });
      else { await navigator.clipboard.writeText(url ? `${text}\n${url}` : text); this.status('Invito copiato: incollalo in un messaggio.'); }
    } catch (error) { if (error.name !== 'AbortError') this.status(url ? `Manda agli amici questo link: ${url}` : `Dai agli amici il codice ${code}.`); }
  }

  /** Con versioni diverse del gioco si corre con qualche differenza, o non ci si vede proprio: si dice chi deve ricaricare. */
  #versions() {
    const s = this.session ?? this.opening, apart = ((s ?? this.watcher)?.strangers ?? []).map(({ name, v }) => ({ name: cleanName(name), v })), crew = (s?.crew ?? []).filter((c) => c.id !== s.pid && !c.away).map((c) => ({ name: c.name, v: s.versionOf(c.id) })).filter((c) => c.v !== undefined);
    const last = [...crew, ...apart].reduce((v, c) => (newer(c.v, v) ? c.v : v), VERSION), late = crew.filter((c) => newer(last, c.v)), lost = apart.filter((c) => newer(last, c.v));
    const say = (who, one, many) => who.length && `${list(who.map((c) => c.name))} ${who.length === 1 ? one : many}.`;
    renewal('sala', newer(last, VERSION) ? `C’è chi ha la versione ${last}, tu hai la ${VERSION}${s ? '. Ricaricando ritrovi la sala' : ''}.` : '');
    put($('versionNote'), [say(lost, 'ha una versione vecchia del gioco e non vi vedete: deve ricaricare la pagina', 'hanno una versione vecchia del gioco e non vi vedete: devono ricaricare la pagina'), say(late, 'ha una versione vecchia del gioco: deve ricaricare la pagina. Intanto si può correre, con qualche differenza', 'hanno una versione vecchia del gioco: devono ricaricare la pagina. Intanto si può correre, con qualche differenza')].filter(Boolean).join(' '));
  }

  /** Aggiorna la sala sullo schermo. */
  refresh() {
    const s = this.session, guest = s && !s.hosting;
    $('doorway').hidden = !!s || !!this.opening; $('room').hidden = !s;
    $('back').hidden = !this.last || !!s || !!this.opening; if (this.last) put($('back'), `${this.last.saved?.race ? 'Rientra in regata' : 'Rientra in sala'}: ${roomName(this.last.code)}`);
    this.#versions(); this.onChange?.();
    if (!s) return;
    put($('codeLabel'), s.open ? 'Sala pubblica' : 'Codice della sala'); put($('codeOut'), roomName(s.code) ?? ''); $('codeOut').classList.toggle('name', s.open);
    $('crewList').replaceChildren(...s.crew.map((c, i) => {
      const li = document.createElement('li'), dot = document.createElement('i'), name = document.createElement('span'), role = document.createElement('small');
      dot.style.background = `#${livery(i).color.toString(16).padStart(6, '0')}`; li.classList.toggle('away', !!c.away); name.textContent = c.name; role.textContent = [i === 0 && 'comitato', c.id === s.pid && 'tu', c.away && 'lontano dal gioco'].filter(Boolean).join(', ');
      li.append(dot, name, role);
      if (s.hosting && i) { const out = document.createElement('button'); out.type = 'button'; out.textContent = '×'; out.setAttribute('aria-label', `Togli ${c.name} dalla sala`); out.onclick = () => s.remove(c.id); li.append(out); }
      return li;
    }));
    put($('crewCount'), s.down ? 'Linea caduta, riprovo…' : s.late ? 'C’è una regata in corso senza barche libere: entri alla prossima.' : guest ? '' : s.present > 1 ? 'Guidi tu: quando siete pronti dai il via.' : s.open ? 'Ci sei solo tu, quindi guidi tu. Chi entra lo vedi qui.' : 'Manda il codice agli amici. Puoi uscire dal gioco e tornare: la sala resta tua.');
  }
}
