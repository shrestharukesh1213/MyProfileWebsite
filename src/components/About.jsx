import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHeading title="About" />
        <div className="about-copy">
          <p className="lede">
            I graduated with a B.Sc. CSIT from Kathford College and work as a
            Mobile Developer at Hello Service.
          </p>
          <p>
            Day to day I work on Flutter apps using GetX and Riverpod over REST
            APIs, alongside code reviews with backend and QA. Outside of work I
            build web and Android projects with React, ASP.NET Core, and Kotlin
            on Linux.
          </p>
        </div>
      </div>
    </section>
  );
}
