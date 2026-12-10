import { useEffect, useRef, useState } from "react";
import Sakura from "sakura-js";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

function App() {
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  const sakuraRef = useRef<Sakura | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.warn("Unable to save the theme preference in local storage.", error);
    }
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#F5F7FA" : "#08090D");
  }, [theme]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (sakuraRef.current) {
      sakuraRef.current.start();
    } else {
      sakuraRef.current = new Sakura(".hero", {
        className: "sakura",
        fallSpeed: 1.5,
        minSize: 7,
        maxSize: 13,
        delay: 500,
        position: "fixed",
        hideScrollbars: false,
        colors: [
          {
            gradientColorStart: "var(--petal-start)",
            gradientColorEnd: "var(--petal-end)",
            gradientColorDegree: 120,
          },
        ],
      });
    }

    const sakura = sakuraRef.current;
    const updateDensity = () => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      sakura.settings.delay = isMobile ? 1800 : 500;
      sakura.settings.fallSpeed = isMobile ? 2.2 : 1.5;
    };
    updateDensity();
    window.addEventListener("resize", updateDensity);

    return () => {
      window.removeEventListener("resize", updateDensity);
      sakura.stop(true);
    };
  }, []);

  useEffect(() => {
    if (typeof window.IntersectionObserver !== "function") {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-42% 0px -48% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((element) => sectionObserver.observe(element));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar
        active={active}
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
