import { useState, useEffect } from "react";
import TerminalFrame from "./TerminalFrame.jsx";
import ParticleBackground from "./ParticleBackground.jsx";
import linkedin from "../assets/linkedin.png";
import github64 from "../assets/github64.png";

function Introduction() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}h ${m}m ${sec}s`;
    if (m > 0) return `${m}m ${sec}s`;
    return `${sec}s`;
  };

  return (
    <div className="introduction" id="Home">
      <ParticleBackground />
      <TerminalFrame path="stharukesh@arch: ~">
        <div className="terminal-prompt">
          <span className="prompt-host">stharukesh@arch</span>
          <span className="prompt-dir">~</span>
          <span className="prompt-branch">(main)</span>
          <span className="prompt-arrow">❯</span>
          <span className="prompt-cmd">fastfetch</span>
          <span className="terminal-cursor"></span>
        </div>

        <div className="ascii-content">
          <p style={{ color: "#1793D1", fontWeight: "bold", margin: 0 }}>stharukesh@arch</p>
          <p style={{ color: "#8fa1b3", margin: "2px 0 8px 0" }}>---------------</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>OS</span>: Arch Linux x86_64</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>Host</span>: Rukesh Shrestha Portfolio</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>Kernel</span>: Linux 6.14.0-arch1-1</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>Uptime</span>: {formatTime(elapsed)}</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>Shell</span>: fish 3.7.1</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>DE</span>: React 18.3 (Client environment)</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>WM</span>: Vite / Bun Dev Server</p>
          <p style={{ margin: "3px 0" }}><span style={{ color: "#1793D1", fontWeight: "bold" }}>CPU</span>: Web / Flutter Developer</p>

          <div className="intro-buttons" style={{ marginTop: "1.5rem" }}>
            <a href="https://github.com/shrestharukesh1213" className="intro-btn-link" target="_blank" rel="noopener noreferrer">
              <img src={github64} className="intro-icon" alt="github-icon" />
            </a>
            <a href="https://www.linkedin.com/in/shrestharukesh/" className="intro-btn-link" target="_blank" rel="noopener noreferrer">
              <img src={linkedin} className="intro-icon" alt="linkedin-icon" />
            </a>
          </div>
        </div>
      </TerminalFrame>
    </div>
  );
}

export default Introduction;
