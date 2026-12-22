import SectionHeading from "./SectionHeading.jsx";
import { SKILL_GROUPS } from "../data/site.js";

function SkillIcon({ item }) {
  if (item.Icon) {
    const Icon = item.Icon;
    return <Icon />;
  }
  if (item.icon) {
    return <img src={item.icon} alt="" aria-hidden="true" />;
  }
  return (
    <span className="mono-badge" aria-hidden="true">{item.mono}</span>
  );
}

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="wrap">
        <SectionHeading title="Skills" />
        <div className="skills-bento">
          {SKILL_GROUPS.map((group) => (
            <article key={group.key} className="skill-card">
              <h3>{group.title}</h3>
              <ul className="skill-rows">
                {group.items.map((s) => (
                  <li key={s.name}>
                    <SkillIcon item={s} />
                    <span className="skill-text">
                      <strong>{s.name}</strong>
                      <small>{s.note}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
