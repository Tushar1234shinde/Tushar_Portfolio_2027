import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import { projectsData } from '../data';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-section section-container">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        <div className="section-divider"></div>
        <p className="section-subtitle">
          Showcasing full-stack applications and recent works.
        </p>
      </Motion.div>

      <div className="projects-grid">
        {projectsData.map((project, idx) => (
          <Motion.div
            key={idx}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            whileHover={{ y: -8 }}
          >
             <div className="project-card-inner">
               <div className={`project-art project-art-${idx + 1}`}>
                 <div className="project-art-window">
                   <div className="window-dots"><i></i><i></i><i></i></div>
                   <span className="project-art-label">{project.title.split(' - ')[0]}</span>
                   <span className="project-art-code">{"{ }"}</span>
                 </div>
               </div>
               <div className="project-header">
                 <span className="project-number">0{idx + 1} / 0{projectsData.length}</span>
                 <div className="project-links">
                   {project.github && (
                     <Motion.a href={project.github} target="_blank" rel="noreferrer" whileHover={{ y: -2 }} aria-label={`GitHub repository for ${project.title}`}><Github size={17} /><span>Source</span></Motion.a>
                   )}
                   {project.live && (
                     <Motion.a href={project.live} target="_blank" rel="noreferrer" whileHover={{ y: -2 }} aria-label={`Live demo of ${project.title}`}><ExternalLink size={16} /><span>Live</span></Motion.a>
                   )}
                 </div>
               </div>

               <h3 className="project-title">{project.title}</h3>
               <div className="project-desc">
                 <ul>
                    {project.description.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                 </ul>
               </div>

               <ul className="project-tags">
                 {project.techStack.map((tag, i) => (
                   <li key={i}>{tag}</li>
                 ))}
               </ul>
             </div>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
