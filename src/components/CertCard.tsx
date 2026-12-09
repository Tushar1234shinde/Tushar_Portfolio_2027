import type { Certification } from "../data/certifications";
import Icon from "./Icon";

function CertCard({ cert, index }: { cert: Certification; index: number }) {
  return (
    <article className={`cert-card reveal${cert.url ? " has-verify" : ""}`}>
      <span className="cert-icon">
        <Icon name={cert.icon} size={22} />
      </span>
      <div>
        <small>{String(index + 1).padStart(2, "0")}</small>
        <h3>{cert.title}</h3>
        {cert.issuer && <p>{cert.issuer}</p>}
      </div>
      {cert.url && (
        <a className="cert-verify" href={cert.url} target="_blank" rel="noreferrer">
          Verify <Icon name="external" size={14} />
        </a>
      )}
    </article>
  );
}

export default CertCard;
