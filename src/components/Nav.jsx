import { useEffect, useState } from 'react';
import './Nav.css';
import { hamburger, logo, profile } from '../assets/icons';
import { navLinks } from '../constants';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountNotice, setAccountNotice] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleAccountClick = () => {
    setMenuOpen(false);
    setAccountNotice(true);
    window.setTimeout(() => setAccountNotice(false), 3200);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <a href="#hero" className="nav-logo" aria-label="MNTN Home">
          <img src={logo} alt="MNTN" width={108} height={24} />
        </a>

        <ul className="nav-links">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="nav-account"
          onClick={handleAccountClick}
        >
          <img src={profile} alt="" width={24} height={24} aria-hidden="true" />
          <span>Account</span>
        </button>

        <button
          type="button"
          className="nav-hamburger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <span className="nav-close-icon" aria-hidden="true">×</span>
          ) : (
            <img src={hamburger} alt="" width={28} height={28} aria-hidden="true" />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <ul>
            {navLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mobile-account-btn"
            onClick={handleAccountClick}
          >
            <img src={profile} alt="" width={20} height={20} aria-hidden="true" />
            <span>Account</span>
          </button>
        </div>
      )}

      {accountNotice && (
        <div className="account-toast" role="status" aria-live="polite">
          Trail Pass accounts are coming soon. Enjoy the open hiking guides!
        </div>
      )}
    </header>
  );
};

export default Nav;
