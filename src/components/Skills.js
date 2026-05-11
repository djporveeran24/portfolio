import React, { useState } from 'react';
import './Skills.css';

const categories = [
  {
    label: 'Frontend',
    color: '#5b8fff',
    skills: [
      { name: 'React.js',       level: 92 },
      { name: 'JavaScript',     level: 90 },
      { name: 'TypeScript',     level: 82 },
      { name: 'Next.js',        level: 80 },
      { name: 'CSS / SCSS',     level: 88 },
      { name: 'Tailwind CSS',   level: 85 },
    ],
  },
  {
    label: 'Backend',
    color: '#ff5c3a',
    skills: [
      { name: 'Node.js',        level: 85 },
      { name: 'Express.js',     level: 83 },
      { name: 'Python',         level: 75 },
      { name: 'REST APIs',      level: 90 },
      { name: 'GraphQL',        level: 70 },
      { name: 'Django',         level: 65 },
    ],
  },
  {
    label: 'Database',
    color: '#3af0c8',
    skills: [
      { name: 'PostgreSQL',     level: 80 },
      { name: 'MongoDB',        level: 82 },
      { name: 'MySQL',          level: 78 },
      { name: 'Redis',          level: 68 },
      { name: 'Firebase',       level: 74 },
      { name: 'Prisma ORM',     level: 72 },
    ],
  },
  {
    label: 'DevOps & Tools',
    color: '#ffb347',
    skills: [
      { name: 'Git / GitHub',   level: 92 },
      { name: 'Docker',         level: 72 },
      { name: 'AWS',            level: 65 },
      { name: 'Linux',          level: 75 },
      { name: 'Figma',          level: 70 },
      { name: 'Jest',           level: 68 },
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState(0);
  const cat = categories[active];

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-label">Technical Skills</div>
        <h2 className="section-title">My Toolbox</h2>

        <div className="skills__tabs">
          {categories.map((c, i) => (
            <button
              key={c.label}
              className={`skills__tab ${i === active ? 'skills__tab--active' : ''}`}
              style={i === active ? { '--tab-color': c.color } : {}}
              onClick={() => setActive(i)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="skills__grid">
          {cat.skills.map((s, i) => (
            <div
              className="skills__item"
              key={s.name}
              style={{ animationDelay: `${i * 0.06}s`, '--bar-color': cat.color }}
            >
              <div className="skills__item-header">
                <span className="skills__item-name">{s.name}</span>
                <span className="skills__item-pct">{s.level}%</span>
              </div>
              <div className="skills__bar-track">
                <div
                  className="skills__bar-fill"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
