import { useEffect, useRef, useState } from 'react';
import DotGrid from './react-bits/v8/DotGrid.jsx';
import SwarmCursor from './react-bits/v8/SwarmCursor.jsx';

// A live ref closes the gap between native lifecycle events and React's next commit.
// The effects retain their own simulation, shaders and demand/frame scheduling.
export default function AboutEffects() {
  const hostRef = useRef(null);
  const policy = useRef({ paused: true, reduced: false, coarse: false, reset: 0 });
  const [dark, setDark] = useState(false);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const host = hostRef.current;
    const about = host?.closest('#about');
    if (!host || !about) return;
    const abort = new AbortController();
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = matchMedia('(pointer: coarse)');
    let visible = true;
    let cached = false;
    let dragging = false;
    let previousReduced = motion.matches;
    const update = () => {
      const reduced = motion.matches;
      policy.current = {
        paused: document.hidden || cached || dragging || !visible || Boolean(document.querySelector('dialog[open]')),
        reduced,
        coarse: coarse.matches,
        reset: policy.current.reset + (reduced !== previousReduced || dragging ? 1 : 0),
      };
      previousReduced = reduced;
      host.dataset.policy = reduced ? 'reduced' : policy.current.paused ? 'paused' : 'running';
      host.dataset.coarse = String(coarse.matches);
      host.dispatchEvent(new Event('about:v8-policy'));
    };
    const geometry = () => {
      about.style.setProperty('--about-viewport-width', `${document.documentElement.clientWidth}px`);
    };
    const theme = () => setDark(document.documentElement.dataset.theme === 'dark');
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(about);
    const resize = new ResizeObserver(geometry);
    resize.observe(about);
    resize.observe(document.documentElement);
    const themeObserver = new MutationObserver(theme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const dialogObserver = new MutationObserver(update);
    document.querySelectorAll('dialog').forEach(dialog => dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
    const release = () => { if (dragging) { dragging = false; update(); } };
    about.addEventListener('pointerdown', event => {
      if (event.target instanceof Element && event.target.closest('.lanyard-hit-area')) { dragging = true; update(); }
    }, { capture: true, passive: true, signal: abort.signal });
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) document.addEventListener(name, release, { capture: true, passive: true, signal: abort.signal });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') release(); }, { signal: abort.signal });
    window.addEventListener('blur', release, { signal: abort.signal });
    document.addEventListener('visibilitychange', update, { signal: abort.signal });
    window.addEventListener('pagehide', () => { cached = true; update(); }, { signal: abort.signal });
    window.addEventListener('pageshow', () => { cached = false; geometry(); theme(); update(); }, { signal: abort.signal });
    motion.addEventListener('change', update, { signal: abort.signal });
    coarse.addEventListener('change', update, { signal: abort.signal });
    geometry(); theme(); update();
    return () => {
      policy.current.paused = true;
      host.dispatchEvent(new Event('about:v8-policy'));
      abort.abort(); observer.disconnect(); resize.disconnect(); themeObserver.disconnect(); dialogObserver.disconnect();
    };
  }, []);

  const fail = kind => setFailed(current => ({ ...current, [kind]: true }));
  return <div ref={hostRef} className="about-effects" data-policy="paused" data-failed={Object.keys(failed).join(' ')}>
    {!failed.dots && <DotGrid baseColor="#3a3446" activeColor="#ffffff" shape="circle"
      dotSize={5} gap={18} proximity={140} strength={1} bounce={0.6} tension={0.4}
      returnDuration={0.8} shockRadius={320} shockStrength={5} swell={0.8} stretch={0.5}
      glow={0.5} fade={0} intro={true} lifecycle={policy} interactionRoot="#about" onError={() => fail('dots')} />}
    {!failed.swarm && <SwarmCursor count={800} size={2.6} spread={90} swirl={0.6} clickEffect="burst"
      color={dark ? '#ffffff' : '#1D4ED8'} accentColor={dark ? '#ffffff' : '#60A5FA'} lightMode={!dark}
      hideCursor={false} lifecycle={policy} interactionRoot="#about" onError={() => fail('swarm')} />}
  </div>;
}
