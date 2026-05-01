import { useState } from 'react';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    console.log('Contact form submitted:', form);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="stack">
      <div className="section-heading">
        <h1>Contact Us</h1>
        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <div className="info-card">
            <span className="info-label">Email</span>
            <p>srijiadhyatmikfarm@gmail.com</p>
          </div>
          <div className="info-card">
            <span className="info-label">Phone</span>
            <p>+91 9662458418</p>
          </div>
          <div className="info-card">
            <span className="info-label">Address</span>
            <p>Vanavad, Gujarat 360510</p>
          </div>
          <div className="info-card">
            <span className="info-label">Hours</span>
            <p>Monday - Friday: 9 AM - 6 PM<br />Saturday: 10 AM - 4 PM<br />Sunday: Closed</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="input-group">
            <span>Full Name *</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </label>

          <label className="input-group">
            <span>Email *</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </label>

          <label className="input-group">
            <span>Subject *</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              required
              placeholder="What is this about?"
            />
          </label>

          <label className="input-group">
            <span>Message *</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="6"
              placeholder="Tell us more..."
              style={{ fontFamily: 'inherit', padding: '0.9rem 1rem', borderRadius: 'var(--radius-sm)', border: 'var(--color-border-input)' }}
            />
          </label>

          {submitted && <p className="form-success">Thank you! We'll get back to you soon.</p>}

          <button type="submit" className="primary-button">
            Send Message
          </button>
        </form>
      </div>

      <div style={{ marginTop: '3rem', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
        <iframe 
          title="Sriji Adhyatmik Farm Location"
          width="100%" 
          height="450" 
          src="https://maps.google.com/maps?q=Sriji%20adhyatmik%20farm,%20Vanavad,%20Gujarat%20360510&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          style={{ border: 0, display: 'block' }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
