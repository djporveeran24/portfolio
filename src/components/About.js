import React from 'react';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__left">
            <div className="section-label fade-up">About Me</div>
            <h2 className="section-title fade-up d1">
              Building things<br />
              <span className="text-accent">people love</span><br />
              to use
            </h2>

            <div className="about__bio fade-up d2">
              <p>
                Hi! I'm <strong>Porveeran Desingu</strong>, a full-stack developer
                based in Tamil Nadu, India. I love transforming complex problems into
                elegant, efficient solutions — whether that's a blazing-fast API or a
                delightful user interface.
              </p>
              <p>
                My journey started with a curiosity about how things work on the web.
                That curiosity has since evolved into a passion for crafting digital
                products that are not only functional but genuinely enjoyable to use.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new tech, contributing
                to open-source, or enjoying a good filter coffee ☕
              </p>
            </div>

            <div className="about__links fade-up d3">
              <a
                href="https://github.com/porveeran"
                className="about__social"
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/porveeran"
                className="about__social"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinIcon /> LinkedIn
              </a>
              <a
                href="mailto:porveeran@email.com"
                className="about__social"
              >
                <MailIcon /> Email
              </a>
            </div>
          </div>

          <div className="about__right fade-up d2">
            <div className="about__avatar-wrap">
              <div className="about__avatar">
                <span className="about__avatar-initials">PD</span>
                <div className="about__avatar-ring" />
                <div className="about__avatar-ring about__avatar-ring--2" />
              </div>
              <div className="about__avatar-badge">
                <span>🎯</span> Open to Work
              </div>
            </div>

            <div className="about__facts">
              {[
                { label: 'Location', value: 'Tamil Nadu, India' },
                { label: 'Education', value: 'B.E. Computer Science' },
                { label: 'Freelance', value: 'Available' },
                { label: 'Languages', value: 'Tamil, English' },
              ].map((f) => (
                <div className="about__fact" key={f.label}>
                  <span className="about__fact-label">{f.label}</span>
                  <span className="about__fact-value">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.4-2.3 1.1-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.1 1.8 1.1 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6C20.2 21.4 23.5 17.1 23.5 12 23.5 5.7 18.3.5 12 .5z" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="M2 7l10 7 10-7"/>
    </svg>
  );
}
