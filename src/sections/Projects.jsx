
import {
  ExternalLink,
  Store,
  CheckSquare,
  Link as LinkIcon,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Mandi Management System",
      category: "FULL STACK WEB APPLICATION",
      description:
        "A full-stack management system designed to manage mandi operations, customers, products, purchases and business records through an organized dashboard.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      icon: <Store size={28} />,
    },
    {
      number: "02",
      title: "Todo Application",
      category: "TASK MANAGEMENT APPLICATION",
      description:
        "A task management application that helps users organize their daily activities by creating, viewing, updating and deleting tasks.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      icon: <CheckSquare size={28} />,
    },
    {
      number: "03",
      title: "URL Shortener",
      category: "WEB DEVELOPMENT PROJECT",
      description:
        "A web application that transforms long URLs into short, shareable links, making link sharing simpler and more convenient.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      icon: <LinkIcon size={28} />,
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">

        <div className="section-heading">
          <span>MY RECENT WORK</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            Practical projects that showcase my development skills
            and learning journey
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className="project-card-top">
                <div className="project-icon">
                  {project.icon}
                </div>

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                href="https://github.com/esha-nisar-fyp"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub
                <ExternalLink size={16} />
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
