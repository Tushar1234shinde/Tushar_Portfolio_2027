import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import Stat from "../components/Stat";

function About() {
  return (
    <section id="about" className="section about">
      <SectionHeading eyebrow="02 · Profile" title="About Me" />
      <div className="about-grid">
        <div className="portrait-wrap reveal">
          <div className="portrait">
            <strong>TS</strong>
            <div className="portrait-line" />
          </div>
          <p>
            <Icon name="location" /> Nagpur, Maharashtra, India
          </p>
        </div>
        <div className="about-copy reveal">
          <p className="lead">
            Software Developer with hands-on experience designing, building and deploying scalable
            backend services, RESTful APIs and full-stack applications using Java, Spring Boot,
            React and PostgreSQL.
          </p>
          <p>
            Strong foundation in Object-Oriented Design, Data Structures &amp; Algorithms and SQL
            query optimization, with experience in secure JWT/RBAC architectures, Agile teams and
            the complete SDLC.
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
  );
}

export default About;
