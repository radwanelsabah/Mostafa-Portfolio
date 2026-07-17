import { useState } from 'react';
import { contactInfo, socialLinks } from '../data.js';
import { useReveal } from '../hooks/useReveal.js';

const initialForm = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [cardRef, cardVisible] = useReveal();
  const [formRef, formVisible] = useReveal();
  const [form, setForm] = useState(initialForm);
  const [note, setNote] = useState({ text: '', error: false });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const isValid = form.name.trim() && /.+@.+\..+/.test(form.email) && form.message.trim();

    if (!isValid) {
      setNote({ text: 'Please fill in your name, a valid email, and a message.', error: true });
      return;
    }

    // Front-end only: wire this up to a form service (e.g. Formspree, EmailJS) or your own API.
    setNote({ text: 'Thanks — your message is ready to send. Connect a form service to deliver it.', error: false });
    setForm(initialForm);
  };

  return (
    <section className="section alt-bg" id="contact">
      <div className="container contact-grid">
        <div ref={cardRef} className={`glass-card contact-card reveal ${cardVisible ? 'visible' : ''}`}>
          <p className="eyebrow">Contact</p>
          <h2>Let's connect and discuss engineering opportunities.</h2>
          <p>
            I'm open to internships, collaboration, and conversations about structural engineering and
            technical office work.
          </p>
          <ul className="contact-list">
            {contactInfo.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.value}</span>
              </li>
            ))}
          </ul>
          <div className="social-links">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                {social.short}
              </a>
            ))}
          </div>
        </div>

        <form ref={formRef} className={`contact-form glass-card reveal ${formVisible ? 'visible' : ''}`} onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input type="text" name="name" placeholder="Your full name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="name@example.com" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" placeholder="Your phone number" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Tell me about your project or opportunity"
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>
          <button className="btn btn-primary" type="submit">
            Send Message
          </button>
          <p className={`form-note ${note.error ? 'error' : ''}`} aria-live="polite">
            {note.text}
          </p>
        </form>
      </div>
    </section>
  );
}
