import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "Home", label: "HOME" },
  { id: "AboutMe", label: "ABOUT ME" },
  { id: "Skills", label: "SKILLS" },
  { id: "ContactMe", label: "CONTACT ME" },
];

function Navbar() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav className="navbar">
      <button
        className="nav-brand"
        onClick={() => scrollTo("Home")}
        aria-label="Back to top"
      >
        <span>
          stharukesh<span className="brand-at">@</span>arch
        </span>
        <span className="brand-cursor" />
      </button>
      <div className="navbar-links">
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            className={`nav-link${active === id ? " active" : ""}`}
            onClick={() => scrollTo(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
