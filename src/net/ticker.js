/**
 * Battito regolare anche con la pagina in secondo piano. I browser rallentano i timer delle schede nascoste
 * fino a uno al minuto: un piccolo worker no. Dove i worker sono vietati si usa il timer normale.
 */
let worker = null, count = 0;
const jobs = new Map();

function start() {
  if (worker !== null) return;
  try {
    const url = URL.createObjectURL(new Blob(['const t={};onmessage=({data:[id,ms]})=>{clearInterval(t[id]);delete t[id];if(ms)t[id]=setInterval(()=>postMessage(id),ms)}'], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = ({ data }) => jobs.get(data)?.run();
    worker.onerror = () => { worker = false; for (const job of jobs.values()) job.plain(); };
  } catch { worker = false; }
}
/** Chiama `run` ogni `ms` millisecondi. Ritorna la funzione che smette. */
export function every(ms, run) {
  const id = ++count, job = { run, plain() { job.timer = setInterval(run, ms); job.timer.unref?.(); } };
  if (typeof Worker === 'function' && typeof document === 'object') start(); else worker = false;
  jobs.set(id, job);
  if (worker) worker.postMessage([id, ms]); else job.plain();
  return () => { jobs.delete(id); clearInterval(job.timer); if (worker) worker.postMessage([id, 0]); };
}
