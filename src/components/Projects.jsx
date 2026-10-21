import SectionHeading from "./SectionHeading.jsx";
import { GITHUB_PROFILE, PROJECTS } from "../data/site.js";

function projectLinks(p) {
  if (p.links) return p.links;
  if (p.url) return [{ label: "View code", url: p.url }];
  return [];
}

export default function Projects() {
  const [featured, ...rest] = PROJECTS;
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHeading
          title="Apps and sites I've built."
          intro="Most of these have public repos. Hello Service is company code, so there's no link for it."
        />

        {featured ? (
          <article className="project-featured">
            <div className="pf-main">
              <p className="pf-kicker">Featured project</p>
              <p className="pf-meta">{featured.meta}</p>
              <h3>{featured.title}</h3>
              <p className="pf-tagline">{featured.tagline}</p>
              <p className="pf-summary">{featured.summary}</p>
              <ul className="pf-highlights">
                {featured.highlights.map((h) => (
                  <li key={h}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5" /></svg>
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="tag-row">
                {featured.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {projectLinks(featured).length ? (
                <div className="project-links">
                  {projectLinks(featured).map((l) => (
                    <a key={l.label} className="btn btn-primary btn-sm" href={l.url} target="_blank" rel="noreferrer">
                      {l.label}
                      <svg className="nudge-up" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="pf-side" aria-hidden="true">
              <span className="pf-shape pf-circle" />
              <span className="pf-shape pf-phone" />
              <span className="pf-shape pf-dots" />
            </div>
          </article>
        ) : null}

        <div className="project-grid">
          {rest.map((p) => (
            <article className="project-card" key={p.title}>
              <p className="pc-meta">{p.meta}</p>
              <h3>{p.title}</h3>
              <p className="pc-tagline">{p.tagline}</p>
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
            <p>Coursework, side projects, and older experiments.</p>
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
