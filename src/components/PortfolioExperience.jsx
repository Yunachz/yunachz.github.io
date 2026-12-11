import { useEffect, useMemo, useRef, useState } from 'react';
import { PrismCarousel } from './user-components/PrismCarousel';
import { usePortfolioState } from './portfolio-state.jsx';

export default function PortfolioExperience({ records }) {
  const { locale } = usePortfolioState();
  const [display, setDisplay] = useState(0);
  const [ready, setReady] = useState(false);
  const controls = useRef(null);
  useEffect(() => { setReady(true); }, []);
  const images = useMemo(() => records.map(record => ({ src: record.src, alt: record.copy[locale].imageAlt, title: record.organization, fit: record.fit, focusY: record.focusY })), [records, locale]);
  return <div className="portfolio-experience" data-prism-ready={ready ? 'true' : undefined} data-experience-display={display}>
    <div className="portfolio-experience__optics" data-v8-entry="experience:prism" data-v8-motion="fade" data-v8-fade-target data-v8-initial>
      <PrismCarousel items={images} captions={false} controls={false} controlsRef={controls} onIndexChange={setDisplay}
        autoplay={false} wheel={false} aspect={1.5} size={.82} neighborScale={.66} gap={14} radius={18}
        aria-label={locale === 'en' ? 'Experience photos. Drag or use left and right arrow keys.' : 'Foto pengalaman. Geser atau gunakan tombol panah kiri dan kanan.'} />
    </div>
    <div className="portfolio-experience__controls" role="group" aria-label={locale === 'en' ? 'Experience navigation' : 'Navigasi pengalaman'}>
      <button type="button" data-prism-previous aria-label={locale === 'en' ? 'Previous experience' : 'Pengalaman sebelumnya'} onClick={() => controls.current?.previous()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
      <span aria-live="polite" aria-atomic="true">{String(display + 1).padStart(2, '0')} / {String(records.length).padStart(2, '0')}</span>
      <button type="button" data-prism-next aria-label={locale === 'en' ? 'Next experience' : 'Pengalaman berikutnya'} onClick={() => controls.current?.next()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
    </div>
    <div className="portfolio-experience__captions">
      {records.map((record, index) => {
        const copy = record.copy[locale];
        return <article className="portfolio-experience__record" key={record.id} data-experience-record={record.id} data-active={String(index === display)} hidden={ready && index !== display}>
          <img className="portfolio-experience__nojs-image" src={record.src} alt={copy.imageAlt} width={record.width} height={record.height} style={{ objectFit: record.fit, objectPosition: `50% ${record.focusY * 100}%`, background: record.fit === 'contain' ? '#fff' : undefined }} loading="lazy" />
          <p className="experience-slide__category">{copy.category}</p>
          <h3>{record.organization}</h3>
          <div className="experience-slide__meta">{copy.role && <p>{copy.role}</p>}<time>{record.period[locale]}</time></div>
          <p className="experience-slide__summary">{copy.summary}</p>
          {copy.details.length > 0 && <details className="experience-slide__activities" open><summary>{locale === 'en' ? 'Activities' : 'Aktivitas'} · {copy.details.length}</summary><ul>{copy.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details>}
        </article>;
      })}
    </div>
  </div>;
}
