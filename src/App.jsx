import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import About from "./components/About.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import SocialRail from "./components/SocialRail.jsx";
import { THEME_STORAGE_KEY, getInitialTheme, themeById } from "./theme.js";

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const firstRun = useRef(true);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage unavailable: theme still applies for this session.
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", themeById(theme).themeColor);
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // Ease the brightness change instead of swapping it in one frame.
    document.documentElement.classList.add("theme-fade");
    const t = setTimeout(
      () => document.documentElement.classList.remove("theme-fade"),
      350
    );
    return () => {
      clearTimeout(t);
      document.documentElement.classList.remove("theme-fade");
    };
  }, [theme]);

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar theme={theme} onThemeChange={setTheme} />
      <SocialRail />
      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <Skills />
        <About />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
