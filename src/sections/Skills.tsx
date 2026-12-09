import SectionHeading from "../components/SectionHeading";
import SkillChip from "../components/SkillChip";
import { skills } from "../data/portfolio";

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <SectionHeading eyebrow="03 · Expertise" title="Technical Arsenal" />
      <div className="skills-grid">
        {skills.map((group, groupIndex) => (
          <article className="skill-card reveal" key={group.title}>
            <div className="skill-card-head">
              <span>{String(groupIndex + 1).padStart(2, "0")}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="skill-list">
              {group.items.map((item, index) => (
                <SkillChip key={item} delay={index}>
                  {item}
                </SkillChip>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
