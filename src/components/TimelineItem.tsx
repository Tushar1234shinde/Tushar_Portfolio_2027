import type { Experience } from "../data/portfolio";

function TimelineItem({ item, index }: { item: Experience; index: number }) {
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

export default TimelineItem;
