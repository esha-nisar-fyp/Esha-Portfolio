
import {
  GraduationCap,
  Calendar,
  MapPin,
  BookOpen,
} from "lucide-react";

function Education() {
  return (
    <section id="education" className="education">
      <div className="education-container">

        <div className="section-heading">
          <span>MY ACADEMIC JOURNEY</span>
          <h2>My <span>Education</span></h2>
          <p>My academic background and qualifications</p>
        </div>

        <div className="education-content">

          <div className="education-timeline">
            <div className="education-icon">
              <GraduationCap size={30} />
            </div>

            <div className="education-line"></div>
          </div>

          <div className="education-card">

            <div className="education-card-header">
              <span className="education-status">
                <span className="education-status-dot"></span>
                CURRENTLY STUDYING
              </span>

              <span className="education-year">
                2023 – 2027
              </span>
            </div>

            <h3>
              Bachelor of Science in Software Engineering
            </h3>

            <h4>
              <BookOpen size={18} />
              Riphah International University
            </h4>

            <p>
              Pursuing a degree in Software Engineering
              with a focus on programming, software design,
              database systems and application development.
            </p>

            <div className="education-footer">

              <span>
                <Calendar size={16} />
                7th Semester
              </span>

              <span>
                <MapPin size={16} />
                Pakistan
              </span>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;
