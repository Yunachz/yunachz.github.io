const PHASES = Object.freeze(['unseen', 'preparing', 'fading', 'done']);
const NEXT_PHASE = Object.freeze({
  unseen: ['preparing', 'done'],
  preparing: ['fading', 'done'],
  fading: ['done'],
  done: [],
});

const normalizeId = (value) => String(value ?? '').trim();

// Entrance motion is an explicit accent. Unknown and newly inserted owners are
// ready immediately, regardless of any legacy presentation shells they retain.
export function resolveV8Motion(value) {
  return value === 'fade' ? value : 'immediate';
}

export function createV8EntryLedger(ids = []) {
  const entries = new Map();
  let nextGeneration = 0;

  const ensure = (value) => {
    const id = normalizeId(value);
    if (!id) return undefined;
    if (!entries.has(id)) entries.set(id, { id, phase: 'unseen', generation: 0, reason: undefined });
    return entries.get(id);
  };

  const snapshot = (entry) => entry ? { ...entry } : undefined;

  ids.forEach(ensure);

  return {
    register(id) {
      return snapshot(ensure(id));
    },
    begin(id) {
      const entry = ensure(id);
      if (!entry || entry.phase !== 'unseen') return undefined;
      entry.phase = 'preparing';
      entry.generation = ++nextGeneration;
      entry.reason = undefined;
      return snapshot(entry);
    },
    transition(id, generation, phase) {
      const entry = ensure(id);
      if (!entry || entry.generation !== generation || !PHASES.includes(phase)) return false;
      if (!NEXT_PHASE[entry.phase].includes(phase)) return false;
      entry.phase = phase;
      return snapshot(entry);
    },
    finish(id, generation, reason = 'complete') {
      const entry = ensure(id);
      if (!entry || entry.phase === 'done') return false;
      if (generation !== undefined && entry.generation !== generation) return false;
      if (!NEXT_PHASE[entry.phase].includes('done')) return false;
      entry.phase = 'done';
      entry.reason = reason;
      return snapshot(entry);
    },
    state(id) {
      return entries.get(normalizeId(id))?.phase;
    },
    current(id, generation, phase) {
      const entry = entries.get(normalizeId(id));
      return Boolean(entry && entry.generation === generation && (phase === undefined || entry.phase === phase));
    },
    snapshot(id) {
      return snapshot(entries.get(normalizeId(id)));
    },
    all() {
      return Array.from(entries.values(), snapshot);
    },
  };
}
