import Icon from "../components/Icon";

function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-scene" aria-hidden="true">
          <img src="/assets/sakura-night.png" alt="" fetchPriority="high" />
          <div className="hero-scene-shade" />
        </div>
        <div className="hero-frame" aria-hidden="true">
          <span>01</span>
          <span>SAKURA — NAGPUR</span>
        </div>
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-label intro intro-1">
            <span /> Portfolio 2026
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
            <a href="/resume.pdf" className="button button-outline" download>
              Download Resume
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
          <i className="ribbon-dot" />
          <span>Spring Boot</span>
          <i className="ribbon-dot" />
          <span>React</span>
          <i className="ribbon-dot" />
          <span>PostgreSQL</span>
          <i className="ribbon-dot" />
          <span>REST APIs</span>
          <i className="ribbon-dot" />
          <span>Java</span>
          <i className="ribbon-dot" />
          <span>Spring Boot</span>
          <i className="ribbon-dot" />
          <span>React</span>
          <i className="ribbon-dot" />
          <span>PostgreSQL</span>
          <i className="ribbon-dot" />
          <span>REST APIs</span>
          <i className="ribbon-dot" />
        </div>
      </div>
    </>
  );
}

export default Hero;
