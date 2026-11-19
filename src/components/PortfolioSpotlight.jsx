import SpotlightCard from './user-components/SpotlightCard.jsx';
import { usePortfolioState } from './portfolio-state.jsx';

export default function PortfolioSpotlight({ children, ...props }) {
  const { theme } = usePortfolioState();
  return <SpotlightCard theme={theme} spotlightGradient={['#a78bfa', '#3b82f6']} intensity={theme === 'dark' ? .2 : .24} ambient={false} proximity={0}
    style={{ '--spotlight-card-surface': 'var(--spotlight-glass)', '--spotlight-card-border': 'var(--line)', '--spotlight-card-shadow': 'var(--shadow-soft)', backdropFilter: 'blur(18px) saturate(1.2)', WebkitBackdropFilter: 'blur(18px) saturate(1.2)' }} {...props}>{children}</SpotlightCard>;
}
