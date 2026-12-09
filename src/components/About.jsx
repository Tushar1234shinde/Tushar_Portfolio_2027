import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Award, Terminal, Layout, Database } from 'lucide-react';
import { personalInfo } from '../data';
import './About.css';

const About = () => {
  const cards = [
    {
      icon: <Terminal size={32} color="var(--accent-cyan)" />,
      title: 'Backend Development',
      desc: 'Building scalable enterprise systems and REST APIs with Java and Spring Boot.'
    },
    {
      icon: <Layout size={32} color="var(--accent-cyan)" />,
      title: 'Frontend Development',
      desc: 'Creating immersive and responsive UIs with modern React.'
    },
    {
      icon: <Database size={32} color="var(--accent-cyan)" />,
      title: 'Database Architecture',
      desc: 'Designing optimal schemas for MySQL and working with relational concepts.'
    },
    {
      icon: <Award size={32} color="var(--accent-cyan)" />,
      title: 'Continuous Learner',
      desc: 'Passionate about problem-solving, DSA, and grasping new tech fast.'
    }
  ];

  return (
    <section id="about" className="about-section section-container">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">A little <span className="gradient-text">about me</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          A full-stack perspective, grounded in thoughtful engineering.
        </p>
      </Motion.div>

      <div className="about-content">
        <Motion.div
          className="about-text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="eyebrow">THE SHORT VERSION</span>
          <h3>Engineering with both sides of the product in mind.</h3>
          <p>
            {personalInfo.summary}
          </p>
          <p>
            I enjoy building secure, scalable, and user-focused software that connects backend systems with modern frontend experiences. My work blends Java backend engineering, API design, database optimization, and React-based UI development to deliver practical solutions across the full product lifecycle.
          </p>
        </Motion.div>

        <Motion.div
          className="about-cards"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {cards.map((card) => (
            <Motion.div
              key={card.title}
              className="service-card"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="card-icon">{card.icon}</div>
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </Motion.div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
};

export default About;
