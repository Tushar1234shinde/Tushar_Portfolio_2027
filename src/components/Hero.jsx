import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ChevronDown, ArrowUpRight, Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid"></div>
      <Motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Motion.div variants={itemVariants} className="hero-eyebrow">
          <span className="pulse-dot"></span>
          Based in {personalInfo.location}
        </Motion.div>

        <Motion.h1 variants={itemVariants} className="hero-title">
          Building thoughtful<br />
          <span>software that works.</span>
        </Motion.h1>

        <Motion.p variants={itemVariants} className="hero-subtitle">
          I’m <strong>{personalInfo.name}</strong>, a Java full-stack developer focused on reliable backend systems, clean APIs, and considered React experiences.
        </Motion.p>

        <Motion.div variants={itemVariants} className="hero-actions">
          <Motion.a
            href="#projects"
            className="primary-btn"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore my work <ArrowUpRight size={18} />
          </Motion.a>

          <Motion.a
            href={personalInfo.resume}
            download="Tushar_Shinde_Software_Developer_Resume.pdf"
            className="secondary-btn"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Download résumé <Download size={17} />
          </Motion.a>

          <div className="social-links">
            <Motion.a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="social-icon" whileHover={{ y: -3 }}><Github size={18} /></Motion.a>
            <Motion.a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="social-icon" whileHover={{ y: -3 }}><Linkedin size={18} /></Motion.a>
            <Motion.a href={`mailto:${personalInfo.email}`} aria-label="Send email" className="social-icon" whileHover={{ y: -3 }}><Mail size={18} /></Motion.a>
          </div>
        </Motion.div>
      </Motion.div>

      <Motion.aside
        className="hero-aside"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.45, duration: 0.7 }}
        aria-label="Developer profile"
      >
        <div className="hero-aside-top">
          <span>THE DEVELOPER</span>
          <span className="aside-index">01 / 04</span>
        </div>
        <div className="hero-monogram" aria-hidden="true">TS<span>.</span></div>
        <p className="hero-aside-role">{personalInfo.role}</p>
        <div className="hero-aside-rule"></div>
        <div className="hero-aside-bottom">
          <span>Java · Spring · React</span>
          <a href="#about" aria-label="Scroll to about section"><ArrowDown size={17} /></a>
        </div>
      </Motion.aside>

      <a className="hero-scroll-link" href="#about"><ChevronDown size={15} /> Scroll to explore</a>
    </section>
  );
};

export default Hero;
