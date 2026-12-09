import SectionHeading from "../components/SectionHeading";
import TimelineItem from "../components/TimelineItem";
import { experience } from "../data/portfolio";

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <SectionHeading eyebrow="05 · Journey" title="Experience" />
      <div className="timeline">
        {experience.map((item, index) => (
          <TimelineItem key={`${item.company}-${item.date}`} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Experience;
