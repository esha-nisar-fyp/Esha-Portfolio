
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">

        <div className="section-heading">
          <span>LET'S CONNECT</span>
          <h2>Contact <span>Me</span></h2>
          <p>Have a project or opportunity? Feel free to reach out.</p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <span className="contact-label">GET IN TOUCH</span>
            <h3>Let's Work Together</h3>

            <p>
              I'm always interested in discussing new projects,
              creative ideas and opportunities to grow as a
              developer. Feel free to contact me.
            </p>

            <a
              href="mailto:eshanisar0786@gmail.com"
              className="contact-item"
            >
              <div className="contact-icon">
                <Mail size={22} />
              </div>
              <div className="contact-item-text">
                <strong>Email Me</strong>
                <span>eshanisar0786@gmail.com</span>
              </div>
              <ArrowUpRight className="contact-arrow" size={19} />
            </a>

            <div className="contact-item">
              <div className="contact-icon">
                <MapPin size={22} />
              </div>
              <div className="contact-item-text">
                <strong>Location</strong>
                <span>Pakistan</span>
              </div>
            </div>

            <div className="contact-social-area">
              <h4>Connect with me</h4>

              <div className="contact-socials">
                <a
                  href="https://github.com/esha-nisar-fyp"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.74 2.2 3.17 1.56.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/esha-nisar-b46006372/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 9h3.55v11.45H3.56V9ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="contact-message">
            <div className="contact-message-icon">
              <MessageCircle size={30} />
            </div>

            <span className="contact-label">HAVE AN IDEA?</span>
            <h3>Let's Create Something Great Together</h3>

            <p>
              Whether you have a project idea, a collaboration
              opportunity or just want to connect, I'd love to
              hear from you.
            </p>

            <a href="mailto:eshanisar0786@gmail.com">
              Send Me an Email
              <Send size={17} />
            </a>

            <span className="contact-response">
              <span></span>
              Open to opportunities and collaboration
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
