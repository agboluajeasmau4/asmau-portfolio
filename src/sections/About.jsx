
import { motion } from "framer-motion";
import {
  Code2,
  Lightbulb,
  Layers3,
  Compass,
  ArrowUpRight,
} from "lucide-react";

import "../styles/About.css";

const principles = [
  {
    icon: Lightbulb,
    title: "Think beyond the code",
    description:
      "Good development starts with understanding the problem, the people and the purpose behind an idea.",
  },
  {
    icon: Code2,
    title: "Build with intention",
    description:
      "I care about creating functional, responsive and thoughtful digital experiences, not just writing code.",
  },
  {
    icon: Layers3,
    title: "Grow through collaboration",
    description:
      "I value teamwork, exchanging ideas, taking responsibility and learning from different perspectives.",
  },
  {
    icon: Compass,
    title: "Stay curious",
    description:
      "Technology keeps evolving, and so do I. I enjoy exploring new ideas, learning new skills and improving my craft.",
  },
];

function About() {
  return (
    <section className="about-section section" id="about">
      <div className="container">

        {/* SECTION INTRO */}
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            A LITTLE ABOUT ME
          </span>

          <h2>
            More than the
            <span> code I write.</span>
          </h2>

          <p>
            The person, perspective and purpose behind the work.
          </p>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="about-grid">

          <motion.div
            className="about-main"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-label">01 — THE PERSON</span>

            <h3>
              Hello, I'm <span>Asmau Agboluaje.</span>
            </h3>

            <p>
              I'm a frontend and website developer with an interest
              in building digital experiences that are both meaningful
              and useful.
            </p>

            <p>
              My work sits at the intersection of technology,
              creativity and problem-solving. I enjoy taking an idea,
              understanding what it needs to achieve and turning it
              into a digital experience people can actually use.
            </p>

            <p>
              Beyond writing code, I'm also the founder of Zento,
              a digital solutions agency focused on helping businesses
              improve their online presence and make better use of
              technology.
            </p>

            <p>
              Working on products and collaborating with developers
              has taught me to look beyond individual tasks:
              to consider the bigger picture, communicate ideas
              and contribute to solutions that make a difference.
            </p>

            <p>
              I'm continually learning, exploring new possibilities
              and becoming more intentional about the things I create.
            </p>

            <a
              href="#contact"
              className="about-contact-link"
            >
              Let's connect
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* PERSONAL HIGHLIGHT */}
          <motion.div
            className="about-aside"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="about-quote">
              <span className="quote-mark">“</span>

              <h3>
                Technology is most interesting when it
                <span> solves something real.</span>
              </h3>

              <span className="quote-caption">
                A perspective I bring to every project.
              </span>
            </div>

            <div className="about-identity">
              <span className="about-label">02 — WHAT I DO</span>

              <div className="identity-item">
                <span>01</span>
                <div>
                  <strong>Frontend Development</strong>
                  <small>Building responsive digital experiences.</small>
                </div>
              </div>

              <div className="identity-item">
                <span>02</span>
                <div>
                  <strong>Website Development</strong>
                  <small>Creating meaningful online experiences.</small>
                </div>
              </div>

              <div className="identity-item">
                <span>03</span>
                <div>
                  <strong>Product Development</strong>
                  <small>Contributing to practical digital solutions.</small>
                </div>
              </div>

              <div className="identity-item">
                <span>04</span>
                <div>
                  <strong>Leadership & Entrepreneurship</strong>
                  <small>Building ideas and working with people.</small>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* PRINCIPLES */}
        <div className="about-principles">

          <div className="principles-heading">
            <span className="about-label">03 — MY APPROACH</span>

            <h3>
              What guides <span>my work.</span>
            </h3>
          </div>

          <div className="principles-grid">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  className="principle-card"
                  key={principle.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="principle-icon">
                    <Icon size={21} />
                  </div>

                  <h4>{principle.title}</h4>

                  <p>{principle.description}</p>
                </motion.article>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
