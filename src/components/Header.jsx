import { useEffect, useState } from 'react';
import { navItems, profile } from '../data.js';
import { scrollToId, scrollToTop } from '../utils/scrollTo.js';

export default function Header({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogoClick = (event) => {
    event.preventDefault();
    scrollToTop();
    setMenuOpen(false);
  };

  const handleNavClick = (event, href) => {
    event.preventDefault();
    scrollToId(href.replace('#', ''));
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container">
        <a className="logo" href="#top" onClick={handleLogoClick}>
          <span className="logo-mark">MA</span>
          <span className="logo-text">
            {profile.name} <em>{profile.surname}</em>
          </span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Open navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${menuOpen ? 'show' : ''}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={(event) => handleNavClick(event, item.href)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="theme-toggle" type="button" aria-label="Toggle theme" onClick={onToggleTheme}>
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>
      </nav>
    </header>
  );
}
