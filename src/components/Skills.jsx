import TerminalFrame from "./TerminalFrame.jsx";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import js from "../assets/javascript.svg";
import react from "../assets/react.svg";
import flutter from "../assets/flutter.svg";
import git from "../assets/git.svg";
import github from "../assets/github.svg";
import firebase from "../assets/firebase.svg";

const SKILLS = [
  { name: "html5", version: "5.3.0-1", icon: html, alt: "HTML" },
  { name: "css3", version: "3.0.0-2", icon: css, alt: "CSS" },
  { name: "javascript", version: "ecma2024-1", icon: js, alt: "JavaScript" },
  { name: "react", version: "18.3.1-1", icon: react, alt: "React" },
  { name: "flutter-sdk", version: "3.22.0-1", icon: flutter, alt: "Flutter" },
  { name: "firebase-tools", version: "13.11.0-1", icon: firebase, alt: "Firebase" },
  { name: "git", version: "2.45.2-1", icon: git, alt: "Git" },
  { name: "github-cli", version: "2.50.0-1", icon: github, alt: "GitHub" },
];

function Skills() {
  return (
    <div className="skills" id="Skills">
      <p className="section-tag">installed packages</p>
      <TerminalFrame path="stharukesh@arch: ~/skills">
        <div className="terminal-prompt">
          <span className="prompt-host">stharukesh@arch</span>
          <span className="prompt-dir">~/skills</span>
          <span className="prompt-branch">(main)</span>
          <span className="prompt-arrow">❯</span>
          <span className="prompt-cmd">pacman</span>
          <span className="prompt-arg">-Qe</span>
          <span className="terminal-cursor"></span>
        </div>
        <div className="skills-list">
          {SKILLS.map(({ name, version, icon, alt }, i) => (
            <div className={`logo-${i + 1}`} key={name} style={{ "--i": i }}>
              <img src={icon} className="skill-icon" alt={alt} />
              <p className="skill-name">{name}</p>
              <span className="skill-version">{version}</span>
            </div>
          ))}
        </div>
      </TerminalFrame>
    </div>
  );
}

export default Skills;
