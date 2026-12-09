import React from 'react';
import { motion as Motion } from 'framer-motion';
import { skillsData } from '../data';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    { title: "Languages", skills: skillsData.programming },
    { title: "Frontend", skills: skillsData.frontend },
    { title: "Backend", skills: skillsData.backend },
    { title: "Databases", skills: skillsData.databases },
    { title: "Core & Principles", skills: skillsData.core },
    { title: "Tools & Tech", skills: skillsData.tools }
  ];

  return (
    <section id="skills" className="skills-section section-container">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          My armory of languages, frameworks, and tools.
        </p>
      </Motion.div>

      <div className="skills-grid-wrapper">
        {skillCategories.map((category, idx) => (
          <Motion.div
            key={idx}
            className="skill-category-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)' }}
          >
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <Motion.span
                  key={i}
                  className="skill-tag"
                  whileHover={{ y: -2 }}
                >
                  {skill}
                </Motion.span>
              ))}
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
