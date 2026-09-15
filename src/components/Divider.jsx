export default function Divider({ variant = "bars" }) {
  if (variant === "curve") {
    return (
      <div className="divider" aria-hidden="true">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0 32 C 200 62, 400 2, 600 30 S 1000 58, 1200 24" />
          <circle cx="150" cy="30" r="7" className="dot" />
          <circle cx="1050" cy="28" r="5" className="dot" />
        </svg>
      </div>
    );
  }
  return (
    <div className="divider bars" aria-hidden="true">
      <span className="bar long" />
      <span className="bar short" />
      <span className="disc" />
      <span className="bar mid" />
    </div>
  );
}
