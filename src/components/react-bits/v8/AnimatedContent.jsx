'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const WIPES = {
  up: 'linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  down: 'linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  left: 'linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  right: 'linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  center:
    'radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))'
};

const AnimatedContent = ({
  children,
  container,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  ease = 'power3.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  rotate = 0,
  tilt = 0,
  wipe = 'none',
  threshold = 0.1,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
  trigger = 'scroll',
  once = true,
  scrub = false,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power3.in',
  onStart,
  onComplete,
  onDisappearanceComplete,
  externalTargets,
  controlRef,
  onPrepared,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef(null);
  const callbacksRef = useRef({ onStart, onComplete, onDisappearanceComplete, onPrepared });
  callbacksRef.current = { onStart, onComplete, onDisappearanceComplete, onPrepared };

  useIsomorphicLayoutEffect(() => {
    const boundTargets = Array.isArray(externalTargets)
      ? externalTargets.filter(target => target instanceof Element && target.isConnected)
      : null;
    const el = ref.current || boundTargets?.[0]?.parentElement;
    if (!el || (boundTargets && boundTargets.length === 0)) {
      callbacksRef.current.onComplete?.();
      return undefined;
    }

    let scroller = container || document.getElementById('snap-main-container') || null;
    if (typeof scroller === 'string') scroller = document.querySelector(scroller);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let timeline = null;
    let ctx;
    try {
      ctx = gsap.context(() => {
      const targets = boundTargets || (stagger > 0 && el.children.length ? Array.from(el.children) : [el]);
      const horizontal = direction === 'horizontal';
      const axis = horizontal ? 'x' : 'y';
      const sign = reverse ? -1 : 1;
      const mask = WIPES[wipe];

      if (!boundTargets) gsap.set(el, { visibility: 'visible' });

      if (reduce) {
        if (boundTargets) gsap.set(targets, { clearProps: 'filter,transform,opacity,visibility' });
        callbacksRef.current.onComplete?.();
        return;
      }

      const from = {
        [axis]: distance * sign,
        scale,
        opacity: animateOpacity ? initialOpacity : 1
      };
      const to = {
        [axis]: 0,
        scale: 1,
        opacity: 1,
        duration,
        ease
      };

      if (blur > 0) {
        from.filter = `blur(${blur}px)`;
        to.filter = 'blur(0px)';
      }
      if (rotate) {
        from.rotation = rotate * sign;
        to.rotation = 0;
      }
      if (tilt) {
        const tiltAxis = horizontal ? 'rotationY' : 'rotationX';
        from[tiltAxis] = horizontal ? -tilt * sign : tilt * sign;
        to[tiltAxis] = 0;
        from.transformPerspective = 900;
        to.transformPerspective = 900;
      }
      if (mask) {
        gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
        from['--ac-wipe'] = 0;
        to['--ac-wipe'] = 1;
      }
      if (stagger > 0) to.stagger = { each: stagger, from: staggerFrom };

      const settle = () => {
        if (scrub) return;
        gsap.set(targets, {
          clearProps: mask
            ? 'filter,transform,maskImage,webkitMaskImage'
            : controlRef ? 'filter,transform,opacity,visibility' : 'filter,transform'
        });
      };

      const disappear = () => {
        if (disappearAfter <= 0) return;
        const out = {
          [axis]: -distance * sign,
          scale: 0.8,
          opacity: animateOpacity ? initialOpacity : 0,
          delay: disappearAfter,
          duration: disappearDuration,
          ease: disappearEase,
          onComplete: () => callbacksRef.current.onDisappearanceComplete?.()
        };
        if (blur > 0) out.filter = `blur(${blur}px)`;
        if (stagger > 0) out.stagger = { each: stagger, from: staggerFrom };
        gsap.to(targets, out);
      };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => callbacksRef.current.onStart?.(),
        onComplete: () => {
          callbacksRef.current.onComplete?.();
          settle();
          if (once && !scrub) disappear();
        }
      });
      timeline = tl;
      if (controlRef) gsap.set(targets, from);
      tl.fromTo(targets, from, to, scrub ? 0 : Math.max(delay, 0));

      if (controlRef) {
        // Preserve the upstream paused fromTo timeline, but expose its prepared pose to the shared entry controller.
        controlRef.current = {
          timeline: tl,
          targets,
          play: () => tl.play(),
          finish: () => {
            tl.pause();
            tl.progress(1, true);
            gsap.set(targets, { clearProps: 'filter,transform,opacity,visibility' });
          },
          getPose: () => targets.map(target => ({
            y: Number.parseFloat(String(gsap.getProperty(target, 'y'))),
            opacity: Number.parseFloat(String(gsap.getProperty(target, 'opacity'))),
          })),
          getProgress: () => tl.progress(),
          getDuration: () => tl.totalDuration(),
        };
        callbacksRef.current.onPrepared?.(controlRef.current);
      }

      if (trigger === 'mount') {
        if (!controlRef) tl.play();
        return;
      }

      const start = `top ${(1 - threshold) * 100}%`;

      if (scrub) {
        ScrollTrigger.create({
          trigger: el,
          scroller,
          start,
          end: `top ${Math.max((1 - threshold) * 100 - 45, 5)}%`,
          scrub: scrub === true ? true : Math.max(Number(scrub) || 0, 0.01),
          animation: tl
        });
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        scroller,
        start,
        once,
        onEnter: () => tl.play(),
        onLeaveBack: once
          ? undefined
          : () => {
              if (mask) gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
              tl.reverse();
            }
      });
      }, el);
    } catch {
      timeline?.kill();
      if (controlRef) controlRef.current = null;
      gsap.set(boundTargets || [el], { clearProps: 'filter,transform,opacity,visibility' });
      callbacksRef.current.onComplete?.();
      return undefined;
    }

    return () => {
      ctx?.revert();
      if (controlRef?.current?.timeline === timeline) controlRef.current = null;
    };
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    blur,
    rotate,
    tilt,
    wipe,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    once,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase,
    externalTargets,
    controlRef
  ]);

  if (Array.isArray(externalTargets)) return null;

  return (
    <div ref={ref} className={className} style={{ visibility: 'hidden', ...style }} {...props}>
      {children}
    </div>
  );
};

export default AnimatedContent;
