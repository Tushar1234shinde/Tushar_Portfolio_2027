import { resumes } from "../data/resumes";

function ResumeLinks({ className = "" }: { className?: string }) {
  return (
    <div
      className={`resume-links ${className}`.trim()}
      role="group"
      aria-label="Download a role-specific resume"
    >
      {resumes.map((resume) => (
        <a
          key={resume.href}
          className="button button-outline button-small resume-link"
          href={resume.href}
          download={resume.downloadName}
          aria-label={`Download ${resume.label}`}
        >
          {resume.label}
        </a>
      ))}
    </div>
  );
}

export default ResumeLinks;
