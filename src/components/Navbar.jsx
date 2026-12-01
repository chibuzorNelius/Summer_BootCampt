import { useState } from 'react';
import { Menu, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';

export default function Navbar({
  activePage,
  onNavigate,
  profile,
  onOpenOnboarding,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (pageId) => {
    setMobileOpen(false);
    onNavigate(pageId);
  };

  const handlePrimaryAction = () => {
    setMobileOpen(false);
    if (profile) {
      onNavigate('dashboard');
    } else {
      onOpenOnboarding();
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="navbar__logo" aria-hidden="true">
            <Sun size={18} strokeWidth={2.4} />
          </span>
          <span>Summer Bootcamp</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handlePrimaryAction}
          >
            {profile ? 'Dashboard' : 'Join the Camp'}
          </button>
        </div>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer">
          <nav className="navbar__mobile-links" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            className="btn btn--primary navbar__mobile-cta"
            onClick={handlePrimaryAction}
          >
            {profile ? 'Open Dashboard' : 'Join the Camp'}
          </button>
        </div>
      )}
    </header>
  );
}
