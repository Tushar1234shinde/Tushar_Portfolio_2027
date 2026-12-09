import { useState } from "react";
import type { Project } from "../data/projects";

function ProjectVisual({ project }: { project: Project }) {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <div className="project-preview-frame">
      {imageAvailable ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          onError={() => setImageAvailable(false)}
        />
      ) : (
        <div
          className="project-placeholder"
          role="img"
          aria-label={`${project.title} screenshot placeholder`}
        >
          <span>{project.title}</span>
        </div>
      )}
    </div>
  );
}

export default ProjectVisual;
