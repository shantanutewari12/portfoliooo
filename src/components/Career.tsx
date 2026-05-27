import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE 1</h4>
                <h5>Geneza Solutions Pvt. Ltd · Remote</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributing to Autographa, a cross-platform Bible translation app
              supporting Web, Electron, and PWA. Built panel-based synchronized
              workspace and advanced editor using React, TypeScript, Zustand,
              and React Query. Implemented offline-first data handling with
              Drizzle ORM + SQLite, cloud sync, audio recording via Tone.js, and
              multi-language support across EN, ES, FR, HI, and PT.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ASE</h4>
                <h5>GlobalLogic — Hitachi Group Company · Noida</h5>
              </div>
              <h3>2022–24</h3>
            </div>
            <p>
              Oct 2022 – Oct 2024 (2 yrs). Developed proof of concepts
              integrating complex APIs with ReactJS and Next.js. Built frontend
              for an Admin Dashboard focused on usability and task management.
              Worked with React, Redux, Tailwind CSS, Nest.js, MongoDB, and JWT
              Token to optimize performance and responsiveness.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE Intern</h4>
                <h5>Code Inbound · New Delhi</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Jun 2022 – Oct 2022 (5 months). Worked on a network monitoring
              system dashboard built in collaboration with Meridian. Contributed
              to frontend development using React.js, Redux, and Tailwind CSS,
              building real-time data visualizations and responsive UI
              components.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
