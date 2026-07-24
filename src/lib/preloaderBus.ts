type Listener = () => void;

let done = false;
const listeners = new Set<Listener>();

/** Sinaliza que o preloader terminou, liberando as intros da página. */
export function markPreloaderDone() {
  if (done) return;
  done = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}

export function isPreloaderDone() {
  return done;
}

/**
 * Registra um callback para quando o preloader terminar.
 * Se já terminou, executa imediatamente. Retorna função de unsubscribe.
 */
export function onPreloaderDone(callback: Listener): () => void {
  if (done) {
    callback();
    return () => {};
  }
  listeners.add(callback);
  return () => listeners.delete(callback);
}
