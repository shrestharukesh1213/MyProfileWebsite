import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

const EMAIL = "shrestha.rukesh13@gmail.com";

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
    <section className="section" id="ContactMe">
      <div className="wrap">
        <SectionHeading
          title="Contact"
          intro="The fastest way to reach me is email. I reply within a day."
        />
        <div className="contact-panel">
          <div>
            <h3>Send a message</h3>
            <p>Tell me about the role or project, and include a timeline if you have one.</p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href={`mailto:${EMAIL}`}>Email me</a>
              <button className="btn" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
            </div>
            <p className="status-line">
              <span className="ping-wrap" aria-hidden="true" />
              Typically replies within a day
            </p>
          </div>
          <div className="contact-rows">
            <Reveal as="a" className="contact-row" href={`mailto:${EMAIL}`}>
              <span><small>Email</small>{EMAIL}</span>
            </Reveal>
            <Reveal as="a" className="contact-row" href="https://www.linkedin.com/in/shrestharukesh/" target="_blank" rel="noreferrer" delay={90}>
              <span><small>LinkedIn</small>Rukesh Shrestha</span>
            </Reveal>
            <Reveal as="a" className="contact-row" href="https://github.com/shrestharukesh1213" target="_blank" rel="noreferrer" delay={180}>
              <span><small>GitHub</small>shrestharukesh1213</span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
