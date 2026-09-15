export default function SectionHeading({ title, intro }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  );
}
