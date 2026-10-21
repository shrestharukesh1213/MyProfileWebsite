import { useEffect, useState } from "react";
import { EMAIL, LINKEDIN_URL, GITHUB_PROFILE } from "../data/site.js";
import ThemeSwitcher from "./ThemeSwitcher.jsx";

const LINKS = [
  { href: "#projects", label: "Work", id: "projects" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#about", label: "About", id: "about" },
  { href: "#journey", label: "Journey", id: "journey" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Navbar({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <span className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="nav-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Back to top">
          <span className="brand-mark">RS</span>
          <span className="brand-name">
            Rukesh Shrestha
            <small>Mobile + web</small>
          </span>
        </a>

        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={l.href}
              onClick={() => setOpen(false)}
              className={active === l.id ? "active" : ""}
              aria-current={active === l.id ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
          <span className="nav-mobile-only">
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </span>
        </nav>

        <div className="nav-actions">
          <ThemeSwitcher theme={theme} onChange={onThemeChange} />
          <button
            className="icon-btn menu-toggle"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
