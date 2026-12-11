import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { messages } from '../src/lib/i18n.ts';
import { loadV3Content } from '../scripts/v3-content-validation.mjs';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map(([, name]) => name).sort().join(',');

test('Indonesian and English dictionaries keep the same keys and placeholders', () => {
  assert.deepEqual(Object.keys(messages.id).sort(), Object.keys(messages.en).sort());
  for (const key of Object.keys(messages.id)) {
    assert.equal(placeholders(messages.id[key]), placeholders(messages.en[key]), key);
  }
});

test('representative Indonesian wording stays idiomatic and consistent', () => {
  const id = messages.id;
  assert.equal(id['nav.skills'], 'Keahlian');
  assert.equal(id['skills.tab'], 'Keahlian');
  assert.equal(id['software.tab'], 'Perangkat lunak');
  assert.equal(id['skills.title'], 'Keahlian yang saya kembangkan');
  assert.equal(id['projects.pause'], 'Jeda galeri proyek');
  assert.equal(id['projects.play'], 'Lanjutkan galeri proyek');
  assert.match(id['contact.intro'], /Saya terbuka untuk berdiskusi\.$/);
  assert.equal(id['education.title'], 'Pendidikan dan pelatihan');
  assert.equal(id['credentials.open'], 'Lihat sertifikat {title}');
  assert.ok(!('skills.collapse' in id), 'a selected Skills card never collapses itself');
});

test('English copy is untouched by the Indonesian pass', () => {
  assert.equal(messages.en['nav.skills'], 'Capabilities');
  assert.equal(messages.en['skills.title'], 'What I can do');
  assert.equal(messages.en['projects.pause'], 'Pause project motion');
  assert.equal(messages.en['skills.expand'], 'Read about {title}');
});

test('layout hard-codes the same locale toggle label as the dictionary', async () => {
  const layout = await read('src/layouts/PortfolioLayoutV3.astro');
  assert.ok(layout.includes(`aria-label="${messages.id['locale.idActiveSwitchToEn']}"`));
});

test('Indonesian content uses lift consistently and has no doubled certificate nouns', async () => {
  const source = await loadV3Content();
  const idText = JSON.stringify([
    source.skills.map(({ data }) => data.copy.id),
    source.skillGroups.map(({ data }) => data.copy.id),
    source.projects.map(({ data }) => data.copy.id),
    source.credentials.map(({ data }) => [data.media.alt?.id, data.pages?.map((page) => page.alt?.id)]),
  ]);
  assert.doesNotMatch(idText, /elevator/i);
  assert.doesNotMatch(idText, /sertifikat Sertifikat/i);
  assert.doesNotMatch(idText, /Embedded Sistem/);
});

test('Projects measure after html.js applies the carousel layout', async () => {
  const ui = await read('src/scripts/v3-ui.ts');
  const jsClass = ui.indexOf("root.classList.add('js')");
  const firstMeasure = ui.indexOf('\nupdateProjectState(false);');
  assert.ok(jsClass > 0 && firstMeasure > 0);
  assert.ok(jsClass < firstMeasure, 'the js class must precede the first geometry read');
  assert.equal(ui.split("root.classList.add('js')").length, 2);
});

test('first Skills card renders open and only the server marks a default', async () => {
  const home = await read('src/components/HomePageV3.astro');
  assert.match(home, /const isDefaultOpen = groupIndex === 0;/);
  assert.match(home, /data-active=\{String\(isDefaultOpen\)\}/);
  assert.match(home, /aria-expanded=\{isDefaultOpen \? 'true' : 'false'\}/);
  const css = await read('src/styles/v3.css');
  assert.match(css, /:root:not\(\.js\) \.skill-card\[data-active='true'\] \.skill-card__label \{ opacity: 1; \}/);
});

test('rail reveals share one mask across every loop copy and survive the wrap seam', async () => {
  const enhancement = await read('src/components/V8EntryEnhancement.jsx');
  assert.match(enhancement, /aliases\.filter\(alias => !elements\.includes\(alias\)\)/);
  const controller = await read('src/scripts/v8-entry.ts');
  assert.match(controller, /aliases: elements,/);
  assert.match(controller, /const visible = group\.filter\(exposed\);/);
  assert.doesNotMatch(controller, /element === entries\.get\(id\) && exposed\(element\)/);
  const home = await read('src/components/HomePageV3.astro');
  assert.match(home, /data-v8-motion="fade" data-v8-initial data-v8-entry=\{`project:\$\{data\.slug\}`\}/);
  const experience = await read('src/components/PortfolioExperience.jsx');
  assert.match(experience, /data-v8-entry="experience:prism" data-v8-motion="fade" data-v8-fade-target data-v8-initial/);
});
