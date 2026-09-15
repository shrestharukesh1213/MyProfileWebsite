import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { PROJECTS, GITHUB_PROFILE } from "../data/projects.js";

export default function Projects() {
  return (
    <section className="section" id="Projects">
      <div className="wrap">
        <SectionHeading
          title="Projects"
          intro="Selected work from GitHub."
        />
        <div className="project-grid">
          {PROJECTS.map((p, i) => (
            <Reveal
              as="article"
              className={`project-card ${i === 0 ? "featured" : ""}`}
              key={p.title}
              delay={i * 90}
            >
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="tag-row">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={p.url} target="_blank" rel="noreferrer">
                  View code
                  <svg className="nudge" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="section-foot">
          <a className="btn" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
            See all on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
