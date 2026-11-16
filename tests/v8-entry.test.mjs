import test from 'node:test';
import assert from 'node:assert/strict';
import { createV8EntryLedger, resolveV8Motion } from '../src/lib/v8-entry-state.mjs';

test('entrance policy requires an explicit supported accent and defaults to immediate', () => {
  for (const value of [undefined, null, '', 'rise', 'Sequence', 'fade ', 'immediate', 'sequence']) {
    assert.equal(resolveV8Motion(value), 'immediate');
  }
  assert.equal(resolveV8Motion('fade'), 'fade');
});

test('Fade-only and immediate readiness never require an Animated phase', () => {
  const ledger = createV8EntryLedger();
  assert.equal(ledger.finish('native-dialog', undefined, 'policy-immediate').phase, 'done');
  assert.equal(ledger.snapshot('native-dialog').generation, 0);
  const fade = ledger.begin('whole-card');
  ledger.transition('whole-card', fade.generation, 'fading');
  assert.equal(ledger.finish('whole-card', fade.generation, 'fade-complete').phase, 'done');
  assert.equal(ledger.transition('whole-card', fade.generation, 'animating'), false);
  assert.equal(ledger.finish('whole-card', fade.generation + 1, 'stale'), false);
});

test('V8 entry ledger accepts one real Fade completion per document unit', () => {
  const ledger = createV8EntryLedger(['archive:title']);
  const begun = ledger.begin('archive:title');

  assert.equal(begun.phase, 'preparing');
  assert.equal(ledger.transition('archive:title', begun.generation, 'fading').phase, 'fading');
  assert.equal(ledger.transition('archive:title', begun.generation, 'animating'), false);
  assert.equal(ledger.finish('archive:title', begun.generation, 'complete').phase, 'done');
  assert.equal(ledger.begin('archive:title'), undefined);
});

test('V8 entry ledger rejects skipped phases and stale callbacks', () => {
  const ledger = createV8EntryLedger();
  const begun = ledger.begin('project:sample');

  assert.equal(ledger.transition('project:sample', begun.generation, 'animating'), false);
  assert.equal(ledger.transition('project:sample', begun.generation + 1, 'fading'), false);
  assert.equal(ledger.current('project:sample', begun.generation, 'preparing'), true);
  assert.equal(ledger.finish('project:sample', begun.generation + 1, 'stale'), false);
  assert.equal(ledger.state('project:sample'), 'preparing');
});

test('V8 interaction can consume an unseen unit and prevent a later replay', () => {
  const ledger = createV8EntryLedger();
  assert.equal(ledger.finish('project:action', undefined, 'interaction').phase, 'done');
  assert.equal(ledger.begin('project:action'), undefined);
  assert.equal(ledger.snapshot('project:action').reason, 'interaction');
});

test('V8 generation is unique across separately registered units', () => {
  const ledger = createV8EntryLedger(['first']);
  const first = ledger.begin('first');
  ledger.register('second');
  const second = ledger.begin('second');

  assert.ok(second.generation > first.generation);
  assert.equal(ledger.current('first', first.generation, 'preparing'), true);
  assert.equal(ledger.current('second', second.generation, 'preparing'), true);
});
