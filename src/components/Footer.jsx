import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <a className="footer-mark" href="#home" aria-label="Back to top">TS<span>.</span></a>
        <p>Designed & built by {personalInfo.name}</p>
        <div className="footer-socials">
          <Motion.a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" whileHover={{ y: -3 }}><Github size={19} /></Motion.a>
          <Motion.a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" whileHover={{ y: -3 }}><Linkedin size={19} /></Motion.a>
          <Motion.a href={`mailto:${personalInfo.email}`} aria-label="Send email" whileHover={{ y: -3 }}><Mail size={19} /></Motion.a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
