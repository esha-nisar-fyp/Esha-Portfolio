
function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">

        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h2>About <span>Me</span></h2>
          <p>A little about my passion and interests</p>
        </div>

        <div className="about-content">

          <div className="about-card">
            <div className="about-card-top">
              <span className="about-dot"></span>
              <span className="about-dot"></span>
              <span className="about-dot"></span>
              <span className="about-card-title">esha.js</span>
            </div>

            <div className="about-code">
              <p><span className="code-purple">const</span> developer = {"{"}</p>

              <p className="code-indent">
                name: <span className="code-green">"Esha Nisar"</span>,
              </p>

              <p className="code-indent">
                role: <span className="code-green">"MERN Developer"</span>,
              </p>

              <p className="code-indent">
                focus: <span className="code-green">"Full Stack Development"</span>,
              </p>

              <p className="code-indent">
                interest: <span className="code-green">"Modern Web Apps"</span>,
              </p>

              <p className="code-indent">
                mindset: <span className="code-green">"Always Learning"</span>
              </p>

              <p>{"};"}</p>
            </div>

            <div className="about-card-bottom">
              <span>
                <span className="about-status"></span>
                Always learning & growing
              </span>
            </div>
          </div>

          <div className="about-text">
            <span className="about-label">WHO I AM</span>

            <h3>
              I'm Esha Nisar, a
              <span> MERN Stack Developer</span>
            </h3>

            <p>
              I am a passionate web developer who enjoys
              turning ideas into functional, attractive and
              user-friendly digital experiences.
            </p>

            <p>
              I love working with React.js, Node.js,
              Express.js and MongoDB to build responsive
              full-stack applications. I enjoy solving
              programming challenges, learning new
              technologies and improving my development
              skills through practical projects.
            </p>

            <div className="about-details">
              <div>
                <strong>Specialization</strong>
                <span>MERN Stack Development</span>
              </div>

              <div>
                <strong>Interests</strong>
                <span>Web Application Development</span>
              </div>

              <div>
                <strong>Strength</strong>
                <span>Problem Solving</span>
              </div>

              <div>
                <strong>Goal</strong>
                <span>Growing as a Full Stack Developer</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
