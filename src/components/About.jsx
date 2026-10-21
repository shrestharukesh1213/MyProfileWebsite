import SectionHeading from "./SectionHeading.jsx";

const CARDS = [
  {
    title: "Production apps",
    text: "Two Flutter apps in production at Hello Service, plus a third I built from scratch.",
  },
  {
    title: "Code review",
    text: "Pull requests and QA handoffs with the backend team.",
  },
  {
    title: "Next up",
    text: "React on the web, Spring Boot on the server, and Kotlin for native Android.",
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHeading
          title="I fix things people already use."
          intro="Most of my week is Flutter maintenance, with React on the side."
        />
        <div className="about-grid">
          <div className="about-lead">
            <p className="lede">
              I studied Computer Science and Information Technology at Kathford
              College and now work as a Mobile Developer at Hello Service.
            </p>
            <p>
              At work I use Flutter with GetX and Riverpod, and connect the apps
              to REST APIs. On my own time I build stuff I&apos;m interested in and keep the
              results on GitHub.
            </p>
            <p>
              Outside work I use Linux daily. Most of my coursework was
              team-based, which is where I learned to split work and review
              other people&apos;s code.
            </p>
            <ul className="chip-row">
              {["Flutter", "GetX", "React", "Firebase", "Spring Boot", "Kotlin", "Java & REST", "Linux"].map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="about-cards">
            {CARDS.map((item) => (
              <article className="about-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
