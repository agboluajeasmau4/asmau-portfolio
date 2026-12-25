
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Smartphone,
  PanelsTopLeft,
  Workflow,
  Lightbulb,
} from "lucide-react";

import "../styles/Expertise.css";

const skills = [
  {
    category: "Core Technologies",
    items: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Bootstrap", "Tailwind CSS"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git", "GitHub", "VS Code", "Vite"],
  },
  {
    category: "Business & Operations",
    items: [
      "Business Management Exposure",
      "Technology Operations",
      "Product Development",
    ],
  },
];

const services = [
  {
    icon: Monitor,
    title: "Website Development",
    description:
      "Responsive websites that introduce your business, communicate your value and give customers a clear way to connect with you.",
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend Development",
    description:
      "Interactive, accessible and user-focused interfaces that turn designs and ideas into functional web experiences.",
  },
  {
    icon: Workflow,
    title: "Digital Product Development",
    description:
      "Web-based products and business tools designed to organise processes and solve practical problems.",
  },
  {
    icon: Smartphone,
    title: "Responsive Experiences",
    description:
      "Interfaces designed to work smoothly across mobile phones, tablets and desktop screens.",
  },
];

function Expertise() {
  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-container">

        <motion.div
          className="expertise-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">WHAT I WORK WITH</span>
          <h2>
            Turning technical skills into
            <span> useful experiences.</span>
          </h2>
          <p>
            From the first line of code to the final user experience,
            I work across the frontend to create digital solutions
            that are functional, thoughtful and easy to use.
          </p>
        </motion.div>

        <div className="expertise-content">

          <motion.div
            className="skills-panel"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="panel-heading">
              <div className="panel-icon">
                <Code2 size={20} />
              </div>
              <div>
                <span>MY TOOLKIT</span>
                <h3>Technologies & Tools</h3>
              </div>
            </div>

            <div className="skill-groups">
              {skills.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h4>{group.category}</h4>
                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="services-panel">
            <div className="services-heading">
              <span>WHAT I CAN DO</span>
              <h3>Areas of Expertise</h3>
            </div>

            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.article
                    className="service-card"
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="service-icon">
                      <Icon size={21} />
                    </div>

                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>

        </div>

        <motion.div
          className="expertise-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Lightbulb size={19} />
          <p>
            My approach goes beyond knowing the tools. I focus on
            understanding the problem, choosing the right approach
            and creating something useful.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Expertise;
