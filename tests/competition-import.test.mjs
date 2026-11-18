import test from 'node:test';
import assert from 'node:assert/strict';
import { loadV3Content, validateV3Content } from '../scripts/v3-content-validation.mjs';
import { chunkRecords, clampPageIndex } from '../src/lib/credential-pagination.ts';

const snapshot = await loadV3Content();
const published = snapshot.competitions.filter(({ data }) => !data.draft).sort((a, b) => a.data.order - b.data.order);

test('real competitions retain regional winner first and two participant records without publishing historical examples', () => {
  assert.deepEqual(published.map(({ id, data }) => [id, data.outcome]), [
    ['astra-honda-sdgs-future-leaders-2026', 'winner'],
    ['fnc-robot-transporter-2026', 'participant'],
    ['technocorner-transporter-2025', 'participant'],
  ]);
  assert.equal(published[0].data.copy.id.status, 'Juara 1 Regional');
  assert.equal(snapshot.competitions.filter(({ data }) => data.isDummy && !data.draft).length, 0);
  assert(published.every(({ data }) => !data.isDummy && data.photos.length === 3));
  assert.equal(validateV3Content(snapshot).competitions, 3);
  for (const { data } of published) {
    assert(data.photos.every(photo => photo.kind === 'photo' && photo.src.startsWith('/assets/competitions/')));
    assert.equal(data.photos[2].fit, 'contain');
  }
});

test('competition validation permits future real entries and pages while rejecting placeholders and invalid fit', () => {
  const future = structuredClone(snapshot);
  for (let index = 0; index < 4; index++) {
    const record = structuredClone(published[0]);
    record.id = `future-event-${index + 1}`;
    record.source = record.id + '.json';
    record.data.order = 100 + index;
    future.competitions.push(record);
  }
  assert.equal(validateV3Content(future).competitions, 7);
  assert.deepEqual(chunkRecords(future.competitions.filter(({ data }) => !data.draft), 3).map(page => page.length), [3, 3, 1]);
  assert.equal(clampPageIndex(8, 3), 2);
  assert.equal(clampPageIndex(-1, 3), 0);
  const photo = future.competitions.find(({ data }) => !data.draft && !data.isDummy).data.photos[0];
  photo.fit = 'stretch';
  assert.throws(() => validateV3Content(future), /fit harus cover atau contain/);
  photo.fit = 'cover';
  Object.assign(photo, { kind: 'placeholder', src: 'assets/placeholders/skill-control.svg' });
  assert.throws(() => validateV3Content(future), /kompetisi nyata terbit harus memakai foto asli/);
});
