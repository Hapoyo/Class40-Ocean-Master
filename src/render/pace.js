/**
 * Ritmo dei fotogrammi. Disegnare meno spesso e solo quanto serve è ciò che fa risparmiare più batteria.
 * - `due` lascia passare un fotogramma solo quando è ora, anche su schermi a 90 o 120 Hz.
 * - `judge` misura se il dispositivo tiene il ritmo e propone di ridurre o rialzare la risoluzione.
 */
const WINDOW = 40;          // fotogrammi per ogni giudizio
const SETTLE = 4;           // fotogrammi da ignorare dopo un cambio
const STEPS = [1, 0.88, 0.77, 0.68, 0.6]; // frazioni della risoluzione scelta

export class Pacer {
  constructor() { this.last = 0; this.level = 0; this.fails = 0; this.skip = 0; this.good = 0; this.poor = 0; this.times = []; this.clock = 0; }
  get scale() { return STEPS[this.level]; }
  /** Secondi dall'ultimo fotogramma disegnato, oppure 0 se non è ancora il momento. */
  due(now, fps) {
    const gap = now - this.last;
    if (fps <= 0 || gap < 1000 / fps - 3) return 0;
    this.last = now;
    return gap / 1000;
  }
  reset() { this.times.length = 0; this.good = this.poor = this.fails = 0; }
  /** Ritorna 'scala' se la risoluzione è cambiata, 'meno' se non basta più e va ridotta la qualità, altrimenti null. */
  judge(dt, fps) {
    this.clock += dt;
    if (dt > 0.5) { this.times.length = 0; return null; } // pagina ripresa dopo una sosta
    if (this.skip > 0) { this.skip--; return null; } // il cambio di risoluzione costa un fotogramma: non è lentezza
    this.times.push(dt);
    if (this.times.length < WINDOW) return null;
    const pace = [...this.times].sort((a, b) => a - b)[Math.floor(WINDOW * 0.6)] * fps; // 1 = ritmo pieno
    this.times.length = 0;
    if (pace > 1.28) {
      this.good = 0;
      if (this.level < STEPS.length - 1) {
        // Appena rialzata e già non regge: la prossima prova si fa molto più tardi, perché ogni cambio è uno scatto.
        if (this.clock - (this.raised ?? -1e9) < 45) this.fails++;
        this.level++; this.skip = SETTLE; return 'scala';
      }
      if (++this.poor >= 3) { this.poor = 0; return 'meno'; }
      return null;
    }
    this.poor = 0; this.good++;
    // Dopo un po' di calma si riprova a salire. A ogni prova fallita l'attesa raddoppia, fino a rinunciare per la regata.
    if (this.level > 0 && this.good >= 8 * 3 ** Math.min(this.fails, 5)) { this.good = 0; this.level--; this.raised = this.clock; this.skip = SETTLE; return 'scala'; }
    return null;
  }
}
