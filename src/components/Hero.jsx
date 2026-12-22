import { PROFILE } from "../data/site.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className={`wrap hero-grid${PROFILE.photo ? " has-photo" : ""}`}>
        <div className="hero-main">
          <h1 className="hero-name rise">
            {PROFILE.firstName} {PROFILE.lastName}
          </h1>
          <p className="hero-role rise rise-1">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <p className="hero-summary rise rise-2">
            Building Flutter apps at Hello Service and React interfaces for the
            web.
          </p>
          <div className="hero-ctas rise rise-3">
            <a className="btn btn-primary" href="#projects">View work</a>
            <a className="btn btn-ghost" href="#contact">Contact</a>
          </div>
        </div>

        {PROFILE.photo ? (
          <img
            className="profile-photo rise rise-3"
            src={PROFILE.photo}
            alt={`Portrait of ${PROFILE.name}`}
          />
        ) : null}
      </div>
    </section>
  );
}
