/**
 * Ritmo dei fotogrammi. Disegnare meno spesso e solo quanto serve è ciò che fa risparmiare più batteria.
 * - `due` lascia passare un fotogramma solo quando è ora, anche su schermi a 90 o 120 Hz.
 * - `judge` misura se il dispositivo tiene il ritmo e propone di ridurre o rialzare la risoluzione.
 */
const WINDOW = 40;          // fotogrammi per ogni giudizio
const STEPS = [1, 0.88, 0.77, 0.68, 0.6]; // frazioni della risoluzione scelta

export class Pacer {
  constructor() { this.last = 0; this.level = 0; this.ceiling = 0; this.good = 0; this.poor = 0; this.times = []; this.clock = 0; }
  get scale() { return STEPS[this.level]; }
  /** Secondi dall'ultimo fotogramma disegnato, oppure 0 se non è ancora il momento. */
  due(now, fps) {
    const gap = now - this.last;
    if (fps <= 0 || gap < 1000 / fps - 3) return 0;
    this.last = now;
    return gap / 1000;
  }
  reset() { this.times.length = 0; this.good = this.poor = 0; }
  /** Ritorna 'scala' se la risoluzione è cambiata, 'meno' se non basta più e va ridotta la qualità, altrimenti null. */
  judge(dt, fps) {
    this.clock += dt;
    if (dt > 0.5) { this.times.length = 0; return null; } // pagina ripresa dopo una sosta
    this.times.push(dt);
    if (this.times.length < WINDOW) return null;
    const pace = [...this.times].sort((a, b) => a - b)[Math.floor(WINDOW * 0.6)] * fps; // 1 = ritmo pieno
    this.times.length = 0;
    if (pace > 1.28) {
      this.good = 0;
      if (this.level < STEPS.length - 1) { this.level++; this.ceiling = this.level; this.raised = this.clock; return 'scala'; }
      if (++this.poor >= 3) { this.poor = 0; return 'meno'; }
      return null;
    }
    this.poor = 0; this.good++;
    // Dopo un po' di calma si riprova a salire, ma di rado verso un livello che non aveva retto.
    const patience = this.level <= this.ceiling && this.clock - (this.raised ?? -1e9) < 90 ? 40 : 8;
    if (this.level > 0 && this.good >= patience) { this.good = 0; this.level--; return 'scala'; }
    return null;
  }
}
