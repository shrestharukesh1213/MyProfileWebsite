import { Link } from "react-router-dom";
import BlurWords from "./BlurWords.jsx";

export default function Hero() {
  return (
    <section className="hero" id="Home">
      <span className="hero-mega" aria-hidden="true">Builder</span>
      <div className="wrap hero-grid">
        <div>
          <h1 className="hero-name">
            <BlurWords
              words={[
                { text: "Rukesh" },
                { text: "Shrestha", accent: true },
              ]}
            />
          </h1>
          <p className="hero-summary rise rise-3">
            CSIT graduate building clean cross-platform mobile apps and web apps.
            I care about readable code, simple interfaces, and shipping real projects.
          </p>
          <div className="hero-ctas rise rise-3">
            <Link className="btn btn-primary" to="/projects">
              View projects
              <svg className="nudge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
            </Link>
            <Link className="btn" to="/contact">Contact me</Link>
          </div>
          <div className="hero-meta rise rise-3">
            <a href="https://github.com/shrestharukesh1213" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/shrestharukesh/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:shrestha.rukesh13@gmail.com">shrestha.rukesh13@gmail.com</a>
          </div>
        </div>
        <aside className="profile-card rise rise-3" aria-label="At a glance">
          <div className="abstract-art" aria-hidden="true">
            <span className="shape abstract-sun" />
            <span className="shape abstract-ring" />
            <span className="shape abstract-bar" />
            <span className="shape abstract-bar thin" />
            <span className="shape abstract-grid" />
            <span className="abstract-mono">RS</span>
          </div>
          <h3>At a glance</h3>
          <p>Based in Nepal. CSIT graduate. Building with Flutter.</p>
          <ul className="fact-list">
            <li><span>Focus</span><strong>Mobile, Web</strong></li>
            <li><span>Stack</span><strong>Flutter, React</strong></li>
            <li><span>Also</span><strong>Firebase, Git</strong></li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
