export type CertificationIcon = "cloud" | "brain" | "code" | "globe" | "award";

export interface Certification {
  title: string;
  issuer: string;
  icon: CertificationIcon;
  url: string;
  show: boolean;
}

export const certifications: Certification[] = [
  {
    title: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "AWS",
    icon: "cloud",
    url: "",
    show: true,
  },
  {
    title: "Oracle OCI: 2025 AI Foundations Associate",
    issuer: "Oracle",
    icon: "brain",
    url: "",
    show: true,
  },
  {
    title: "Full Stack Developer: Java Plus Certification (A+ Grade)",
    issuer: "",
    icon: "code",
    url: "",
    show: true,
  },
  {
    title: "Full Stack Web Development Internship Completion Certificate",
    issuer: "Edufyi Tech Solutions · ID: ETS16396",
    icon: "globe",
    url: "",
    show: true,
  },
  {
    title: "HackNagpur 2.0 (participation)",
    issuer: "",
    icon: "award",
    url: "",
    show: false,
  },
];
