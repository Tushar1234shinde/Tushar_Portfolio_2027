import React from 'react';
import { motion as Motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationData } from '../data';
import './Timeline.css';

const Education = () => {
  return (
    <section id="education" className="section-container">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">My <span className="gradient-text">Education</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          Academic background and foundations.
        </p>
      </Motion.div>

      <div className="timeline education-timeline">
        {educationData.map((edu, idx) => (
          <Motion.div
            key={idx}
            className="timeline-item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="timeline-dot"><GraduationCap size={20} /></div>
            <div className="timeline-content">
              <h3>{edu.degree}</h3>
              <h4>{edu.institution}</h4>
              <span className="timeline-date">{edu.duration}</span>
              <p className="education-score">Grade: {edu.score}</p>
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
