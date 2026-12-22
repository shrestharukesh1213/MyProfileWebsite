import SectionHeading from "./SectionHeading.jsx";
import { JOURNEY } from "../data/site.js";

export default function Journey() {
  return (
    <section className="section section-alt" id="journey">
      <div className="wrap journey-wrap">
        <SectionHeading title="Journey" />
        <ol className="timeline">
          {JOURNEY.map((j) => (
            <li className="timeline-item" key={j.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <p className="timeline-phase">{j.phase}</p>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
