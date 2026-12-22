import SectionHeading from "./SectionHeading.jsx";
import { GITHUB_PROFILE, PROJECTS } from "../data/site.js";

function projectLinks(p) {
  if (p.links) return p.links;
  if (p.url) return [{ label: "Source", url: p.url }];
  return [];
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHeading title="Projects" />

        <div className="project-grid">
          {PROJECTS.map((p) => (
            <article
              className={`project-card${p.featured ? " project-featured" : ""}`}
              key={p.title}
            >
              <p className="pc-meta">{p.meta}</p>
              <h3>{p.title}</h3>
              <p className="pc-summary">{p.summary}</p>
              <ul className="tag-row">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {projectLinks(p).length ? (
                <div className="project-links">
                  {projectLinks(p).map((l) => (
                    <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
                      {l.label}
                      <svg className="nudge-up" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}

          <a className="github-tile" href={GITHUB_PROFILE} target="_blank" rel="noreferrer">
            <h3>More on GitHub</h3>
            <p>Additional repositories and coursework.</p>
            <span className="github-cta">
              Open profile
              <svg className="nudge-up" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
