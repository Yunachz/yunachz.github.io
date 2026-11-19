import SpecularButton from './user-components/SpecularButton.jsx';
import { usePortfolioState } from './portfolio-state.jsx';

export default function PortfolioCvButton({ url, language, labelId, labelEn }) {
  const { theme, locale } = usePortfolioState();
  const dark = theme === 'dark';
  return <SpecularButton size="md" radius={14} tint={dark ? '#a6bbff' : '#2349a7'} tintOpacity={1}
    textColor={dark ? '#11171d' : '#ffffff'} lineColor="#ffffff" baseColor={dark ? '#7ba3df' : '#2349a7'}
    intensity={dark ? .85 : .75} shineSize={dark ? 85 : 75} shineFade={dark ? 50 : 55}
    autoAnimate={false} className="portfolio-cv-button" data-cv-open data-cv-url={url} data-cv-document-language={language}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 15h5"/></svg>
    <span data-copy-id={labelId} data-copy-en={labelEn} suppressHydrationWarning>{locale === 'en' ? labelEn : labelId}</span>
  </SpecularButton>;
}
