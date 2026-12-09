function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading reveal">
      <div className="section-kicker">
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
    </div>
  );
}

export default SectionHeading;
