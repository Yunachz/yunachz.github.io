import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadV3Content, validateV3Content } from '../scripts/v3-content-validation.mjs';
import { buildCredentialDisplayPages } from '../src/lib/credential-pagination.ts';

const source = await loadV3Content();
const records = source.credentials.filter(({ data }) => data.draft === false)
  .sort((a, b) => a.data.order - b.data.order);
const expected = [
  ['plc-maintenance', 2], ['aston-ojt', 2], ['lsk-kebtke', 2],
  ['samsung-code-kickstart-2026', 2], ['autocad-industrial-2026', 2],
  ['fnc-robot-transporter-2026', 1], ['astra-honda-sdgs-future-leaders-2026', 1],
  ['startup-101-panitia-2025', 1], ['autocad-electrical-2025', 2],
  ['technocorner-transporter-2025', 1], ['data-analytics', 1],
  ['electrical-training-2023', 2], ['ic3-digital-literacy', 1],
  ['pijar-olimpiade-siswa-cerdas-2022', 1],
];

test('fourteen authentic credentials retain the pinned three, evidence-based chronology and 6+6+2 pages', () => {
  assert.deepEqual(records.map(({ id, data }) => [id, data.pages.length]), expected);
  const samples = source.credentialSamples.filter(({ data }) => data.draft === false);
  assert.equal(samples.length, 0);
  assert.equal(source.credentialSamples.length, 2);
  assert.deepEqual(buildCredentialDisplayPages(records, samples).map(({ items }) => items.length), [6, 6, 2]);
  assert.equal(validateV3Content(source).credentials, 14);
});

test('all twenty-one original pages use full local images and downloads contain PDF bytes', async () => {
  assert.equal(records.flatMap(({ data }) => data.pages).length, 21);
  for (const { id, data } of records) {
    assert.equal(data.media.kind, 'photo');
    assert.match(data.media.src, /-preview\.webp$/);
    assert.ok(data.media.width > data.media.height, id);
    assert.equal(data.document, `/assets/certificates/${id}.pdf`);
    const pdf = await readFile(`public${data.document}`);
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', id);
    for (const [index, page] of data.pages.entries()) {
      assert.equal(page.src, `/assets/certificates/${id}-page-${index + 1}.webp`);
      assert.ok(page.width >= 1200 && page.height >= 1200, page.src);
      assert.ok(page.alt.id.includes(`halaman ${index + 1}`));
      assert.ok(page.alt.en.includes(`page ${index + 1}`));
    }
  }
  for (const id of ['plc-maintenance', 'autocad-industrial-2026']) {
    assert.ok(records.find((record) => record.id === id).data.pages.every((page) => page.height > page.width));
  }
});

test('ambiguous and event-only dates remain absent from issue metadata', () => {
  for (const id of ['plc-maintenance', 'astra-honda-sdgs-future-leaders-2026',
    'startup-101-panitia-2025', 'autocad-electrical-2025', 'autocad-industrial-2026',
    'technocorner-transporter-2025']) {
    assert.equal(records.find((record) => record.id === id).data.issuedAt, undefined, id);
  }
  assert.equal(records.find(({ id }) => id === 'astra-honda-sdgs-future-leaders-2026').data.issuer, undefined);
  assert.equal(records.find(({ id }) => id === 'samsung-code-kickstart-2026').data.issuedAt, '2026-10-31');
  assert.equal(records.find(({ id }) => id === 'electrical-training-2023').data.issuedAt, '2023-12-29');
  assert.ok(records.every(({ data }) => data.verifyUrl === undefined));
});
