import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

const skills = [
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

const projects = [
  {
    key: "proplattice",
    number: "01",
    title: "PropLattice",
    subtitle: "Real Estate Management System",
    tags: ["React", "Vite", "Node.js", "Express", "Prisma", "JWT", "Cloudinary", "Meta Cloud API"],
    description: [
      "Role-based real estate operations and workforce platform for 4 roles (Admin, Executive, Inside Sales, Outside Sales), secured with JWT.",
      "Employee management, customer CRM (interest tracking, call logging) and customer assignment modules with role-specific dashboards and announcements.",
      "GPS geofenced attendance and property-visit verification with selfie/audio evidence (Cloudinary) and WhatsApp customer notifications via Meta Cloud API.",
    ],
    live: "https://real-estate-management-system-rho-ten.vercel.app",
  },
  {
    key: "servicehub",
    number: "02",
    title: "ServiceHub",
    subtitle: "Home Services Marketplace",
    tags: ["Java 17", "Spring Boot", "React", "PostgreSQL", "JWT"],
    description: [
      "Multi-vendor marketplace connecting clients with home-service providers, with stateless JWT security and Role-Based Access Control (RBAC).",
      "15+ REST APIs covering vendor listings, escrow transactional workflows and customer reviews.",
    ],
    live: "https://service-hub-self-eta.vercel.app",
  },
  {
    key: "dsa",
    number: "03",
    title: "DSA Visualizer",
    subtitle: "",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    description: [
      "Interactive platform visualizing step-by-step execution of 20+ algorithms and data structures, with smooth 60 FPS animations using Vite and React hooks.",
    ],
    live: "https://dsawebsite-six.vercel.app",
  },
];

const experience = [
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

const certifications = [
  ["Cloud", "AWS Cloud Quest: Cloud Practitioner", "AWS"],
  ["AI", "Oracle OCI: 2025 AI Foundations Associate", "Oracle"],
  ["Java", "Full Stack Developer: Java Plus Certification (A+ Grade)", ""],
  [
    "Web",
    "Full Stack Web Development Internship Completion Certificate",
    "Edufyi Tech Solutions · ID: ETS16396",
  ],
  ["Hack", "HackNagpur 2.0 (participation)", ""],
];

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    github: (
      <>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.4 4 5 5 0 0 0 19.2.5S18.1.1 15 1.8a13.4 13.4 0 0 0-7 0C4.9.1 3.8.5 3.8.5A5 5 0 0 0 3.6 4a5.4 5.4 0 0 0-1.4 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4" />
        <path d="M8 19c-3 .9-3-1.5-4-2" />
      </>
    ),
    external: (
      <>
        <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <path d="M2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
    check: (
      <>
        <path d="m5 12 4 4L19 6" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  japanese,
}: {
  eyebrow: string;
  title: string;
  japanese: string;
}) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker">
        <span>{eyebrow}</span>
        <span className="jp">{japanese}</span>
      </div>
      <h2>{title}</h2>
    </div>
  );
}

function Navbar({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-shell">
      <a className="logo" href="#home" aria-label="Tushar Shinde home">
        TS<span>.</span>
      </a>
      <button
        className="menu-button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav className={open ? "open" : ""} aria-label="Main navigation">
        {navItems.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="availability">
        <i /> Available
      </div>
    </header>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat reveal">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function SkillChip({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="skill-chip reveal" style={{ transitionDelay: `${Math.min(delay, 9) * 45}ms` }}>
      {children}
    </span>
  );
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "proplattice")
    return (
      <div className="mock-window property-ui">
        <div className="mock-bar">
          <span />
          <span />
          <span />
          <b>PropLattice</b>
        </div>
        <div className="mock-body">
          <aside>
            <strong>PL</strong>
            <i />
            <i />
            <i />
            <i />
          </aside>
          <main>
            <small>PROPERTY OVERVIEW</small>
            <h4>Good morning, Tushar</h4>
            <div className="metric-row">
              <b>
                248 <em>Properties</em>
              </b>
              <b>
                86 <em>Active leads</em>
              </b>
              <b>
                42 <em>Visits</em>
              </b>
            </div>
            <div className="chart">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </main>
        </div>
      </div>
    );
  if (type === "servicehub")
    return (
      <div className="mock-window service-ui">
        <div className="mock-bar">
          <span />
          <span />
          <span />
          <b>ServiceHub</b>
        </div>
        <div className="service-hero">
          <div>
            <small>HOME SERVICES, SIMPLIFIED</small>
            <h4>
              Expert help,
              <br />
              <i>right at home.</i>
            </h4>
            <span className="mock-button">Explore services</span>
          </div>
          <div className="service-orb">
            <b>4.9</b>
            <small>trusted rating</small>
          </div>
        </div>
        <div className="service-cards">
          <span>Cleaning</span>
          <span>Repairs</span>
          <span>Plumbing</span>
        </div>
      </div>
    );
  return (
    <div className="mock-window dsa-ui">
      <div className="mock-bar">
        <span />
        <span />
        <span />
        <b>DSA Visualizer</b>
      </div>
      <div className="dsa-layout">
        <aside>
          <small>ALGORITHMS</small>
          <b>Bubble Sort</b>
          <b>Quick Sort</b>
          <b>Binary Search</b>
        </aside>
        <main>
          <div className="bars">
            {[42, 68, 33, 82, 55, 92, 48, 74, 60].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="code-line">
            Comparing <em>arr[i]</em> and <em>arr[i + 1]</em>
          </div>
        </main>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card reveal">
      <div className="project-image">
        <ProjectVisual type={project.key} />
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
            <a href={project.live} target="_blank" rel="noreferrer" className="button button-small">
              Live Demo <Icon name="external" size={15} />
            </a>
            <a
              href="https://github.com/Tushar1234shinde"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <Icon name="github" size={17} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function TimelineItem({ item, index }: { item: (typeof experience)[number]; index: number }) {
  return (
    <article className="timeline-item reveal">
      <div className="timeline-dot">
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="timeline-meta">
        <time>{item.date}</time>
        <span>{item.meta}</span>
      </div>
      <div className="timeline-content">
        <h3>{item.role}</h3>
        <h4>{item.company}</h4>
        <ul>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CertCard({ cert, index }: { cert: string[]; index: number }) {
  return (
    <article className="cert-card reveal">
      <span className="cert-icon">{cert[0]}</span>
      <div>
        <small>{String(index + 1).padStart(2, "0")}</small>
        <h3>{cert[1]}</h3>
        {cert[2] && <p>{cert[2]}</p>}
      </div>
      <Icon name="check" size={19} />
    </article>
  );
}

function Footer() {
  return (
    <footer>
      <p>
        © 2026 Tushar Shinde <span>·</span> Nagpur, India
      </p>
      <span className="footer-petal" aria-hidden="true" />
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sakura = prefersReducedMotion
      ? undefined
      : new window.Sakura("body", {
          className: "sakura",
          fallSpeed: 1.5,
          minSize: 7,
          maxSize: 13,
          delay: 500,
          position: "fixed",
          hideScrollbars: false,
          colors: [
            {
              gradientColorStart: "rgba(242, 167, 184, 0.72)",
              gradientColorEnd: "rgba(255, 214, 223, 0.42)",
              gradientColorDegree: 120,
            },
          ],
        });

    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-42% 0px -48% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((el) => sectionObserver.observe(el));
    return () => {
      sakura?.stop();
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`,
    );
    window.location.href = `mailto:tusharshinderajput2004@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site">
      <Navbar active={active} />
      <main>
        <section id="home" className="hero">
          <div className="hero-scene" aria-hidden="true">
            <img src="/assets/sakura-night.png" alt="" />
            <div className="hero-scene-shade" />
          </div>
          <div className="hero-frame" aria-hidden="true">
            <span>01</span>
            <span>SAKURA — NAGPUR</span>
          </div>
          <div className="hero-glow" aria-hidden="true" />
          <span className="hero-kanji jp" aria-hidden="true">
            桜
          </span>
          <div className="hero-content">
            <div className="hero-label intro intro-1">
              <span /> 桜 · Portfolio 2026
            </div>
            <h1 className="intro intro-2">
              Tushar <em>Shinde</em>
            </h1>
            <p className="hero-role intro intro-3">
              Software Engineer <i /> Java &amp; Full Stack Developer
            </p>
            <p className="hero-tagline intro intro-4">
              Building scalable REST APIs, secure JWT/RBAC architectures and responsive full-stack
              applications with Java, Spring Boot, React and PostgreSQL.
            </p>
            <div className="hero-actions intro intro-5">
              <a href="#projects" className="button">
                View Projects <Icon name="arrow" />
              </a>
              <a href="#contact" className="button button-outline">
                Contact Me
              </a>
            </div>
          </div>
          <div className="hero-side-note intro intro-5">
            <span>Based in</span>Nagpur, India
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about">
            <span>Scroll</span>
            <i />
          </a>
        </section>

        <div className="tech-ribbon" aria-hidden="true">
          <div>
            <span>Java</span>
            <i>桜</i>
            <span>Spring Boot</span>
            <i>桜</i>
            <span>React</span>
            <i>桜</i>
            <span>PostgreSQL</span>
            <i>桜</i>
            <span>REST APIs</span>
            <i>桜</i>
            <span>Java</span>
            <i>桜</i>
            <span>Spring Boot</span>
            <i>桜</i>
            <span>React</span>
            <i>桜</i>
            <span>PostgreSQL</span>
            <i>桜</i>
            <span>REST APIs</span>
            <i>桜</i>
          </div>
        </div>

        <section id="about" className="section about">
          <SectionHeading eyebrow="02 · Profile" title="About Me" japanese="私について" />
          <div className="about-grid">
            <div className="portrait-wrap reveal">
              <div className="portrait">
                <span className="jp">開発者</span>
                <strong>TS</strong>
                <div className="portrait-line" />
              </div>
              <p>
                <Icon name="location" /> Nagpur, Maharashtra, India
              </p>
            </div>
            <div className="about-copy reveal">
              <p className="lead">
                Software Developer with hands-on experience designing, building and deploying
                scalable backend services, RESTful APIs and full-stack applications using Java,
                Spring Boot, React and PostgreSQL.
              </p>
              <p>
                Strong foundation in Object-Oriented Design, Data Structures &amp; Algorithms and
                SQL query optimization, with experience in secure JWT/RBAC architectures, Agile
                teams and the complete SDLC.
              </p>
              <div className="education">
                <article>
                  <span>2021—2025</span>
                  <h3>B.Tech in Computer Science Engineering</h3>
                  <p>G. Wanjari College, Nagpur</p>
                  <strong>CGPA 7.73/10</strong>
                </article>
                <article>
                  <span>2020—2021</span>
                  <h3>Higher Secondary (12th)</h3>
                  <p>Navpratibha Jr. College</p>
                  <strong>80.30%</strong>
                </article>
              </div>
            </div>
          </div>
          <div className="stats-grid">
            <Stat value="100+" label="students taught" />
            <Stat value="85%+" label="pass rate" />
            <Stat value="15+" label="projects mentored" />
            <Stat value="20+" label="algorithms visualized" />
            <Stat value="15+" label="REST APIs built" />
            <Stat value="4" label="internships and roles" />
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <SectionHeading eyebrow="03 · Expertise" title="Technical Arsenal" japanese="技術" />
          <div className="skills-grid">
            {skills.map((group, groupIndex) => (
              <article className="skill-card reveal" key={group.title}>
                <div className="skill-card-head">
                  <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-list">
                  {group.items.map((item, i) => (
                    <SkillChip key={item} delay={i}>
                      {item}
                    </SkillChip>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <SectionHeading eyebrow="04 · Selected work" title="Featured Projects" japanese="制作" />
          <div className="projects-list">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <SectionHeading eyebrow="05 · Journey" title="Experience" japanese="経験" />
          <div className="timeline">
            {experience.map((item, i) => (
              <TimelineItem key={`${item.company}-${item.date}`} item={item} index={i} />
            ))}
          </div>
        </section>

        <section id="certifications" className="section certifications-section">
          <SectionHeading
            eyebrow="06 · Credentials"
            title="Certifications & Achievements"
            japanese="認定"
          />
          <div className="cert-grid">
            {certifications.map((cert, i) => (
              <CertCard key={cert[1]} cert={cert} index={i} />
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-head reveal">
            <span className="jp">連絡</span>
            <p>07 · Contact</p>
            <h2>
              Let&apos;s build something <em>together.</em>
            </h2>
          </div>
          <div className="contact-grid">
            <div className="contact-info reveal">
              <a className="email-link" href="mailto:tusharshinderajput2004@gmail.com">
                <Icon name="mail" size={22} />
                <span>tusharshinderajput2004@gmail.com</span>
                <Icon name="arrow" />
              </a>
              <div className="contact-links">
                <a href="tel:+919021644331">
                  <Icon name="phone" />
                  <span>
                    <small>Phone</small>+91-9021644331
                  </span>
                </a>
                <a
                  href="https://linkedin.com/in/tushar-shinde-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="linkedin" />
                  <span>
                    <small>LinkedIn</small>linkedin.com/in/tushar-shinde-link
                  </span>
                </a>
                <a href="https://github.com/Tushar1234shinde" target="_blank" rel="noreferrer">
                  <Icon name="github" />
                  <span>
                    <small>GitHub</small>github.com/Tushar1234shinde
                  </span>
                </a>
              </div>
            </div>
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form reveal">
              <div className="form-row">
                <label>
                  Name
                  <input name="name" required placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required placeholder="you@email.com" />
                </label>
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project"
                />
              </label>
              <button className="button" type="submit">
                Send Message <Icon name="arrow" />
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
