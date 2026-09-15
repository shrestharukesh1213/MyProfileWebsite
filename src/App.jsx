import { useEffect } from "react";
import { HashRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import AboutMe from "./components/AboutMe.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Divider from "./components/Divider.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageTransition({ children }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <h2>Page not found</h2>
        <p className="muted" style={{ marginTop: "0.6rem" }}>That address does not exist here.</p>
        <div className="hero-ctas">
          <Link className="btn btn-primary" to="/">Back home</Link>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
      <HashRouter>
        <div className="page">
          <ScrollToTop />
          <button
            className="skip-link"
            onClick={() => {
              const main = document.getElementById("main");
              main?.focus({ preventScroll: true });
              main?.scrollIntoView();
            }}
          >
            Skip to content
          </button>
          <Navbar />
          <main id="main" tabIndex={-1}>
            <PageTransition>
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/about" element={<AboutMe />} />
                <Route path="/skills" element={<Skills />} />
                <Route
                  path="/projects"
                  element={
                    <>
                      <Projects />
                      <Divider variant="curve" />
                    </>
                  }
                />
                <Route path="/contact" element={<Contact />} />
                <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </main>
          <Footer />
        </div>
      </HashRouter>
  );
}

export default App;
