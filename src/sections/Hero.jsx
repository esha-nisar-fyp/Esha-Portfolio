
import {
  Mail,
  ArrowRight,
} from "lucide-react";

import profileImage from "../assets/profile.webp";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-subtitle">
            WELCOME TO MY PORTFOLIO
          </span>

          <h1>
            Hi, I'm <span>Esha Nisar</span>
          </h1>

          <h2>
            Passionate MERN Stack Developer
          </h2>

          <p>
            I am a Software Engineering student who loves
            building modern, responsive and user-friendly
            web applications. I enjoy turning ideas into
            meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">

            {/* GitHub Icon */}
            <a
              href="https://github.com/esha-nisar-fyp"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.74 2.2 3.17 1.56.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>

            {/* LinkedIn Icon */}
            <a
              href="https://www.linkedin.com/in/esha-nisar-b46006372/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 9h3.55v11.45H3.56V9ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

            {/* Email Icon */}
            <a
              href="mailto:eshanisar0786@gmail.com"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>

          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">

            <img
              src={profileImage}
              alt="Esha Nisar"
              className="hero-profile-image"
            />

            <span className="hero-image-label">
              ESHA NISAR
            </span>

            <span className="hero-image-role">
              MERN STACK DEVELOPER
            </span>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
