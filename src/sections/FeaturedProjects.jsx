
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import "../styles/Projects.css";


const projects = [
  {
    number: "01",
    name: "AMIYLA Abaya",
    category: "FASHION & WEBSITE DEVELOPMENT",
    type: "Personal project",
    description:
      "An expressive modest-fashion website built around individuality, playful prints and thoughtful design.",
    problem:
      "The project needed a distinctive online presence that could communicate its fashion identity and make its collections easy to discover.",
    solution:
      "Designed and developed a responsive website featuring an editorial homepage, brand storytelling, collection discovery and dedicated information pages.",
    contribution: "Website design and frontend development",
    technologies: ["HTML", "CSS", "JavaScript"],
    website: "https://agboluajeasmau4.github.io/amiyla-abaya/index.html",
    github: "https://github.com/agboluajeasmau4/amiyla-abaya",
    image: "/projects/amiyla-homepage.png",
  },
  {
    number: "02",
    name: "Zento Vendor OS",
    category: "SAAS & BUSINESS TECHNOLOGY",
    type: "Team project · Zento",
    description:
      "A business management platform helping food, Instagram and WhatsApp vendors organise their operations from one dashboard.",
    problem:
      "Vendors need a more organised way to manage products, orders, customers, inventory, sales and expenses.",
    solution:
      "Contributed to the development of a centralised platform bringing essential business management capabilities together.",
    contribution:
      "Frontend development and product development as part of the Zento development team",
    technologies: [
      "React",
      "TypeScript",
      "Backend Services",
      "Cloud Storage",
    ],
    website: "https://zento-vendor-os.lovable.app/",
    github: "",
    image: "/projects/zento-dashboard.png",
  },
];


function ProjectVisual({ type }) {
  if (type === "amiyla") {
    return (
      <div className="project-preview amiyla-preview">
        <div className="preview-browser">
          <div className="preview-dots"><i /><i /><i /></div>
          <span>AMIYLA ABAYA</span>
          <span>COLLECTION</span>
        </div>

        <div className="amiyla-content">
          <span>TIMELESS MODEST FASHION</span>
          <strong>Elegance in<br />Every Detail.</strong>
          <div className="amiyla-visual-shape">
            <span>AM</span>
          </div>
          <small>DISCOVER THE COLLECTION ↗</small>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview zento-preview">
      <div className="zento-window">
        <div className="zento-sidebar">
          <strong>Zento<span>.</span></strong>
          <small>Dashboard</small>
          <small>Products</small>
          <small>Orders</small>
          <small>Customers</small>
        </div>

        <div className="zento-dashboard">
          <span>BUSINESS OVERVIEW</span>
          <strong>Manage your business.</strong>

          <div className="zento-stats">
            <div><small>Products</small><b>Manage</b></div>
            <div><small>Orders</small><b>Track</b></div>
            <div><small>Sales</small><b>Monitor</b></div>
          </div>

          <div className="zento-chart">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedProjects() {
  return (
    <section className="projects-section section" id="projects">
      <div className="container">

        <div className="projects-heading">
          <div>
            <span className="section-eyebrow">
              SELECTED WORK · 01—02
            </span>

            <h2>
              Ideas brought <span>to life.</span>
            </h2>

            <p>
              A selection of websites and digital products I've
              designed, developed and worked on.
            </p>
          </div>

          <a href="#contact" className="projects-more">
            Have a project in mind?
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-card-top">
                <span>{project.number} / 02</span>
                <span>{project.category}</span>
              </div>

            <div className="project-screenshot">
            <img
                src={project.image}
                alt={`${project.name} website screenshot`}
                loading="lazy"
            />
            </div>

              <div className="project-information">
                <div className="project-title-row">
                  <div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-arrow">
                    <ArrowUpRight size={22} />
                  </span>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-case-study">
                  <div>
                    <span>THE NEED</span>
                    <p>{project.problem}</p>
                  </div>

                  <div>
                    <span>THE SOLUTION</span>
                    <p>{project.solution}</p>
                  </div>
                </div>

                <div className="project-contribution">
                  <span>MY CONTRIBUTION</span>
                  <p>{project.contribution}</p>
                </div>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit project <ExternalLink size={15} />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code <FaGithub size={15} />
                    </a>
                  )}
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProjects;
