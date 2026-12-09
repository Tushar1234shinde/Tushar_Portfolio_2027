export const skills = [
  {
    title: "Languages",
    items: ["Java (Core/Advanced)", "JavaScript (ES6+)", "SQL", "PL/SQL", "Python", "C"],
  },
  {
    title: "Backend & APIs",
    items: [
      "Spring Boot",
      "Spring Security",
      "Hibernate ORM",
      "Spring Data JPA",
      "REST APIs",
      "Microservices",
      "JWT",
      "Servlets",
      "JSP",
      "Node.js",
      "Express.js",
      "Prisma ORM",
    ],
  },
  {
    title: "Frontend",
    items: ["React.js", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Vite", "AJAX"],
  },
  { title: "Databases", items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB"] },
  {
    title: "Tools & DevOps",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Apache Maven",
      "Postman",
      "Cloudinary",
      "Vercel",
      "Linux/Unix",
      "VS Code",
    ],
  },
  {
    title: "Core Concepts",
    items: ["DSA", "OOP", "DBMS", "System Design Fundamentals", "SDLC (Agile)"],
  },
];

export interface Experience {
  role: string;
  company: string;
  date: string;
  meta: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    role: "Full Stack Web Development Intern",
    company: "Edufyi Tech Solutions",
    date: "09/2026 — 01/2027",
    meta: "Current",
    points: [
      "Building end-to-end full-stack web applications, integrating responsive front-end interfaces with REST APIs and databases.",
      "Developing reusable UI components and clean, modular endpoints; using Git/GitHub and deploying to cloud platforms.",
    ],
  },
  {
    role: "Technical Trainer",
    company: "Seed Infotech Pvt. Ltd",
    date: "06/2025 — 03/2026",
    meta: "Nagpur",
    points: [
      "Taught C, PL/SQL, JavaScript and Core Data Structures to 100+ engineering students, maintaining an 85%+ pass rate.",
      "Mentored students through 15+ full-stack and logic-building projects; conducted mock interviews, code reviews and DSA sessions.",
    ],
  },
  {
    role: "Full Stack Web Development Intern",
    company: "YHills",
    date: "03/2025 — 06/2025",
    meta: "Remote",
    points: [
      "Engineered 10+ reusable React components integrated with backend REST APIs, improving UI responsiveness.",
      "Built, tested and documented API workflows with Git and Postman in Agile; refactored layouts with Tailwind CSS for cross-device responsiveness.",
    ],
  },
  {
    role: "Trainee Software Developer",
    company: "SETTribe LLP",
    date: "12/2024 — 05/2025",
    meta: "Nagpur",
    points: [
      "Developed microservices and RESTful endpoints using Spring Boot and Spring Data JPA backed by PostgreSQL.",
      "Integrated React components with backend business logic to automate CRUD operations; designed schemas and optimized SQL queries.",
    ],
  },
];
