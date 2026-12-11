
import { useState } from "react";
import {
  ExternalLink,
  Store,
  CheckSquare,
  Link as LinkIcon,
  X,
  Images,
} from "lucide-react";

import dashboard from "../assets/mandi-screenshots/dashboard.png";
import payments from "../assets/mandi-screenshots/payments.png";
import print from "../assets/mandi-screenshots/print.png";
import purchases from "../assets/mandi-screenshots/purchases.png";
import reports from "../assets/mandi-screenshots/reports.png";
import settings from "../assets/mandi-screenshots/settings.png";
import signup from "../assets/mandi-screenshots/signup-page.jpeg";

function Projects() {
  const [selectedImage, setSelectedImage] = useState(null);

  const mandiScreenshots = [
    { title: "Dashboard", image: dashboard },
    { title: "Payments", image: payments },
    { title: "Print View", image: print },
    { title: "Purchases", image: purchases },
    { title: "Reports", image: reports },
    { title: "Settings", image: settings },
    { title: "Signup Page", image: signup },
  ];

  const projects = [
    {
      number: "01",
      title: "Mandi Management System",
      category: "FULL STACK WEB APPLICATION",
      description:
        "A full-stack management system designed to manage mandi operations, customers, products, purchases and business records through an organized dashboard.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      icon: <Store size={28} />,
      screenshots: mandiScreenshots,
    },
    {
      number: "02",
      title: "Todo Application",
      category: "TASK MANAGEMENT APPLICATION",
      description:
        "A task management application that helps users organize their daily activities by creating, viewing, updating and deleting tasks.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      icon: <CheckSquare size={28} />,
      link: "https://github.com/esha-nisar-fyp",
    },
    {
      number: "03",
      title: "URL Shortener",
      category: "WEB DEVELOPMENT PROJECT",
      description:
        "A web application that transforms long URLs into short, shareable links, making link sharing simpler and more convenient.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      icon: <LinkIcon size={28} />,
      link: "https://github.com/esha-nisar-fyp",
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

              {project.screenshots && (
                <div className="project-gallery">
                  <div className="gallery-heading">
                    <Images size={18} />
                    <span>Project Screenshots</span>
                    <small>7 Images</small>
                  </div>

                  <div className="gallery-grid">
                    {project.screenshots.map((item) => (
                      <button
                        className="gallery-image"
                        key={item.title}
                        onClick={() => setSelectedImage(item)}
                        aria-label={`View ${item.title} screenshot`}
                      >
                        <img src={item.image} alt={item.title} />
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub
                  <ExternalLink size={16} />
                </a>
              )}

              {project.screenshots && (
                <span className="private-project-label">
                  Private Repository · Screenshots Available
                </span>
              )}

            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={26} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />
            <h3>{selectedImage.title}</h3>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
