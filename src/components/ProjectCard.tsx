import type { Project } from "../data/projects";
import Icon from "./Icon";
import ProjectVisual from "./ProjectVisual";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card reveal">
      <div className="project-image">
        <ProjectVisual project={project} />
        <span className="project-number">{project.number}</span>
      </div>
      <div className="project-copy">
        <div>
          <span className="project-label">Featured project</span>
          <h3>{project.title}</h3>
          {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        </div>
        <div className="project-details">
          <ul>
            {project.description.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-actions">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="button button-small"
              >
                Live Demo <Icon name="external" size={15} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="text-link">
                <Icon name="github" size={17} /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
