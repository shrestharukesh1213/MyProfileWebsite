import { EMAIL, GITHUB_PROFILE, LINKEDIN_URL } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <a className="footer-brand" href="#top" aria-label="Back to top">
            <span className="brand-mark">RS</span>
            <span>
              <strong>Rukesh Shrestha</strong>
            </span>
          </a>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#projects">Work</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#journey">Journey</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-socials">
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Rukesh Shrestha</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
