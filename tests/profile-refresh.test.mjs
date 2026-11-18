import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { loadV3Content, validateV3Content } from '../scripts/v3-content-validation.mjs';

const source = await loadV3Content();
const profile = source.siteEntries.find(({ data }) => data.kind === 'profile').data;
const published = entries => entries.filter(({ data }) => data.draft === false);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('single original English CV retains supplied bytes and both old documents remain available', async () => {
  assert.equal(hash(await readFile(`public/${profile.cv}`)), '6de6b2b9c53c01a59183b34b5c01a0bd669d09199c679ce2ab9e8d7fd233330f');
  for (const file of ['cv-muhammad-fajar-sodik.pdf', 'cv-muhammad-fajar-sodik-id.pdf']) assert.ok((await readFile(`public/assets/documents/${file}`)).length > 0);
  assert.equal(profile.cvLanguage, 'en');
  assert.equal(profile.cvByLocale.id, profile.cv);
  assert.equal(profile.cvByLocale.en, profile.cv);
  const unlabeled = structuredClone(source);
  delete unlabeled.siteEntries.find(({ data }) => data.kind === 'profile').data.cvLanguage;
  assert.throws(() => validateV3Content(unlabeled), /metadata bahasa/);
  const badScale = structuredClone(source);
  badScale.siteEntries.find(({ data }) => data.kind === 'profile').data.gpaScale = 3;
  assert.throws(() => validateV3Content(badScale), /gpaScale/);
});

test('six requested experiences retain truthful dates and research omits unsupplied duties', async () => {
  const entries = published(source.experience);
  assert.deepEqual(entries.map(({ id }) => id).sort(), ['aston-ojt', 'hari-listrik-webinar', 'intelligent-control-research', 'ksm-iot', 'ksm-mekatronika', 'synergy-fest']);
  const research = entries.find(({ id }) => id === 'intelligent-control-research').data;
  assert.deepEqual(research.dates, { start: '2026-10', kind: 'ongoing' });
  assert.equal(research.mediaFit, 'contain');
  assert.equal(research.mediaBackground, 'white');
  assert.deepEqual(research.sourcePages, []);
  for (const locale of ['id', 'en']) {
    assert.deepEqual(research.copy[locale].details, []);
    assert.equal(research.copy[locale].role, undefined);
  }
  assert.equal(hash(await readFile(`public${research.media.src}`)), '7882a031d3bb34ba87d4379423a072b5c74b645928af9887448fe983da19fc76');
  const mekatronika = entries.find(({ id }) => id === 'ksm-mekatronika').data;
  assert.match(mekatronika.copy.en.details.join(' '), /Altium/);
  assert.doesNotMatch(JSON.stringify(mekatronika), /Proteus/);
  for (const { data } of entries) assert.equal(data.media.kind, 'photo');
});

test('five public engineering projects carry pinned source links and correct simulation scope', () => {
  const projects = published(source.projects);
  assert.deepEqual(projects.map(({ data }) => data.slug).sort(), ['aquasync-ph-stabilizer', 'fuzzy-fire-suppression', 'lora-sentinel', 'plc-multi-elevator', 'smart-trash-bin']);
  for (const { data } of projects) {
    assert.match(data.repositoryUrl, /^https:\/\/github\.com\/Yunachz\//);
    assert.match(data.sourceCommit, /^[a-f0-9]{40}$/);
    assert.ok(data.sourceLinks.every(link => link.url.includes(`/${data.sourceCommit}/`)));
  }
  const plc = projects.find(({ data }) => data.slug === 'plc-multi-elevator').data;
  assert.equal(plc.sourceCommit, '0bc602bd8689a18a162a1a8357c03212c278f5fe');
  assert.match(plc.copy.en.summary, /single three-floor elevator simulation/);
  assert.match(plc.copy.en.paragraphs.join(' '), /simultaneous requests still requires simulation testing/);
  assert.equal(source.projects.find(({ data }) => data.slug === 'kafe-kekinian-pos').data.draft, true);
});

test('current skills map Altium, maintenance, control and C++ while preserving old drafts', () => {
  const skills = new Map(published(source.skills).map(({ id, data }) => [id, data]));
  for (const id of ['altium-pcb-design', 'electrical-maintenance', 'control-systems', 'cpp', 'plc']) assert.ok(skills.has(id));
  for (const id of ['electrical-engineering', 'electrical-installations', 'proteus-pcb-learning']) assert.equal(source.skills.find(entry => entry.id === id).data.draft, true);
  assert.match(skills.get('altium-pcb-design').copy.en.summary, /Altium/);
  assert.match(skills.get('machine-learning-learning').copy.en.summary, /on a PC/);
  assert.doesNotThrow(() => validateV3Content(source));
});

test('automation keeps PLC simulation scope and supplied category images while preserving media history', () => {
  const groups = published(source.skillGroups);
  assert.equal(groups.length, 4);
  assert.equal(published(source.skills).length, 10);
  const automation = groups.find(({ id }) => id === 'automation-instrumentation').data;
  assert.deepEqual(automation.skillIds, ['plc']);
  assert.deepEqual(automation.chips.map(chip => chip.label.en), ['PLC · LAD']);
  assert.match(automation.copy.en.summary, /single three-floor elevator simulation.*virtual Siemens S7-1200/);
  assert.equal(source.skillGroups.find(({ id }) => id === 'media-documentation').data.draft, true);
  assert.equal(source.skills.find(({ id }) => id === 'editing').data.draft, true);
  for (const { data } of groups) {
    assert.match(data.media.src, /^\/assets\/skills\/group-/);
    assert.match(data.media.alt.en, /^Illustrative /);
  }
  const invalid = structuredClone(source);
  invalid.skillGroups.find(({ id }) => id === 'automation-instrumentation').data.media.alt.en = '';
  assert.throws(() => validateV3Content(invalid), /media.alt.en/);
});
