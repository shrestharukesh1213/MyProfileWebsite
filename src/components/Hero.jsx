import { PROFILE, STATS } from "../data/site.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <h1 className="hero-name">
            <span className="rise">{PROFILE.firstName}</span>{" "}
            <span className="rise rise-1">{PROFILE.lastName}</span>
          </h1>
          <p className="hero-role rise rise-2">
            {PROFILE.role}: <strong>{PROFILE.stack}</strong>
          </p>
          <p className="hero-summary rise rise-2">
            At Hello Service I work on Flutter apps for wallet recharge, bank
            transfers, and parcel management. I also build web interfaces in
            React.
          </p>
          <div className="hero-ctas rise rise-3">
            <a className="btn btn-primary" href="#projects">
              See my work
              <svg className="nudge" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>
            </a>
            <a className="btn" href="#contact">Contact me</a>
          </div>
          <dl className="hero-stats rise rise-3">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="profile-card rise rise-3" aria-label="Currently">
          {PROFILE.photo ? (
            <img className="profile-photo" src={PROFILE.photo} alt="Portrait of Rukesh Shrestha" />
          ) : (
            <div className="abstract-art" aria-hidden="true">
              <span className="shape orb-a" />
              <span className="shape orb-b" />
              <span className="shape phone" />
              <span className="shape browser"><i /><i /><i /></span>
              <span className="shape grid-dots" />
              <span className="abstract-mono">RS</span>
            </div>
          )}
          <div className="profile-body">
            <h2>Currently</h2>
            <p>
              Mobile Developer at Hello Service. Before that, a Flutter
              internship at Miraai Technologies. Based in {PROFILE.location}.
            </p>
          </div>
        </aside>
      </div>
      <a className="scroll-cue rise rise-3" href="#projects" aria-label="Scroll to projects">
        <span>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </a>
    </section>
  );
}
