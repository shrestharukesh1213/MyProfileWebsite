import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Introduction from "./components/Introduction.jsx";
import AboutMe from "./components/AboutMe.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <div className="main-body">
        <Introduction />
        <AboutMe />
        <Skills />
        <Contact />
      </div>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Rukesh Shrestha — built with React & Vite</p>
        <p className="footer-exit">process finished with exit code 0</p>
      </footer>
    </>
  );
}

export default App;
