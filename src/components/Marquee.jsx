import { TICKER } from "../data/site.js";

// Decorative: the same tools are listed with context in the Skills section,
// so screen readers skip this band entirely.
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div className="marquee-half" key={half}>
            {TICKER.map((t) => (
              <span className="marquee-item" key={`${half}-${t}`}>{t}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
