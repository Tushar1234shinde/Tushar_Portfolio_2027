function SkillChip({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="skill-chip reveal" style={{ transitionDelay: `${Math.min(delay, 9) * 45}ms` }}>
      {children}
    </span>
  );
}

export default SkillChip;
