import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
// Run the shipped pure geometry, not a duplicate implementation. Rendering is
// exercised separately against the production build with native browser input.
const source = (await readFile(new URL('../src/components/user-components/PrismCarousel.tsx', import.meta.url), 'utf8'))
  .replace(/^import .*$/gm, '');
const code = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022, jsx: ts.JsxEmit.React } }).outputText;
const { computeMetrics, layoutImages } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
const settings = { aspect: 1.5, size: .82, neighborScale: .66, gap: 14 };

test('Prism keeps usable active images from 288px phones to wide desktop containers', () => {
  for (const width of [288, 358, 712, 768, 1160, 1440, 1864, 1920]) {
    const m = computeMetrics(width, width < 400 ? 360 : 540, 0, settings);
    assert(m.Wa >= Math.min(240, width * .7), `active image collapsed at ${width}`);
    assert(m.Wa <= width, `image exceeds container at ${width}`);
    assert(m.Ha > 150);
    const boxes = layoutImages(0, 6, true, m, .2);
    assert(boxes.some(box => box.index === 0 && Math.abs(box.o) === 0));
    assert(boxes.length >= 3, 'responsive neighbors remain visible');
  }
});

test('Prism packing keeps rounded image boxes separated throughout interrupted travel', () => {
  const m = computeMetrics(1160, 540, 0, settings);
  for (const position of [-2.2, -.51, -.01, 0, .01, .49, .51, 1.2, 5.99, 9.3]) {
    const boxes = layoutImages(position, 6, true, m, .2).sort((a, b) => a.x - b.x);
    for (let i = 1; i < boxes.length; i++) assert(boxes[i].x - boxes[i - 1].x - boxes[i - 1].w >= 13.99);
    for (const box of boxes) assert([box.x, box.y, box.w, box.h, box.alpha].every(Number.isFinite));
  }
});

test('Prism layout crosses loop boundaries continuously and respects non-loop endpoints', () => {
  const m = computeMetrics(358, 360, 0, settings);
  const left = layoutImages(5.999, 6, true, m, .2).find(box => box.index === 0);
  const right = layoutImages(6.001, 6, true, m, .2).find(box => box.index === 0);
  assert(Math.abs(left.x - right.x) < 1);
  assert(layoutImages(0, 6, false, m, .2).every(box => box.index >= 0 && box.index <= 5));
  assert(!layoutImages(0, 6, false, m, .2).some(box => box.o < 0));
});
