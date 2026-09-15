import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function AboutMe() {
  return (
    <section className="section" id="AboutMe">
      <div className="wrap">
        <SectionHeading
          title="About"
          intro="I like building interfaces that are easy to understand and maintain."
        />
        <div className="split">
          <Reveal className="prose">
            <p>
              I am a Computer Science and Information Technology graduate building
              cross-platform apps with Flutter. I enjoy programming, learning new
              technologies, and experimenting with Linux in my free time.
            </p>
            <p>
              During my studies I worked in teams on coursework and side
              projects, which helped me build teamwork and communication skills.
              My foundation includes data structures and algorithms, web design,
              databases, and AI. Now I am gaining professional experience
              building real products and levelling up every day.
            </p>
          </Reveal>
          <ul className="checklist">
            {[
              { title: "What I do", text: "Responsive web apps and cross-platform mobile apps." },
              { title: "How I work", text: "Small steps, readable code, version control, team feedback." },
              { title: "What next", text: "Growing as a Flutter developer and shipping production apps." },
            ].map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 90}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
