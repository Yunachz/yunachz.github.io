import { Component, useEffect, useMemo, useRef, useState } from 'react';
import FadeContent from './react-bits/v8/FadeContent.jsx';
import { finishV6HeadingTyping, startV6HeadingTyping } from '../scripts/v6-entrance';
import { createV8EntryController } from '../scripts/v8-entry';

const FADE_SETTINGS = Object.freeze({
  effect: 'mist',
  duration: 1.8,
  ease: 'power2.out',
  stagger: 0.1,
  threshold: 0.1,
});

function trace(element, id, generation, type, detail = {}) {
  const eventDetail = { id, generation, type, at: performance.now(), ...detail };
  element.dispatchEvent(new CustomEvent('portfolio:v8-entry-trace', { bubbles: true, detail: eventDetail }));
}

class EntryErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    this.props.onError(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ownedTargets(owners, attribute) {
  const selector = `[${attribute}]`;
  return owners.flatMap(owner => owner.matches(selector) ? [owner]
    : Array.from(owner.querySelectorAll(selector)).filter(target => target.closest('[data-v8-entry]') === owner));
}

function FadeEntryRunner({ change, controller }) {
  const { id, generation, element } = change;
  const targets = useMemo(() => ownedTargets(change.elements?.length ? change.elements : [element], 'data-v8-fade-target'), [element, generation]);
  const fadeRef = useRef(null);
  const heading = element.matches('[data-v8-heading]') ? element : null;
  const headingStarted = useRef(false);
  const settle = () => {
    fadeRef.current?.finish?.();
    if (heading) finishV6HeadingTyping(heading);
  };
  useEffect(() => {
    if (!targets.length) controller.finish(id, generation, 'missing-fade-targets', false);
  }, [targets, controller, id, generation]);
  if (!targets.length || change.phase === 'done') return null;
  return (
    <EntryErrorBoundary onError={() => controller.finish(id, generation, 'component-error')}>
      <FadeContent
        {...FADE_SETTINGS}
        trigger="mount"
        once
        externalTargets={targets}
        controlRef={fadeRef}
        onStart={() => {
          if (!controller.bindControl(id, generation, { finish: settle })) return;
          const duration = fadeRef.current?.timeline?.totalDuration?.() ?? FADE_SETTINGS.duration;
          if (!controller.startFade(id, generation, duration)) return;
          trace(element, id, generation, 'fade-start', { fadeDuration: duration, targetCount: targets.length, motion: 'fade' });
          if (heading && !headingStarted.current) {
            headingStarted.current = true;
            const locale = document.documentElement.dataset.locale === 'en' ? 'en' : 'id';
            startV6HeadingTyping(
              heading, locale,
              () => trace(element, id, generation, 'heading-typed'),
              () => controller.finish(id, generation, 'heading-layout-change'),
            );
          }
        }}
        onComplete={() => {
          trace(element, id, generation, 'fade-complete', { targetProgress: fadeRef.current?.getTargetProgress?.() ?? [], motion: 'fade' });
          // Upstream settles its masks after this callback; dispose only after it
          // returns, and reject callbacks from interrupted/replaced bindings.
          queueMicrotask(() => {
            const current = controller.state(id);
            if (current?.generation === generation && current.phase === 'fading') controller.finish(id, generation, 'fade-complete', false);
          });
        }}
      />
    </EntryErrorBoundary>
  );
}

export default function V8EntryEnhancement() {
  const controllerRef = useRef(null);
  const [activeEntries, setActiveEntries] = useState([]);

  useEffect(() => {
    const controller = createV8EntryController({
      onChange(change) {
        if (change.phase === 'done' && change.element.matches('[data-v8-heading]')) {
          finishV6HeadingTyping(change.element);
        }
        setActiveEntries((current) => {
          const remaining = current.filter((entry) => entry.id !== change.id);
          return change.phase === 'done' ? remaining : [...remaining, change];
        });
      },
    });
    controllerRef.current = controller;
    controller.start();
    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  return activeEntries.map((change) => (
    <FadeEntryRunner key={`${change.id}:${change.generation}`} change={change} controller={controllerRef.current} />
  ));
}
