import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <SectionHeading eyebrow="04 · Selected work" title="Featured Projects" />
      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
