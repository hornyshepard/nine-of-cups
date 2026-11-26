// node:events for the on-device build: the few methods app.js uses.
export class EventEmitter {
  #on = new Map();
  setMaxListeners() { return this; }
  on(name, fn) { (this.#on.get(name) ?? this.#on.set(name, new Set()).get(name)).add(fn); return this; }
  off(name, fn) { this.#on.get(name)?.delete(fn); if (!this.#on.get(name)?.size) this.#on.delete(name); return this; }
  removeListener(name, fn) { return this.off(name, fn); }
  emit(name, ...args) {
    const fns = this.#on.get(name);
    if (!fns) return false;
    for (const fn of [...fns]) fn(...args);
    return true;
  }
}
