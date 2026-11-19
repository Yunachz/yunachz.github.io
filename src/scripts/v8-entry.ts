import { createV8EntryLedger, resolveV8Motion } from '../lib/v8-entry-state.mjs';

type Phase = 'unseen' | 'preparing' | 'fading' | 'done';
type Motion = 'immediate' | 'fade';
type EntryControl = { finish?: () => void };
type Change = {
  id: string;
  element: HTMLElement;
  elements: HTMLElement[];
  phase: Phase;
  generation: number;
  motion: Motion;
  reason?: string;
  at: number;
  detail?: Record<string, unknown>;
};
type ControllerOptions = {
  root?: Document;
  onChange?: (change: Change) => void;
};

const ENTRY_SELECTOR = '[data-v8-entry]';
const PREPARE_TIMEOUT_MS = 1500;
const WATCHDOG_GRACE_MS = 750;
const PREPAINT_DEADLINE_MS = 1800;

/** Consume content before native pagination/filter exposure, including pre-bootstrap input. */
export function consumeV8Entries(container: HTMLElement | null | undefined) {
  if (!container) return;
  const nodes = [...container.querySelectorAll<HTMLElement>(ENTRY_SELECTOR)];
  if (container.matches(ENTRY_SELECTOR)) nodes.unshift(container);
  nodes.forEach(node => { node.dataset.v8Consumed = 'true'; });
  document.dispatchEvent(new CustomEvent('portfolio:v8-entry-consume', { detail: { nodes } }));
}

function clips(value: string): boolean {
  return value === 'hidden' || value === 'clip' || value === 'auto' || value === 'scroll';
}

function visibleTop(): number {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header) return 0;
  const rect = header.getBoundingClientRect();
  return rect.top <= 1 && rect.bottom > 0 ? Math.min(window.innerHeight, rect.bottom) : 0;
}

function measurable(entry: HTMLElement): boolean {
  if (entry.closest('dialog, [role="dialog"], [popover], .site-header')) return false;
  if (!entry.isConnected || entry.closest('[hidden], [inert]')) return false;
  if (entry.hasAttribute('data-v8-portrait-live') && entry.dataset.lanyardState !== 'ready') return false;
  // Rail copies are decorative accessible-tree aliases, but can be the visible physical card.
  const hiddenAncestor = entry.closest('[aria-hidden="true"]');
  if (hiddenAncestor && !((entry.hasAttribute('data-v8-alias') || entry.hasAttribute('data-v8-decoration')) && hiddenAncestor === entry)) return false;
  const details = entry.closest('details:not([open])');
  if (details && !entry.closest('summary')) return false;
  const skill = entry.closest<HTMLElement>('[data-skill-card]');
  if (entry.hasAttribute('data-v8-skill-detail') && skill?.dataset.active !== 'true') return false;
  const dialog = document.querySelector<HTMLDialogElement>('dialog[open]');
  if (dialog && !dialog.contains(entry)) return false;
  const box = entry.getBoundingClientRect();
  if (box.width <= 0 || box.height <= 0 || entry.getClientRects().length === 0) return false;

  let left = Math.max(0, box.left);
  let right = Math.min(document.documentElement.clientWidth, box.right);
  let top = Math.max(entry.closest('.site-header') ? 0 : visibleTop(), box.top);
  let bottom = Math.min(window.innerHeight, box.bottom);
  for (let node: HTMLElement | null = entry; node; node = node.parentElement) {
    const style = getComputedStyle(node);
    // Whole-card Fade owns its temporary concealment. Eligibility continues to
    // use this stable, untransformed box and the real native ancestor clipping;
    // the effect's own hidden first frame must not cancel itself as left-view.
    const ownFadeConcealment = node === entry && entry.dataset.v8Motion === 'fade'
      && entry.hasAttribute('data-v8-fade-target')
      && (entry.hasAttribute('data-v8-armed') || ['preparing', 'fading'].includes(entry.dataset.v8Phase ?? ''));
    if (style.display === 'none' || (!ownFadeConcealment
      && (style.visibility === 'hidden' || style.visibility === 'collapse' || Number.parseFloat(style.opacity) <= 0.001))) return false;
    if (node === entry) continue;
    if (!clips(style.overflowX) && !clips(style.overflowY)) continue;
    const rect = node.getBoundingClientRect();
    const clipLeft = rect.left + node.clientLeft;
    const clipTop = rect.top + node.clientTop;
    if (clips(style.overflowX)) {
      left = Math.max(left, clipLeft);
      right = Math.min(right, clipLeft + node.clientWidth);
    }
    if (clips(style.overflowY)) {
      top = Math.max(top, clipTop);
      bottom = Math.min(bottom, clipTop + node.clientHeight);
    }
  }
  const width = right - left;
  const height = bottom - top;
  // Eligibility is first positive clipped exposure. Waiting for an area or a
  // 90%-viewport line lets already-readable SSR content get hidden on scroll.
  return width > 0 && height > 0;
}

export function createV8EntryController({ root = document, onChange = () => {} }: ControllerOptions = {}) {
  const ledger = createV8EntryLedger();
  const entries = new Map<string, HTMLElement>();
  const aliases = new Map<string, HTMLElement[]>();
  const modes = new Map<string, Motion>();
  const controls = new Map<string, { generation: number; control: EntryControl }>();
  const timers = new Map<string, number>();
  const waitingForFonts = new Set<string>();
  const listeners = new AbortController();
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let scanFrame: number | undefined;
  let disposed = false;
  let started = false;

  const notify = (id: string, detail: Record<string, unknown> = {}) => {
    const state = ledger.snapshot(id);
    const element = entries.get(id);
    if (!state || !element) return;
    const elements = aliases.get(id) ?? [element];
    elements.forEach((alias) => {
      alias.dataset.v8Phase = state.phase;
      alias.dataset.v8Generation = String(state.generation);
      if (state.phase === 'done' || state.phase === 'fading') delete alias.dataset.v8Armed;
    });
    const change: Change = {
      id,
      element,
      elements: elements.filter(measurable),
      phase: state.phase as Phase,
      generation: state.generation,
      motion: modes.get(id) ?? 'immediate',
      reason: state.reason,
      at: performance.now(),
      detail,
    };
    element.dispatchEvent(new CustomEvent('portfolio:v8-entry-phase', { bubbles: true, detail: change }));
    try { onChange(change); } catch { /* Rendering subscribers must not own entry state. */ }
  };

  const clearTimer = (id: string) => {
    const timer = timers.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.delete(id);
  };

  const refreshEntries = () => {
    aliases.clear();
    root.querySelectorAll<HTMLElement>(ENTRY_SELECTOR).forEach((element) => {
      if (element.closest('dialog, [role="dialog"], [popover], .site-header')) return;
      const id = element.dataset.v8Entry?.trim();
      if (!id) return;
      const group = aliases.get(id) ?? [];
      group.push(element);
      aliases.set(id, group);
      const state = ledger.register(id)!;
      if (state.phase === 'unseen' && element.hasAttribute('data-v8-initial') && document.documentElement.dataset.v8Prepaint === 'true') element.dataset.v8Armed = '';
      element.dataset.v8Phase = state.phase;
      element.dataset.v8Generation = String(state.generation);
    });
    aliases.forEach((group, id) => {
      const old = entries.get(id);
      // Finish the old binding before attaching a replacement dialog node.
      const phase = ledger.state(id);
      if (old && !old.isConnected && phase !== 'unseen' && phase !== 'done') finish(id, undefined, 'node-replaced');
      entries.set(id, group.find(measurable) ?? group[0]!);
      const mode = resolveV8Motion(group[0]?.dataset.v8Motion) as Motion;
      // A physical alias may never introduce a second policy for one key.
      modes.set(id, group.every(alias => resolveV8Motion(alias.dataset.v8Motion) === mode) ? mode : 'immediate');
      if (modes.get(id) === 'immediate') finish(id, undefined, 'policy-immediate');
      else if (group.some(alias => alias.dataset.v8Consumed === 'true')) finish(id, undefined, 'interaction-content');
      else if (ledger.state(id) === 'unseen') {
        const exposed = group.some(measurable);
        // New/readable SSR units are ingested. Only genuinely unexposed units
        // get armed; a later React commit must never hide something already read.
        if (exposed && !group.some(alias => alias.hasAttribute('data-v8-armed'))) {
          finish(id, undefined, 'already-exposed', false);
        } else if (!motion?.matches) group.forEach(alias => { alias.dataset.v8Armed = ''; });
      }
    });
    entries.forEach((element, id) => {
      if (!aliases.has(id) && !element.isConnected) {
        const phase = ledger.state(id);
        if (phase !== 'unseen' && phase !== 'done') finish(id, undefined, 'node-removed');
        entries.delete(id);
      }
    });
  };

  const finish = (id: string, generation?: number, reason = 'settled', settleControls = true): boolean => {
    const current = ledger.snapshot(id);
    if (!current || current.phase === 'done' || (generation !== undefined && current.generation !== generation)) return false;
    clearTimer(id);
    if (settleControls) {
      const bound = controls.get(id);
      if (bound && bound.generation === current.generation) {
        try { bound.control.finish?.(); } catch { /* Keep failure fail-open; external SSR remains readable. */ }
      }
    }
    controls.delete(id);
    const result = ledger.finish(id, current.generation, reason);
    if (!result) return false;
    notify(id, { reason });
    return true;
  };

  const begin = (id: string) => {
    const element = entries.get(id);
    if (!element) return;
    // An already exposed descendant belongs to its whole parent's entrance.
    // Closed/inactive details remain unseen and can enter on a later exposure.
    let parent = element.parentElement?.closest<HTMLElement>(ENTRY_SELECTOR);
    while (parent) {
      const parentId = parent.dataset.v8Entry;
      const parentPhase = parentId ? ledger.state(parentId) : undefined;
      if (parentPhase === 'preparing' || parentPhase === 'fading') {
        finish(id, undefined, 'covered-by-parent', false);
        return;
      }
      parent = parent.parentElement?.closest<HTMLElement>(ENTRY_SELECTOR);
    }
    const result = ledger.begin(id);
    if (!result) return;
    const generation = result.generation;
    timers.set(id, window.setTimeout(() => finish(id, generation, 'prepare-timeout'), element.hasAttribute('data-v8-initial') ? 500 : PREPARE_TIMEOUT_MS));
    notify(id, { reason: 'visible' });
  };

  const startFade = (id: string, generation: number, fadeDuration: number) => {
    const result = ledger.transition(id, generation, 'fading');
    if (!result) return false;
    clearTimer(id);
    const total = Math.max(0, fadeDuration) + WATCHDOG_GRACE_MS / 1000;
    timers.set(id, window.setTimeout(() => finish(id, generation, 'timeline-watchdog'), total * 1000));
    notify(id, { reason: 'fade-start', fadeDuration, watchdogMs: total * 1000 });
    return true;
  };

  const bindControl = (id: string, generation: number, control: EntryControl) => {
    if (!ledger.current(id, generation) || ledger.state(id) === 'done') return false;
    controls.set(id, { generation, control });
    return true;
  };

  const waitForHeadingFonts = (id: string): boolean => {
    if (!document.fonts || document.fonts.status !== 'loading') return false;
    if (!waitingForFonts.has(id)) {
      waitingForFonts.add(id);
      document.fonts.ready.then(() => {
        waitingForFonts.delete(id);
        const element = entries.get(id);
        if (performance.now() > PREPAINT_DEADLINE_MS && element && measurable(element)) {
          finish(id, undefined, 'late-font-bootstrap', false);
        }
        schedule();
      }).catch(() => {
        waitingForFonts.delete(id);
        schedule();
      });
    }
    return true;
  };

  const scan = () => {
    scanFrame = undefined;
    if (disposed) return;
    refreshEntries();
    if (document.hidden) return;

    if (motion?.matches) {
      entries.forEach((_, id) => {
        const phase = ledger.state(id);
        if (phase === 'preparing' || phase === 'fading') finish(id, undefined, 'reduced-motion');
        else if (phase === 'unseen') finish(id, undefined, 'reduced-motion');
      });
      return;
    }

    entries.forEach((element, id) => {
      const phase = ledger.state(id);
      if ((phase === 'preparing' || phase === 'fading') && !measurable(element)) {
        finish(id, undefined, 'left-view');
      } else if (phase === 'unseen' && measurable(element)) {
        if (modes.get(id) === 'fade' && element.matches('[data-v8-heading]') && waitForHeadingFonts(id)) return;
        begin(id);
      }
    });
  };

  const schedule = () => {
    if (disposed || document.hidden || scanFrame !== undefined) return;
    scanFrame = window.requestAnimationFrame(scan);
  };

  const finishAllActive = (reason: string) => {
    entries.forEach((_, id) => {
      const phase = ledger.state(id);
      if (phase === 'preparing' || phase === 'fading') finish(id, undefined, reason);
    });
  };

  const finishInteraction = (event: Event) => {
    const origin = event.target instanceof Element ? event.target : null;
    let entry = origin?.closest<HTMLElement>(ENTRY_SELECTOR);
    while (entry) {
      const id = entry.dataset.v8Entry?.trim();
      if (id) finish(id, undefined, `interaction:${event.type}`);
      entry = entry.parentElement?.closest<HTMLElement>(ENTRY_SELECTOR);
    }
  };

  const handleVisibility = () => {
    if (document.hidden) finishAllActive('document-hidden');
    else schedule();
  };

  const handleDialog = () => {
    const dialog = root.querySelector<HTMLDialogElement>('dialog[open]');
    if (dialog) {
      entries.forEach((element, id) => {
        const phase = ledger.state(id);
        if ((phase === 'preparing' || phase === 'fading') && !dialog.contains(element)) {
          finish(id, undefined, 'dialog-open');
        }
      });
    }
    schedule();
  };

  const start = () => {
    if (started || disposed) return;
    started = true;
    refreshEntries();
    document.documentElement.dataset.v8Arming = 'true';
    document.documentElement.dataset.v8EntriesReady = 'true';
    if (motion?.matches) {
      entries.forEach((_, id) => {
        finish(id, undefined, 'reduced-motion-load', false);
      });
    } else {
      // Late hydration must not hide a heading that the visitor already read.
      if (performance.now() > PREPAINT_DEADLINE_MS) {
        entries.forEach((element, id) => {
          if (element.matches('[data-v8-heading]') && measurable(element)) {
            finish(id, undefined, 'late-bootstrap', false);
          }
        });
      }
      schedule();
    }
    window.addEventListener('scroll', schedule, { passive: true, signal: listeners.signal });
    document.addEventListener('scroll', schedule, { capture: true, passive: true, signal: listeners.signal });
    window.addEventListener('resize', schedule, { passive: true, signal: listeners.signal });
    window.addEventListener('hashchange', schedule, { signal: listeners.signal });
    window.addEventListener('pageshow', (event) => {
      if ((event as PageTransitionEvent).persisted) {
        finishAllActive('bfcache-restore');
        schedule();
      }
    }, { signal: listeners.signal });
    window.addEventListener('pagehide', (event) => {
      finishAllActive('pagehide');
      if (!(event as PageTransitionEvent).persisted) dispose();
    }, { signal: listeners.signal });
    document.addEventListener('visibilitychange', handleVisibility, { signal: listeners.signal });
    document.addEventListener('pointerdown', finishInteraction, { capture: true, signal: listeners.signal });
    document.addEventListener('focusin', finishInteraction, { capture: true, signal: listeners.signal });
    document.addEventListener('click', finishInteraction, { capture: true, signal: listeners.signal });
    document.addEventListener('portfolio:v8-entry-scan', () => {
      // Inserted native content publishes immediate readiness in this event turn;
      // selected effects still wait for the bounded viewport scan.
      refreshEntries();
      schedule();
    }, { signal: listeners.signal });
    document.addEventListener('portfolio:v8-entry-consume', (event) => {
      refreshEntries();
      const nodes = (event as CustomEvent<{ nodes: HTMLElement[] }>).detail?.nodes ?? [];
      nodes.forEach(node => { if (node.dataset.v8Entry) finish(node.dataset.v8Entry, undefined, 'interaction-content'); });
    }, { signal: listeners.signal });
    document.addEventListener('portfolio:v8-entry-finish', (event) => {
      const id = (event as CustomEvent<{ id: string }>).detail?.id;
      if (id) finish(id, undefined, 'compatibility-finish');
    }, { signal: listeners.signal });
    document.addEventListener('toggle', schedule, { capture: true, signal: listeners.signal });
    // A dialog starts with its existing CSS opacity-0 entrance. Recheck at that
    // actual completion instead of relying on a later scroll to expose its units.
    document.addEventListener('animationend', (event) => {
      if (event.target instanceof Element && event.target.matches('dialog')) schedule();
    }, { capture: true, signal: listeners.signal });
    document.addEventListener('keydown', finishInteraction, { capture: true, signal: listeners.signal });
    document.addEventListener('portfolio:dialog-statechange', handleDialog, { signal: listeners.signal });
    document.addEventListener('v6:lanyard-statechange', (event) => {
      if ((event as CustomEvent<{ status: string }>).detail?.status === 'ready') {
        finish('hero:lanyard', undefined, 'native-scene-ready');
      }
      schedule();
    }, { signal: listeners.signal });
    document.addEventListener('portfolio:localechange', () => finishAllActive('locale-change'), { signal: listeners.signal });
    motion?.addEventListener('change', () => {
      if (motion.matches) finishAllActive('reduced-motion-live');
      schedule();
    }, { signal: listeners.signal });
    if ('MutationObserver' in window) {
      const observer = new MutationObserver(schedule);
      observer.observe(root.body, { subtree: true, childList: true, attributes: true,
        attributeFilter: ['hidden', 'inert', 'open', 'aria-hidden', 'data-active', 'data-menu-open'] });
      listeners.signal.addEventListener('abort', () => observer.disconnect(), { once: true });
    }
    document.fonts?.ready.then(schedule).catch(() => {});
  };

  const dispose = () => {
    if (disposed) return;
    finishAllActive('controller-dispose');
    disposed = true;
    delete document.documentElement.dataset.v8Arming;
    aliases.forEach(group => group.forEach(alias => { delete alias.dataset.v8Armed; }));
    listeners.abort();
    if (scanFrame !== undefined) window.cancelAnimationFrame(scanFrame);
    timers.forEach(timer => window.clearTimeout(timer));
    timers.clear();
    controls.clear();
    waitingForFonts.clear();
  };

  return { start, schedule, finish, startFade, bindControl, state: (id: string) => ledger.snapshot(id), dispose };
}
