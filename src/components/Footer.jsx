import { Sun } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';

export default function Footer({ onNavigate, profile, onOpenOnboarding }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="navbar__brand">
              <span className="navbar__logo" aria-hidden="true">
                <Sun size={18} strokeWidth={2.4} />
              </span>
              <span>Summer Bootcamp</span>
            </div>
            <p className="page-subtitle" style={{ marginTop: '10px', fontSize: '14px' }}>
              A friendly summer space to explore skills, try practical challenges, and learn by making.
            </p>
          </div>

          <nav className="footer__links" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="footer__link"
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="footer__link"
              onClick={() => (profile ? onNavigate('dashboard') : onOpenOnboarding())}
            >
              {profile ? 'Dashboard' : 'Join the Camp'}
            </button>
          </nav>
        </div>

        <div className="footer__bottom">
          <span>Summer Bootcamp · Student Learning &amp; Creativity Hub</span>
          <span>Demo mode: progress and profiles are saved locally in your browser.</span>
        </div>
      </div>
    </footer>
  );
}
