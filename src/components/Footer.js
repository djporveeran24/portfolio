import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="divider" />
      <div className="container footer__inner">
        <div className="footer__left">
          <span className="footer__logo">
            <span style={{ color: 'var(--accent)' }}>[</span>PD<span style={{ color: 'var(--accent)' }}>]</span>
          </span>
          <span className="footer__copy">
            © {year} Porveeran Desingu. Built with React.
          </span>
        </div>
        <div className="footer__socials">
          {[
            { label: 'GitHub',    href: 'https://github.com/porveeran' },
            { label: 'LinkedIn',  href: 'https://linkedin.com/in/porveeran' },
            { label: 'Twitter',   href: 'https://twitter.com/porveeran' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="footer__social"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
