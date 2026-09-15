export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <div>
            <p>© {new Date().getFullYear()} Rukesh Shrestha</p>
            <p className="muted">Flutter developer, based in Nepal</p>
          </div>
          <nav className="footer-socials" aria-label="Social">
            <a href="https://github.com/shrestharukesh1213" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/shrestharukesh/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:shrestha.rukesh13@gmail.com">Email</a>
          </nav>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
