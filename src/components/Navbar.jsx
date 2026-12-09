import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('about');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id], section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (!visibleEntries.length) return;

        const topEntry = visibleEntries
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        setActiveLink(topEntry.target.id);
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.2, 0.4, 0.7]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: 'About', href: 'about' },
    { label: 'Skills', href: 'skills' },
    { label: 'Experience', href: 'experience' },
    { label: 'Education', href: 'education' },
    { label: 'Projects', href: 'projects' },
    { label: 'Certifications', href: 'certifications' },
    { label: 'Contact', href: 'contact' }
  ];

  return (
    <Motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
    >
      <div className="navbar-container">
        <Motion.a
          href="#home"
          aria-label="Tushar Shinde, home"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="logo-container"
        >
          <Code2 className="logo-icon" />
          <span className="logo-text">Tushar <span>Shinde</span></span>
        </Motion.a>

        <ul className="desktop-menu">
          {navLinks.map((link, i) => (
            <Motion.li
              key={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
            >
              <Motion.a
                href={`#${link.href}`}
                whileHover={{ y: -2 }}
                className={`nav-link ${activeLink === link.href ? 'active' : ''}`}
              >
                {link.label}
              </Motion.a>
            </Motion.li>
          ))}
          <Motion.li
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 0 18px rgba(125, 211, 252, 0.28)' }}
              whileTap={{ scale: 0.95 }}
              className="hire-btn"
              style={{ display: 'inline-block', textDecoration: 'none' }}
            >
              Hire Me
            </Motion.a>
          </Motion.li>
        </ul>

        <button
          className="mobile-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu"
            id="mobile-navigation"
          >
            <ul>
              {navLinks.map((link, i) => (
                <Motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => setIsOpen(false)}
                >
                  <a href={`#${link.href}`} className={activeLink === link.href ? 'active' : ''}>{link.label}</a>
                </Motion.li>
              ))}
              <Motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <a href="#contact" className="hire-btn mobile-hire" style={{ display: 'inline-block', textDecoration: 'none' }}>Hire Me</a>
              </Motion.li>
            </ul>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.nav>
  );
};

export default Navbar;
