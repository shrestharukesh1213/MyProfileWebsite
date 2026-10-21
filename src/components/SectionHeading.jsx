export default function SectionHeading({ title, intro }) {
  return (
    <div className="sec-head">
      <h2 className="sec-title">{title}</h2>
      {intro ? <p className="sec-intro">{intro}</p> : null}
    </div>
  );
}
