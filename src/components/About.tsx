import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me" data-cursor="disable">
        <h3 className="about-title">About Me</h3>
        <p className="about-para">
          I am a <span className="highlight-text">Software Engineer</span> with{" "}
          <span className="highlight-text">4 years of experience</span> building{" "}
          <span className="highlight-text">scalable and user-friendly web applications</span>.{" "}
          <span className="highlight-text">Developer at heart</span> with strong
          problem-solving skills—I enjoy going from{" "}
          <span className="highlight-text">UI design</span> to{" "}
          <span className="highlight-text">hands-on implementation</span>. My
          background spans{" "}
          <span className="highlight-text">GlobalLogic</span> and{" "}
          <span className="highlight-text">Geneza Solutions</span>, shipping{" "}
          <span className="highlight-text">full-stack features</span> end to end.
        </p>
      </div>
    </div>
  );
};

export default About;
