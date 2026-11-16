import { headingTiming, headingVisibleCount, segmentGraphemes } from '../lib/v6-entrance-state.mjs';
import type { Locale } from '../lib/i18n';

type EntryId = string;
type HeadingRecord = {
  text: string;
  source: HTMLSpanElement;
  visual: HTMLSpanElement;
  characters: HTMLSpanElement[];
  frame?: number;
  resizeObserver?: ResizeObserver;
  typing: boolean;
};

const headingRecords = new WeakMap<HTMLElement, HeadingRecord>();
const activeHeadings = new Set<HTMLElement>();
let currentLocale: Locale = 'id';
export function scheduleV6EntranceScan(): void {
  document.dispatchEvent(new Event('portfolio:v8-entry-scan'));
}

export function finishV6Entrance(id: string): void {
  document.dispatchEvent(new CustomEvent('portfolio:v8-entry-finish', { detail: { id } }));
}

function entryId(element: HTMLElement): EntryId | undefined {
  return element.dataset.v8Entry?.trim();
}

export function initializeV6Entrances(): void {
  syncV6HeadingText(currentLocale);
}

function cancelHeadingWork(heading: HTMLElement, record: HeadingRecord): void {
  if (record.frame !== undefined) window.cancelAnimationFrame(record.frame);
  delete record.frame;
  record.resizeObserver?.disconnect();
  delete record.resizeObserver;
  record.typing = false;
  activeHeadings.delete(heading);
  heading.removeAttribute('data-v6-typing');
}

function makeHeadingRecord(heading: HTMLElement, text: string, locale: Locale, revealAll: boolean): HeadingRecord {
  let source = heading.querySelector<HTMLSpanElement>(':scope > .v6-heading__source');
  if (!source) {
    source = document.createElement('span');
    source.className = 'v6-heading__source';
    heading.prepend(source);
  }
  let visual = heading.querySelector<HTMLSpanElement>('.v6-heading__visual');
  if (!visual) {
    visual = document.createElement('span');
    visual.className = 'v6-heading__visual';
    visual.setAttribute('aria-hidden', 'true');
    heading.append(visual);
  }
  source.textContent = text;
  visual.setAttribute('aria-hidden', 'true');
  const graphemes = segmentGraphemes(text, locale);
  let characters = Array.from(visual.querySelectorAll<HTMLSpanElement>(':scope > .v6-heading__grapheme'));
  const existingText = characters.map((character) => character.textContent ?? '').join('');
  if (existingText !== text || characters.length !== graphemes.length) {
    characters = graphemes.map((grapheme) => {
      const character = document.createElement('span');
      character.className = 'v6-heading__grapheme';
      character.textContent = grapheme ?? '';
      return character;
    });
    visual.replaceChildren(...characters);
  }
  if (revealAll) characters.forEach((character) => { character.dataset.visible = 'true'; });
  heading.dataset.v6Ready = 'true';
  heading.dataset.v6HeadingState = revealAll ? 'done' : 'unseen';
  const record: HeadingRecord = {
    text,
    source,
    visual,
    characters,
    typing: false,
  };
  headingRecords.set(heading, record);
  return record;
}

function ownsHeadingNodes(heading: HTMLElement, record: HeadingRecord): boolean {
  return record.source.parentElement === heading
    && record.visual.isConnected
    && heading.contains(record.visual);
}

function finishHeading(heading: HTMLElement): void {
  const record = headingRecords.get(heading);
  if (record) {
    cancelHeadingWork(heading, record);
    record.characters.forEach((character) => { character.dataset.visible = 'true'; });
  }
  heading.removeAttribute('data-v6-typing');
  heading.dataset.v6HeadingState = 'done';
  if (entryId(heading) === 'hero:title') {
    delete document.documentElement.dataset.v6EntrancePreflight;
  }
}

function prepareHeading(heading: HTMLElement, locale: Locale): HeadingRecord | undefined {
  const source = heading.querySelector<HTMLElement>(':scope > .v6-heading__source');
  const text = locale === 'id'
    ? source?.dataset.copyId ?? heading.dataset.copyId
    : source?.dataset.copyEn ?? heading.dataset.copyEn;
  if (typeof text !== 'string') return undefined;

  const id = entryId(heading);
  const state = heading.dataset.v8Phase;
  const current = headingRecords.get(heading);
  const nodesIntact = current ? ownsHeadingNodes(heading, current) : false;

  if (current?.text === text && nodesIntact) {
    if (state === 'done' && current.typing) finishHeading(heading);
    return current;
  }

  const consumed = state === 'done' || Boolean(current && current.text !== text && ['preparing', 'fading'].includes(state ?? ''));
  if (current) cancelHeadingWork(heading, current);
  if (consumed && id) finishV6Entrance(id);
  const record = makeHeadingRecord(heading, text, locale, consumed);
  if (consumed) {
    heading.dataset.v6HeadingState = 'done';
    heading.dataset.v6State = 'done';
  }
  return record;
}

export function syncV6HeadingText(locale: Locale): void {
  currentLocale = locale;
  document.querySelectorAll<HTMLElement>('[data-v6-heading]').forEach((heading) => {
    prepareHeading(heading, locale);
  });
}

export function finishV6HeadingTyping(heading: HTMLElement): void {
  finishHeading(heading);
}

export function startV6HeadingTyping(
  heading: HTMLElement,
  locale: Locale,
  onComplete: () => void,
  onInterrupt: () => void,
): void {
  const record = prepareHeading(heading, locale);
  if (!record || record.typing || record.characters.length === 0) {
    onComplete();
    return;
  }

  record.typing = true;
  heading.dataset.v6Typing = 'true';
  heading.dataset.v6HeadingState = 'typing';
  activeHeadings.add(heading);
  const timing = headingTiming(record.characters.length, heading.tagName === 'H1');
  const generation = record;
  const startedAt = performance.now();
  const firstCharacter = record.characters[0];
  if (firstCharacter) firstCharacter.dataset.visible = 'true';
  const initialWidth = heading.getBoundingClientRect().width;

  const stopClock = () => {
    if (record.frame !== undefined) window.cancelAnimationFrame(record.frame);
    delete record.frame;
    record.resizeObserver?.disconnect();
    delete record.resizeObserver;
    record.typing = false;
    activeHeadings.delete(heading);
  };

  if ('ResizeObserver' in window) {
    record.resizeObserver = new ResizeObserver(() => {
      if (headingRecords.get(heading) !== generation || !record.typing) return;
      if (Math.abs(heading.getBoundingClientRect().width - initialWidth) > 1) onInterrupt();
    });
    record.resizeObserver.observe(heading);
  }

  const revealFrame = (timestamp: number): void => {
    if (headingRecords.get(heading) !== generation || !record.typing) return;
    const elapsed = Math.max(0, timestamp - startedAt);
    const visibleCount = headingVisibleCount(elapsed, timing.interval, record.characters.length);
    for (let index = 0; index < visibleCount; index += 1) {
      const character = record.characters[index];
      if (character) character.dataset.visible = 'true';
    }
    if (visibleCount >= record.characters.length || elapsed >= timing.duration) {
      record.characters.forEach((character) => { character.dataset.visible = 'true'; });
      stopClock();
      heading.dataset.v6HeadingState = 'typed';
      onComplete();
      return;
    }
    record.frame = window.requestAnimationFrame(revealFrame);
  };

  record.frame = window.requestAnimationFrame(revealFrame);
}
