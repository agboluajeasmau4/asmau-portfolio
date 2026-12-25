
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Blocks,
  GraduationCap,
  Store,
  Users,
} from "lucide-react";

import "../styles/Collaborations.css";

const collaborations = [
  {
    number: "01",
    name: "Zento Vendor OS",
    category: "BUSINESS MANAGEMENT SOFTWARE",
    status: "Available",
    description:
      "A business management platform designed to help vendors organise essential business activities, manage operations and gain better visibility into their businesses.",
    contribution:
      "Contributing to product development and frontend implementation as part of the Zento development team.",
    icon: Store,
    link: "https://zento-vendor-os.lovable.app/",
    linkLabel: "Explore product",
  },
  {
    number: "02",
    name: "Zento School OS",
    category: "EDUCATIONAL TECHNOLOGY",
    status: "In development",
    description:
      "An educational management solution within the Zento product ecosystem, developed to support more organised school operations.",
    contribution:
      "Part of Zento's wider product development initiative.",
    icon: GraduationCap,
    link: "",
    linkLabel: "",
  },
];

function Collaborations() {
  return (
    <section className="collaborations-section" id="collaborations">
      <div className="collaborations-container">

        <motion.div
          className="collaborations-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            COLLABORATIONS & PRODUCT WORK
          </span>

          <h2>
            Good ideas take
            <span> collaboration.</span>
          </h2>

          <p>
            Some of the most meaningful work happens when people
            bring different ideas, skills and perspectives together.
            Here's a look at selected work within the Zento ecosystem.
          </p>
        </motion.div>

        <motion.div
          className="collaboration-organisation"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="organisation-identity">
            <div className="organisation-logo">
              Z
            </div>

            <div>
              <span>FEATURED ORGANISATION</span>
              <h3>Zento</h3>
              <p>Digital solutions agency & product ecosystem</p>
            </div>
          </div>

          <div className="organisation-description">
            <Users size={18} />
            <p>
              An initiative focused on developing digital solutions
              and practical technology products for businesses
              and organisations.
            </p>
          </div>
        </motion.div>

        <div className="collaboration-projects-heading">
          <div>
            <span>SELECTED PRODUCT WORK</span>
            <h3>Projects within Zento</h3>
          </div>

          <span className="project-count">02 PRODUCTS</span>
        </div>

        <div className="collaboration-projects">
          {collaborations.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="collaboration-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="collaboration-card-top">
                  <div className="collaboration-product-icon">
                    <Icon size={25} />
                  </div>

                  <span
                    className={`product-status ${
                      project.status === "Available"
                        ? "status-available"
                        : "status-development"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <span className="collaboration-category">
                  {project.category}
                </span>

                <h4>{project.name}</h4>

                <p className="collaboration-description">
                  {project.description}
                </p>

                <div className="collaboration-contribution">
                  <span>MY INVOLVEMENT</span>
                  <p>{project.contribution}</p>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="collaboration-link"
                  >
                    {project.linkLabel}
                    <ArrowUpRight size={17} />
                  </a>
                )}

                <span className="collaboration-number">
                  {project.number}
                </span>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="collaborations-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Blocks size={19} />
          <p>
            More collaborations and product initiatives will be
            featured here as they develop.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Collaborations;
