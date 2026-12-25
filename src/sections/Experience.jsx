
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  Rocket,
  Users,
  ArrowUpRight,
} from "lucide-react";

import "../styles/Experience.css";

const experiences = [
  
{
  number: "01",
  period: "2024 — 2025",
  type: "PROFESSIONAL EXPERIENCE",
  role: "Junior Developer",
  organisation: "Palladuim Innovation",

  description:
    "Worked and developed my technical foundation as a Junior Developer, gaining practical experience in frontend development while also receiving exposure to business management, technology operations and management processes.",

  highlights: [
    "Frontend development using HTML, CSS and JavaScript",
    "Working with React, Bootstrap and Tailwind CSS",
    "Exposure to business management and technology operations",
    "Understanding how technology and business processes work together",
  ],

  icon: Code2,
},

  {
    number: "02",
    period: "Present",
    type: "ENTREPRENEURSHIP & PRODUCT DEVELOPMENT",
    role: "Founder & Team Lead",
    organisation: "Zento",
    description:
      "Founded Zento, a digital solutions agency focused on helping businesses use technology to improve their operations. I lead product direction and contribute to the development of digital solutions.",
    highlights: [
      "Leading the Zento vision and product direction",
      "Contributing to Zento Vendor OS development",
      "Working with a development team",
    ],
    icon: Rocket,
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">THE JOURNEY SO FAR</span>

          <h2>
            Experience shaped by
            <span> learning and initiative.</span>
          </h2>

          <p>
            Every opportunity has contributed to how I approach
            technology, teamwork and problem-solving.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;

            return (
              <motion.article
                className="experience-card"
                key={experience.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="experience-number">
                  {experience.number}
                </div>

                <div className="experience-main">
                  <div className="experience-topline">
                    <span className="experience-type">
                      {experience.type}
                    </span>

                    <span className="experience-period">
                      {experience.period}
                    </span>
                  </div>

                  <div className="experience-identity">
                    <div className="experience-icon">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3>{experience.role}</h3>
                      <h4>{experience.organisation}</h4>
                    </div>
                  </div>

                  <p className="experience-description">
                    {experience.description}
                  </p>

                  <div className="experience-highlights">
                    {experience.highlights.map((item) => (
                      <div className="experience-highlight" key={item}>
                        <span className="highlight-dot" />
                        {item}
                      </div>
                    ))}
                  </div>

                  {experience.organisation === "Zento" && (
                    <a
                      className="experience-link"
                      href="https://zento-vendor-os.lovable.app/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Explore Zento Vendor OS
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="experience-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="experience-footer-icon">
            <Users size={21} />
          </div>

          <p>
            I value continuous learning, meaningful collaboration
            and taking initiative when an idea deserves to become reality.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;
