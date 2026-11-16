export function updateExperienceCaptionState(copies, activeIndex, finishEntry) {
  copies.forEach((copy, index) => {
    const active = index === activeIndex;
    const wasActive = copy.dataset.active === 'true';
    if (wasActive && !active && (['preparing', 'fading', 'animating'].includes(copy.dataset.v8Phase) || copy.dataset.v6State === 'entering')) {
      const id = copy.dataset.v8Entry ?? copy.dataset.v6Enter;
      if (id) finishEntry(id);
    }
    copy.hidden = !active;
    copy.setAttribute('aria-hidden', String(!active));
    copy.inert = !active;
    copy.dataset.active = String(active);
  });
}
