import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certificationsData } from '../data';
import './Skills.css';

const Certifications = () => {
  return (
    <section id="certifications" className="section-container">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Learning, <span className="gradient-text">in practice</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          Professional achievements and continuous learning.
        </p>
      </Motion.div>

      <div className="certifications-grid">
        {certificationsData.map((cert, idx) => (
          <Motion.div
            key={idx}
            className="certification-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -3 }}
          >
            <div className="certification-icon">
              <Award size={28} />
            </div>
            <h3>{cert}</h3>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
