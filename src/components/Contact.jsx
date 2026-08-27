import TerminalFrame from "./TerminalFrame.jsx";

function Contact() {
  return (
    <div className="contact-me" id="ContactMe">
      <p className="section-tag">open channels</p>
      <TerminalFrame path="stharukesh@arch: ~/contact">
        <div className="terminal-prompt">
          <span className="prompt-host">stharukesh@arch</span>
          <span className="prompt-dir">~/contact</span>
          <span className="prompt-branch">(main)</span>
          <span className="prompt-arrow">❯</span>
          <span className="prompt-cmd">ping</span>
          <span className="prompt-arg">-c 4 contact_methods</span>
          <span className="terminal-cursor"></span>
        </div>
        <div className="contact-ping">
          <p className="ping-line">
            PING contact_methods (127.0.0.1) 56(84) bytes of data.
          </p>
          <p className="ping-line">
            64 bytes from portfolio (127.0.0.1): icmp_seq=1 ttl=64 time=0.035 ms{" "}
            <span className="ping-ok">(Active Connection)</span>
          </p>
        </div>
        <div className="contact-grid">
          <a href="mailto:shrestha.rukesh13@gmail.com" className="contact-card">
            <span className="contact-label">[ Email ]</span>
            <span className="contact-value">shrestha.rukesh13@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/shrestharukesh/"
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-label">[ LinkedIn ]</span>
            <span className="contact-value">Rukesh Shrestha</span>
          </a>
        </div>
      </TerminalFrame>
    </div>
  );
}

export default Contact;
