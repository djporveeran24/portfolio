import React, { useState, useEffect } from 'react';
import './Navbar.css';

const links = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#hero" className="navbar__logo">
          <span className="navbar__logo-bracket">[</span>
          PD
          <span className="navbar__logo-bracket">]</span>
        </a>

        <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`navbar__link ${active === l.href ? 'navbar__link--active' : ''}`}
              style={{ animationDelay: `${i * 0.06}s` }}
              onClick={() => handleNav(l.href)}
            >
              <span className="navbar__link-num">0{i + 1}.</span>
              {l.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            className="navbar__resume"
            target="_blank"
            rel="noreferrer"
          >
            Resume ↗
          </a>
        </nav>

        <button
          className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
