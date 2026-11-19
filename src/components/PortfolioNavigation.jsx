import { useEffect, useState } from 'react';
import PillNav from './user-components/PillNav.jsx';
import { usePortfolioState } from './portfolio-state.jsx';

export default function PortfolioNavigation({ items }) {
  const { theme, locale } = usePortfolioState();
  const [activeHref, setActiveHref] = useState(items[0]?.href);
  useEffect(() => {
    let frame = 0;
    const scan = () => {
      frame = 0;
      const sections = items.map(item => ({ item, node: document.getElementById(item.href.split('#')[1]) })).filter(entry => entry.node);
      if (!sections.length) { setActiveHref(''); return; }
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 73;
      const line = header + Math.min(160, innerHeight * .2);
      let active = sections[0];
      for (const section of sections) if (section.node.getBoundingClientRect().top <= line) active = section;
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) active = sections.at(-1);
      setActiveHref(active.item.href);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(scan); };
    const abort = new AbortController();
    for (const name of ['scroll', 'resize', 'hashchange', 'popstate', 'pageshow']) window.addEventListener(name, schedule, { passive: true, signal: abort.signal });
    document.addEventListener('portfolio:localechange', schedule, { signal: abort.signal });
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main') ?? document.body);
    document.fonts?.ready.then(schedule);
    scan();
    return () => { abort.abort(); observer.disconnect(); cancelAnimationFrame(frame); };
  }, [items, locale]);
  return <PillNav items={items.map(item => ({ href: item.href, label: locale === 'en' ? item.labelEn : item.label }))}
    theme={theme} activeHref={activeHref} onItemClick={item => setActiveHref(item.href)}
    layout="split" size="md" surface="solid" itemStyle="plain" hoverEffect="glide" indicator="pill" intro={false}
    ariaLabel={locale === 'en' ? 'Main navigation' : 'Navigasi utama'}
    openLabel={locale === 'en' ? 'Open menu' : 'Buka menu'} closeLabel={locale === 'en' ? 'Close menu' : 'Tutup menu'}
    className="portfolio-pill-nav" style={{ '--pn-surface': 'var(--solid-surface)', '--pn-solid': 'var(--solid-surface)', '--pn-text': 'var(--muted)', '--pn-strong': 'var(--ink)', '--pn-pill': 'var(--ink)', '--pn-pill-ink': 'var(--solid-surface)', '--pn-ring': 'var(--focus)', '--pn-inner': '44px', '--pn-h': '52px', '--pn-x': '12px', '--pn-shadow': 'var(--shadow-soft)' }} />;
}
