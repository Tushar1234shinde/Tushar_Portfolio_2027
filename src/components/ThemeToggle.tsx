import Icon from "./Icon";

function ThemeToggle({
  theme,
  onThemeToggle,
}: {
  theme: "dark" | "light";
  onThemeToggle: () => void;
}) {
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={theme === "light"}
      onClick={onThemeToggle}
    >
      <Icon key={theme} name={theme === "dark" ? "sun" : "moon"} size={18} />
    </button>
  );
}

export default ThemeToggle;
