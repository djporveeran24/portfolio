import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'sent' | 'error'

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate a submission delay
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-label">Contact</div>
        <h2 className="section-title">Let's Build<br />Something Together</h2>

        <div className="contact__grid">
          {/* Left */}
          <div className="contact__left fade-up">
            <p className="contact__intro">
              Whether you have a project in mind, a question, or just want to
              say hi — my inbox is always open. I'll get back to you within 24h!
            </p>

            <div className="contact__info-list">
              <div className="contact__info-item">
                <div className="contact__info-icon">📍</div>
                <div>
                  <div className="contact__info-label">Location</div>
                  <div className="contact__info-val">Tamil Nadu, India</div>
                </div>
              </div>
              <div className="contact__info-item">
                <div className="contact__info-icon">✉️</div>
                <div>
                  <div className="contact__info-label">Email</div>
                  <a href="mailto:porveeran@email.com" className="contact__info-val contact__info-link">
                    porveeran@email.com
                  </a>
                </div>
              </div>
              <div className="contact__info-item">
                <div className="contact__info-icon">💼</div>
                <div>
                  <div className="contact__info-label">LinkedIn</div>
                  <a href="https://linkedin.com/in/porveeran" target="_blank" rel="noreferrer" className="contact__info-val contact__info-link">
                    linkedin.com/in/porveeran
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="contact__form fade-up d2" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label className="contact__label" htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                className="contact__input"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className="contact__input"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                className="contact__input contact__textarea"
                placeholder="Tell me about your project..."
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className={`contact__submit ${status === 'sending' ? 'contact__submit--loading' : ''}`}
              disabled={status === 'sending' || status === 'sent'}
            >
              {status === 'sending' && '⏳ Sending...'}
              {status === 'sent'    && '✅ Message Sent!'}
              {!status              && 'Send Message →'}
            </button>

            {status === 'sent' && (
              <p className="contact__success">
                Thanks for reaching out! I'll reply soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
