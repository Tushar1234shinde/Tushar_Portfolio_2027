import { useEffect, useRef, useState } from "react";

function Stat({ value, label }: { value: string; label: string }) {
  const target = Number.parseInt(value, 10);
  const suffix = value.slice(String(target).length);
  const statRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? target : 0,
  );

  useEffect(() => {
    const stat = statRef.current;
    if (!stat || count === target) return;
    if (typeof window.IntersectionObserver !== "function") {
      setCount(target);
      return;
    }

    let frame = 0;
    let startTime = 0;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry?.isIntersecting) return;
      observer.disconnect();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(target);
        return;
      }

      const animate = (now: number) => {
        if (!startTime) startTime = now;
        const progress = Math.min((now - startTime) / 1200, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(Math.round(target * eased));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
    observer.observe(stat);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div ref={statRef} className="stat reveal">
      <strong>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

export default Stat;
