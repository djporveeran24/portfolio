import React, { useState } from 'react';
import './Experience.css';

const jobs = [
  {
    company: 'TechCraft Solutions',
    role: 'Full-Stack Developer',
    period: 'Jan 2024 – Present',
    type: 'Full-time',
    location: 'Chennai, India',
    desc: [
      'Built and maintained 5+ client-facing React applications serving 10K+ users.',
      'Architected RESTful APIs using Node.js and Express, reducing response times by 40%.',
      'Led database migration from MongoDB to PostgreSQL with zero downtime.',
      'Collaborated with designers and product managers in Agile sprints.',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    company: 'Pixelate Labs',
    role: 'Frontend Developer',
    period: 'Jun 2022 – Dec 2023',
    type: 'Full-time',
    location: 'Remote',
    desc: [
      'Developed reusable component library used across 8 company products.',
      'Improved Lighthouse performance score from 62 to 95 across key pages.',
      'Implemented responsive designs from Figma mockups with pixel precision.',
      'Mentored 2 junior developers and conducted code reviews.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Storybook', 'GraphQL'],
  },
  {
    company: 'Freelance',
    role: 'Web Developer',
    period: 'Jan 2022 – May 2022',
    type: 'Contract',
    location: 'Remote',
    desc: [
      'Delivered 6 custom websites for small businesses and startups.',
      'Built e-commerce integrations with Razorpay and Stripe payment gateways.',
      'Created SEO-optimized landing pages increasing client traffic by 30%.',
    ],
    tech: ['React', 'Next.js', 'CSS', 'Stripe', 'Vercel'],
  },
];

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = jobs[active];

  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-label">Career</div>
        <h2 className="section-title">Where I've Worked</h2>

        <div className="exp__layout">
          {/* Company tabs */}
          <div className="exp__companies">
            {jobs.map((j, i) => (
              <button
                key={j.company}
                className={`exp__company-btn ${i === active ? 'exp__company-btn--active' : ''}`}
                onClick={() => setActive(i)}
              >
                {j.company}
                {i === active && <span className="exp__company-indicator" />}
              </button>
            ))}
          </div>

          {/* Details */}
          <div className="exp__detail" key={active}>
            <div className="exp__header">
              <h3 className="exp__role">{job.role}</h3>
              <div className="exp__company-name">@ {job.company}</div>
              <div className="exp__meta">
                <span className="exp__period">{job.period}</span>
                <span className="exp__sep">·</span>
                <span className="exp__type">{job.type}</span>
                <span className="exp__sep">·</span>
                <span className="exp__location">{job.location}</span>
              </div>
            </div>

            <ul className="exp__bullets">
              {job.desc.map((d, i) => (
                <li key={i} className="exp__bullet" style={{ animationDelay: `${i * 0.08}s` }}>
                  <span className="exp__bullet-arrow">▹</span>
                  {d}
                </li>
              ))}
            </ul>

            <div className="exp__tech">
              {job.tech.map((t) => (
                <span key={t} className="exp__tech-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
