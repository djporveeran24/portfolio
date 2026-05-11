import React, { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const glowRef = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      if (!glowRef.current) return;
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      glowRef.current.style.background = `radial-gradient(600px circle at ${x}% ${y}%, rgba(255,92,58,0.06), transparent 60%)`;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="grid-bg" />
      <div ref={glowRef} className="hero__glow" />

      <div className="container hero__inner">
        <div className="hero__tag fade-up d1">
          <span className="hero__dot" />
          Available for opportunities
        </div>

        <h1 className="hero__name fade-up d2">
          <span className="hero__name-line">Porveeran</span>
          <span className="hero__name-line hero__name-line--outline">Desingu</span>
        </h1>

        <p className="hero__role fade-up d3">
          <span className="hero__role-text">Full-Stack Developer</span>
          <span className="hero__role-sep"> / </span>
          <span className="hero__role-text">UI Engineer</span>
          <span className="hero__role-sep"> / </span>
          <span className="hero__role-text">Problem Solver</span>
        </p>

        <p className="hero__desc fade-up d4">
          I craft seamless digital experiences — from pixel-perfect interfaces
          to robust backend systems. Passionate about clean code, performance,
          and design that speaks.
        </p>

        <div className="hero__actions fade-up d5">
          <a href="#projects" className="btn btn--primary">
            View Projects
            <span className="btn__arrow">→</span>
          </a>
          <a href="#contact" className="btn btn--ghost">
            Let's Talk
          </a>
        </div>

        <div className="hero__meta fade-up d6">
          <div className="hero__stat">
            <span className="hero__stat-num">3+</span>
            <span className="hero__stat-label">Years Experience</span>
          </div>
          <div className="hero__stat-sep" />
          <div className="hero__stat">
            <span className="hero__stat-num">20+</span>
            <span className="hero__stat-label">Projects Delivered</span>
          </div>
          <div className="hero__stat-sep" />
          <div className="hero__stat">
            <span className="hero__stat-num">10+</span>
            <span className="hero__stat-label">Happy Clients</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-label">scroll</span>
      </div>
    </section>
  );
}
