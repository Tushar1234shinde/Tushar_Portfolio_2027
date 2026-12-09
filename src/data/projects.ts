export interface Project {
  key: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
  description: string[];
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    key: "proplattice",
    number: "01",
    title: "PropLattice",
    subtitle: "Real Estate Management System",
    image: "/projects/proplattice.webp",
    tags: ["React", "Vite", "Node.js", "Express", "Prisma", "JWT", "Cloudinary", "Meta Cloud API"],
    description: [
      "Role-based real estate operations and workforce platform for 4 roles (Admin, Executive, Inside Sales, Outside Sales), secured with JWT.",
      "Employee management, customer CRM (interest tracking, call logging) and customer assignment modules with role-specific dashboards and announcements.",
      "GPS geofenced attendance and property-visit verification with selfie/audio evidence (Cloudinary) and WhatsApp customer notifications via Meta Cloud API.",
    ],
    github: "",
    live: "https://real-estate-management-system-rho-ten.vercel.app",
  },
  {
    key: "servicehub",
    number: "02",
    title: "ServiceHub",
    subtitle: "Home Services Marketplace",
    image: "/projects/servicehub.webp",
    tags: ["Java 17", "Spring Boot", "React", "PostgreSQL", "JWT"],
    description: [
      "Multi-vendor marketplace connecting clients with home-service providers, with stateless JWT security and Role-Based Access Control (RBAC).",
      "15+ REST APIs covering vendor listings, escrow transactional workflows and customer reviews.",
    ],
    github: "",
    live: "https://service-hub-self-eta.vercel.app",
  },
  {
    key: "dsa",
    number: "03",
    title: "DSA Visualizer",
    subtitle: "",
    image: "/projects/dsa-visualizer.webp",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    description: [
      "Interactive platform visualizing step-by-step execution of 20+ algorithms and data structures, with smooth 60 FPS animations using Vite and React hooks.",
    ],
    github: "",
    live: "https://dsawebsite-six.vercel.app",
  },
];
