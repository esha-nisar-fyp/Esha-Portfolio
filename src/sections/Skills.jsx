
import {
  Code,
  Database,
  Server,
  Wrench,
} from "lucide-react";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      description: "Creating modern and responsive user interfaces.",
      icon: <Code size={26} />,
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      description: "Building server-side applications and APIs.",
      icon: <Server size={26} />,
      skills: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database Management",
      description: "Managing and working with application data.",
      icon: <Database size={26} />,
      skills: ["MongoDB", "Mongoose"],
    },
    {
      title: "Tools & Technologies",
      description: "Tools I use for development and collaboration.",
      icon: <Wrench size={26} />,
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">

        <div className="section-heading">
          <span>MY EXPERTISE</span>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies and tools I use to build web applications</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.title}>

              <div className="skill-card-icon">
                {category.icon}
              </div>

              <h3>{category.title}</h3>

              <p className="skill-description">
                {category.description}
              </p>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
