import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>
          Let&apos;s <span className="contact-title-accent">Connect</span>
        </h3>
        <div className="contact-divider" />
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Reach Out</h4>
            <p>
              <a
                href="mailto:shantanitiwari12@gmail.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                shantanitiwari12@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech, Moradabad Institute of Technology — 2018–2022</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <div className="contact-social-grid">
              <a
                href="https://github.com/shantanutewari12"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                GitHub <MdArrowOutward />
              </a>
              <a
                href="https://www.linkedin.com/in/shantanutiwari12/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                LinkedIn <MdArrowOutward />
              </a>
              <a
                href="https://www.youtube.com/@shantanutiwari1014"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                YouTube <MdArrowOutward />
              </a>
              <a
                href="https://www.instagram.com/shantanutiwari08/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Instagram <MdArrowOutward />
              </a>
            </div>
          </div>
          <div className="contact-box contact-box-last">
            <h2>
              Designed &amp; Developed <br /> by <span>Shantanu Tiwari</span>
            </h2>
            <h5>
              <MdCopyright /> 2026 &middot; All rights reserved
            </h5>
            <div className="contact-badge">Available for opportunities</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
