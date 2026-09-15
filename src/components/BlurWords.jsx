export default function BlurWords({ words, className = "" }) {
  const full = words.map((w) => w.text).join(" ");
  return (
    <span className={className} aria-label={full} role="text">
      {words.map((w, i) => (
        <span
          key={`${w.text}-${i}`}
          className={`bw-word${w.accent ? " bw-accent" : ""}`}
          style={{ "--d": `${i * 110}ms` }}
          aria-hidden="true"
        >
          {w.text}
        </span>
      ))}
    </span>
  );
}
