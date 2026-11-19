import { useEffect, useState } from 'react';

export function usePortfolioState() {
  const [state, setState] = useState({ locale: 'id', theme: 'light' });
  useEffect(() => {
    const update = () => setState({ locale: document.documentElement.dataset.locale === 'en' ? 'en' : 'id', theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light' });
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-locale'] });
    update();
    return () => observer.disconnect();
  }, []);
  return state;
}
