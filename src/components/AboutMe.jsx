import TerminalFrame from "./TerminalFrame.jsx";
import javascript from "../assets/jsmin.png";

function AboutMe() {
  return (
    <div className="about-me" id="AboutMe">
      <p className="section-tag">whoami</p>
      <TerminalFrame path="stharukesh@arch: ~/about">
        <div className="terminal-prompt">
          <span className="prompt-host">stharukesh@arch</span>
          <span className="prompt-dir">~/about</span>
          <span className="prompt-branch">(main)</span>
          <span className="prompt-arrow">❯</span>
          <span className="prompt-cmd">cat</span>
          <span className="prompt-arg">about_me.txt</span>
          <span className="terminal-cursor"></span>
        </div>
        <div className="about-me-desc">
          <div className="about-inner-left">
            <p>
              Aspiring Web and Flutter Developer currently majoring in Computer
              Science and Information Technology. Very enthusiastic about
              Programming, New Technologies, and dabbling around with Linux
              distros in my free time. I have collaborated in a team environment
              on various projects during my studies which has helped in
              developing my teamwork and communication skills.
            </p>
            <p>
              I have a solid foundation in subjects such as Data Structures and
              Algorithms, Web Design, Database, AI from my coursework. I am very
              eager for opportunities in this field to gain real world
              experience and level up my skills.
            </p>
          </div>
          <div className="about-inner-right">
            <img className="image-js" src={javascript} alt="JavaScript" />
          </div>
        </div>
      </TerminalFrame>
    </div>
  );
}

export default AboutMe;
