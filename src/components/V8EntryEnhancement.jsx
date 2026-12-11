import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { createNoiseMask } from './react-bits/v8/fade-noise.mjs';
import { finishV6HeadingTyping, startV6HeadingTyping } from '../scripts/v6-entrance';
import { createV8EntryController } from '../scripts/v8-entry';

const MIST_DURATION = 1.8;
const MIST_FIRST_PROGRESS = 0.28;

function trace(element, id, generation, type, detail = {}) {
  const eventDetail = { id, generation, type, at: performance.now(), ...detail };
  element.dispatchEvent(new CustomEvent('portfolio:v8-entry-trace', { bubbles: true, detail: eventDetail }));
}

function ownedTargets(owners, attribute) {
  const selector = `[${attribute}]`;
  return owners.flatMap(owner => owner.matches(selector) ? [owner]
    : Array.from(owner.querySelectorAll(selector)).filter(target => target.closest('[data-v8-entry]') === owner));
}

function startMist({ id, generation, element, elements, aliases }, controller) {
  // Every physical instance of the key (rail loop copies included) joins this one reveal. An instance that
  // scrolls into view mid-fade then already carries the shared mask instead of appearing sharp.
  const owners = [...elements, ...aliases.filter(alias => !elements.includes(alias))];
  const targets = ownedTargets(elements, 'data-v8-fade-target');
  if (!targets.length) {
    controller.finish(id, generation, 'missing-fade-targets');
    return;
  }

  // A coherent card owns its heading's typing clock and one whole-card mist.
  const headings = ownedTargets([element], 'data-v8-heading');
  const masks = [];
  let timeline;
  const settle = () => {
    timeline?.kill();
    masks.splice(0).forEach(mask => mask.remove());
  };
  if (!controller.bindControl(id, generation, { finish: settle })) return;

  try {
    // Install a partly revealed mist in the same turn that clears arming.
    // The first painted frame already has content, even if GSAP's tick is late.
    const reference = ownedTargets([elements[0]], 'data-v8-fade-target');
    const staged = owners.flatMap(owner => ownedTargets([owner], 'data-v8-fade-target').map((target, index) => {
      const mask = createNoiseMask(target, 'mist', 0, 0, MIST_FIRST_PROGRESS, reference[index] ?? target);
      masks.push(mask);
      return { owner, mask, index };
    }));
    timeline = gsap.timeline({
      paused: true,
      onComplete: () => {
        trace(element, id, generation, 'fade-complete', { targetProgress: masks.map(mask => mask.state.progress), motion: 'fade' });
        controller.finish(id, generation, 'fade-complete');
      },
    });
    staged.forEach(({ owner, mask, index }) => {
      timeline.to(mask.state, {
        progress: 1,
        duration: MIST_DURATION,
        ease: 'power2.out',
        // Off-rail copies keep their progress but skip the filter write until they are shown.
        onUpdate: () => { if (!owner.hidden) mask.render(); },
      }, index * 0.1);
    });
    const duration = timeline.totalDuration();
    if (!controller.startFade(id, generation, duration) || controller.state(id)?.phase !== 'fading') {
      settle();
      return;
    }
    trace(element, id, generation, 'fade-start', { fadeDuration: duration, targetCount: targets.length, motion: 'fade' });

    const locale = document.documentElement.dataset.locale === 'en' ? 'en' : 'id';
    headings.forEach(heading => {
      heading.dataset.v8Motion = 'fade';
      heading.dataset.v8Phase = 'fading';
      startV6HeadingTyping(
        heading, locale,
        () => trace(element, id, generation, 'heading-typed'),
        () => controller.finish(id, generation, 'heading-layout-change'),
      );
    });
    timeline.play();
  } catch {
    controller.finish(id, generation, 'component-error');
  }
}

export default function V8EntryEnhancement() {
  useLayoutEffect(() => {
    const controller = createV8EntryController({
      onChange(change) {
        if (change.phase === 'preparing') startMist(change, controller);
        if (change.phase === 'done') {
          ownedTargets([change.element], 'data-v8-heading').forEach(heading => {
            heading.dataset.v8Phase = 'done';
            finishV6HeadingTyping(heading);
          });
        }
      },
    });
    controller.start();
    return controller.dispose;
  }, []);

  return null;
}
