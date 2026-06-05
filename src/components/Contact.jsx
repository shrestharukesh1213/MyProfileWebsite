import TerminalFrame from "./TerminalFrame.jsx";

function Contact() {
  return (
    <div className="contact-me" id="ContactMe">
      <TerminalFrame path="stharukesh@arch: ~/contact">
        <div className="terminal-prompt">
          <span className="prompt-host">stharukesh@arch</span>
          <span className="prompt-dir">~/contact</span>
          <span className="prompt-branch">(main)</span>
          <span className="prompt-arrow">❯</span>
          <span className="prompt-cmd">ping</span> -c 4 contact_methods
          <span className="terminal-cursor"></span>
        </div>
        <div style={{ color: "#a3be8c", marginBottom: "1.5rem", fontFamily: "JetBrains Mono, monospace" }}>
          <p>PING contact_methods (127.0.0.1) 56(84) bytes of data.</p>
          <p>64 bytes from portfolio (127.0.0.1): icmp_seq=1 ttl=64 time=0.035 ms (Active Connection)</p>
        </div>
        <div className="contact-grid" style={{ width: "100%" }}>
          <a href="tel:123456789" className="contact-card">
            <span className="contact-label">[ Phone ]</span>
            <span className="contact-value">123456789</span>
          </a>
          <a href="mailto:shrestha.rukesh13@gmail.com" className="contact-card">
            <span className="contact-label">[ Email ]</span>
            <span className="contact-value">shrestha.rukesh13@gmail.com</span>
          </a>
          <a href="https://wa.me/123456789" className="contact-card" target="_blank" rel="noopener noreferrer">
            <span className="contact-label">[ WhatsApp ]</span>
            <span className="contact-value">123456789</span>
          </a>
          <a href="https://www.linkedin.com/in/shrestharukesh/" className="contact-card" target="_blank" rel="noopener noreferrer">
            <span className="contact-label">[ LinkedIn ]</span>
            <span className="contact-value">Rukesh Shrestha</span>
          </a>
        </div>
      </TerminalFrame>
    </div>
  );
}

export default Contact;
