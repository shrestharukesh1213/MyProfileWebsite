import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import js from "../assets/javascript.svg";
import react from "../assets/react.svg";
import flutter from "../assets/flutter.svg";
import git from "../assets/git.svg";
import github from "../assets/github.svg";
import firebase from "../assets/firebase.svg";

const GROUPS = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      { name: "HTML", note: "Accessible page structure", icon: html },
      { name: "CSS", note: "Layouts and responsive styling", icon: css },
      { name: "JavaScript", note: "Interactive web logic", icon: js },
      { name: "React", note: "Component-based web apps", icon: react },
    ],
  },
  {
    key: "mobile",
    title: "Mobile and backend",
    badge: "Current focus",
    items: [
      { name: "Flutter", note: "Cross-platform mobile apps", icon: flutter, primary: true },
      { name: "Firebase", note: "Auth, databases, hosting", icon: firebase },
    ],
  },
  {
    key: "tools",
    title: "Tools",
    items: [
      { name: "Git", note: "Version control", icon: git },
      { name: "GitHub", note: "Collaboration and reviews", icon: github },
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState(1);
  const group = GROUPS[active];

  return (
    <section className="section" id="Skills">
      <div className="wrap">
        <SectionHeading
          title="Skills"
          intro="Tools I use most."
        />
        <div className="tabs" role="tablist" aria-label="Skill groups">
          {GROUPS.map((g, i) => (
            <button
              key={g.key}
              role="tab"
              aria-selected={i === active}
              aria-controls={`skill-panel-${g.key}`}
              id={`skill-tab-${g.key}`}
              className={`tab${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              {g.title}
              <span className="skill-count">{g.items.length}</span>
            </button>
          ))}
        </div>
        <div
          key={group.key}
          className="tab-panel skill-group featured-group"
          role="tabpanel"
          id={`skill-panel-${group.key}`}
          aria-labelledby={`skill-tab-${group.key}`}
        >
          <div className="skill-group-head">
            <h3>{group.title}</h3>
            {group.badge ? <span className="group-badge">{group.badge}</span> : null}
          </div>
          <ul className="skill-list">
            {group.items.map((s) => (
              <li key={s.name} className={s.primary ? "primary" : ""}>
                <img src={s.icon} alt="" aria-hidden="true" />
                <span className="skill-text">
                  <strong>{s.name}</strong>
                  <small>{s.note}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
