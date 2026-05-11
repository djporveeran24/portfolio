import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'ShopSphere',
    category: 'Full-Stack',
    desc: 'A modern e-commerce platform with real-time inventory, AI-powered recommendations, and seamless checkout experience built with Next.js and Stripe.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    color: '#5b8fff',
    link: 'https://github.com/porveeran',
    live: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'TaskFlow',
    category: 'Web App',
    desc: 'A collaborative project management tool inspired by Notion. Features drag-and-drop boards, real-time sync, and rich text editing.',
    tags: ['React', 'Socket.io', 'MongoDB', 'Express', 'DnD'],
    color: '#3af0c8',
    link: 'https://github.com/porveeran',
    live: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'WeatherLens',
    category: 'Frontend',
    desc: 'A beautifully designed weather app with animated weather cards, 7-day forecasts, and location-based alerts.',
    tags: ['React', 'OpenWeatherAPI', 'GSAP', 'CSS'],
    color: '#ffb347',
    link: 'https://github.com/porveeran',
    live: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'DevBlog CMS',
    category: 'Full-Stack',
    desc: 'Headless CMS for developers — Markdown support, syntax highlighting, SEO meta tags, and a clean admin dashboard.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'MDX'],
    color: '#ff5c3a',
    link: 'https://github.com/porveeran',
    live: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'AuthKit',
    category: 'Backend',
    desc: 'A production-ready authentication microservice — JWT, OAuth2, email verification, 2FA, and role-based access control.',
    tags: ['Node.js', 'JWT', 'OAuth2', 'Redis', 'Docker'],
    color: '#a78bfa',
    link: 'https://github.com/porveeran',
    live: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'Portfolio v1',
    category: 'Frontend',
    desc: 'My previous personal portfolio. Clean, minimal design with smooth page transitions and dark/light mode toggle.',
    tags: ['React', 'Framer Motion', 'CSS Modules'],
    color: '#3af0c8',
    link: 'https://github.com/porveeran',
    live: '#',
    featured: false,
  },
];

const filters = ['All', 'Full-Stack', 'Frontend', 'Backend', 'Web App'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const shown = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-label">Work</div>
        <h2 className="section-title">Selected Projects</h2>

        <div className="projects__filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`projects__filter ${filter === f ? 'projects__filter--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {shown.map((p, i) => (
            <article
              key={p.id}
              className={`project-card ${p.featured ? 'project-card--featured' : ''}`}
              style={{ '--card-color': p.color, animationDelay: `${i * 0.07}s` }}
            >
              <div className="project-card__top">
                <div className="project-card__icon">
                  <FolderIcon color={p.color} />
                </div>
                <div className="project-card__actions">
                  <a href={p.link} target="_blank" rel="noreferrer" className="project-card__action" title="GitHub">
                    <GithubIcon />
                  </a>
                  <a href={p.live} target="_blank" rel="noreferrer" className="project-card__action" title="Live Demo">
                    <ExternalIcon />
                  </a>
                </div>
              </div>

              <div className="project-card__body">
                <span className="project-card__cat">{p.category}</span>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
              </div>

              <div className="project-card__tags">
                {p.tags.map((t) => (
                  <span key={t} className="project-card__tag">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="projects__cta">
          <a
            href="https://github.com/porveeran"
            target="_blank"
            rel="noreferrer"
            className="btn btn--ghost"
          >
            View All on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

function FolderIcon({ color }) {
  return (
    <svg width="28" height="28" fill="none" stroke={color} strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.4-2.3 1.1-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.1 1.8 1.1 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6C20.2 21.4 23.5 17.1 23.5 12 23.5 5.7 18.3.5 12 .5z" />
    </svg>
  );
}
function ExternalIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}
