import CertCard from "../components/CertCard";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/certifications";

function Certifications() {
  const visibleCertifications = certifications.filter((certification) => certification.show);

  return (
    <section id="certifications" className="section certifications-section">
      <SectionHeading eyebrow="06 · Credentials" title="Certifications & Achievements" />
      <div className="cert-grid">
        {visibleCertifications.map((certification, index) => (
          <CertCard key={certification.title} cert={certification} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Certifications;
