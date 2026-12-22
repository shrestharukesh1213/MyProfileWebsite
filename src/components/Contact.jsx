import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import { EMAIL, SOCIALS } from "../data/site.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <SectionHeading title="Contact" />
        <div className="contact-panel">
          <div className="contact-main">
            <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="hero-ctas">
              <button className="btn" onClick={copy} type="button" aria-live="polite">
                {copied ? (
                  <>
                    Copied
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5" /></svg>
                  </>
                ) : (
                  "Copy email"
                )}
              </button>
            </div>
          </div>
          <div className="contact-rows">
            {SOCIALS.map((s) => (
              <a className="contact-row" key={s.label} href={s.url} target={s.url.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer">
                <span>
                  <small>{s.label}</small>
                  {s.handle}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
