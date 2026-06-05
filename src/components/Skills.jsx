import TerminalFrame from "./TerminalFrame.jsx";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import js from "../assets/javascript.svg";
import react from "../assets/react.svg";
import flutter from "../assets/flutter.svg";
import git from "../assets/git.svg";
import github from "../assets/github.svg";
import firebase from "../assets/firebase.svg";

function Skills() {
  return (
    <div className="skills" id="Skills">
      <TerminalFrame path="stharukesh@arch: ~/skills">
        <div className="terminal-prompt">
          <span className="prompt-host">stharukesh@arch</span>
          <span className="prompt-dir">~/skills</span>
          <span className="prompt-branch">(main)</span>
          <span className="prompt-arrow">❯</span>
          <span className="prompt-cmd">pacman</span> -Qe
          <span className="terminal-cursor"></span>
        </div>
        <div className="skills-list" style={{ border: "none", background: "transparent", padding: 0 }}>
          <div className="logo-1">
            <img src={html} className="skill-icon" alt="HTML" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>html5</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>5.3.0-1</span>
          </div>
          <div className="logo-2">
            <img src={css} className="skill-icon" alt="CSS" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>css3</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>3.0.0-2</span>
          </div>
          <div className="logo-3">
            <img src={js} className="skill-icon" alt="JavaScript" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>javascript</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>ecma2024-1</span>
          </div>
          <div className="logo-4">
            <img src={react} className="skill-icon" alt="React" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>react</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>18.3.1-1</span>
          </div>
          <div className="logo-5">
            <img src={flutter} className="skill-icon" alt="Flutter" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>flutter-sdk</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>3.22.0-1</span>
          </div>
          <div className="logo-6">
            <img src={firebase} className="skill-icon" alt="Firebase" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>firebase-tools</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>13.11.0-1</span>
          </div>
          <div className="logo-7">
            <img src={git} className="skill-icon" alt="Git" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>git</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>2.45.2-1</span>
          </div>
          <div className="logo-8">
            <img src={github} className="skill-icon" alt="GitHub" />
            <p style={{ color: "#a3be8c", margin: 0, fontWeight: "bold" }}>github-cli</p>
            <span style={{ color: "#8fa1b3", fontSize: "0.85rem" }}>2.50.0-1</span>
          </div>
        </div>
      </TerminalFrame>
    </div>
  );
}

export default Skills;
