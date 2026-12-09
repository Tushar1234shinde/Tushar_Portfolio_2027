import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '../data';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section section-container">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Have something <span className="gradient-text">in mind?</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          Open to Java Full Stack, Backend, and Software Development opportunities.
        </p>
      </Motion.div>

      <div className="contact-content">
        <Motion.div
          className="contact-info"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3>Let’s make useful things, together.</h3>
          <p>I’m open to Java full-stack, backend, and software development opportunities. Reach out and tell me what you’re working on.</p>

          <div className="info-list">
            <Motion.div className="info-item" whileHover={{ x: 3 }}>
              <div className="info-icon"><Mail size={20} /></div>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </Motion.div>
            <Motion.a className="info-item" href={`tel:${personalInfo.phone}`} whileHover={{ x: 3 }}>
              <div className="info-icon"><Phone size={20} /></div>
              <span>{personalInfo.phone}</span>
            </Motion.a>
            <Motion.div className="info-item" whileHover={{ x: 3 }}>
              <div className="info-icon"><MapPin size={20} /></div>
              <span>{personalInfo.location}</span>
            </Motion.div>
          </div>
        </Motion.div>

        <Motion.form
          className="contact-form"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label className="visually-hidden" htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Name" autoComplete="name" required />
            <span className="input-focus-bg"></span>
          </div>
          <div className="form-group">
            <label className="visually-hidden" htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Email" autoComplete="email" required />
            <span className="input-focus-bg"></span>
          </div>
          <div className="form-group">
            <label className="visually-hidden" htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Message" required></textarea>
            <span className="input-focus-bg"></span>
          </div>

          <Motion.button
            type="submit"
            className="submit-btn"
            whileHover={{ scale: 1.02, boxShadow: "0 0 24px rgba(125, 211, 252, 0.28)" }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message
            <Send size={18} />
          </Motion.button>
          <p className="contact-form-note">This opens your email app with your message ready to send.</p>
        </Motion.form>
      </div>
    </section>
  );
};
export default Contact;
