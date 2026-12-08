
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <a href="#home" className="footer-logo">
          Esha<span>.</span>
        </a>

        <p>
          Passionate MERN Stack Developer crafting modern
          and user-friendly web experiences.
        </p>

        <div className="footer-divider"></div>

        <span className="footer-copyright">
          © {new Date().getFullYear()} Esha Nisar. All Rights Reserved.
        </span>

      </div>
    </footer>
  );
}

export default Footer;
