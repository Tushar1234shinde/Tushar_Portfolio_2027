import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
];

function Navbar({
  active,
  theme,
  onThemeToggle,
}: {
  active: string;
  theme: "dark" | "light";
  onThemeToggle: () => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="nav-shell">
      <a className="logo" href="#home" aria-label="Tushar Shinde home">
        TS<span>.</span>
      </a>
      <button
        className="menu-button"
        type="button"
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
            aria-current={active === id ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <ThemeToggle theme={theme} onThemeToggle={onThemeToggle} />
      <div className="availability">
        <i /> Available
      </div>
    </header>
  );
}

export default Navbar;
