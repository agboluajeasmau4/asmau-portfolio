
import { motion } from "framer-motion";
import {
  Quote,
  MessageSquareQuote,
  ArrowUpRight,
} from "lucide-react";

import "../styles/Testimonials.css";

const testimonials = [
  {
    id: "01",
    client: "Blaze Byte",
    industry: "FOOD & BEVERAGE",
    project: "Website & Digital Presence",
    initials: "BB",
    quote:
      "The website gave Blaze Byte a more organised way to present our menu and showcase our food offerings. The experience makes it easier for customers to explore what we have available.",
    attribution: "Sample business testimonial",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">

        <motion.div
          className="testimonials-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            CLIENT FEEDBACK
          </span>

          <h2>
            Words that make
            <span> the work meaningful.</span>
          </h2>

          <p>
            Good work is about more than the final result.
            It's also about the experience, communication
            and value delivered along the way.
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.article
              className="testimonial-card"
              key={testimonial.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="testimonial-top">
                <div className="testimonial-quote-icon">
                  <Quote size={23} />
                </div>

                <span className="testimonial-number">
                  {testimonial.id}
                </span>
              </div>

              <span className="testimonial-industry">
                {testimonial.industry}
              </span>

              <blockquote className="testimonial-quote">
                "{testimonial.quote}"
              </blockquote>

              <div className="testimonial-project">
                <MessageSquareQuote size={16} />
                <span>{testimonial.project}</span>
              </div>

              <div className="testimonial-divider" />

              <div className="testimonial-client">
                <div className="testimonial-avatar">
                  {testimonial.initials}
                </div>

                <div className="testimonial-client-info">
                  <h3>{testimonial.client}</h3>
                  <p>{testimonial.attribution}</p>
                </div>
              </div>

              <span className="testimonial-sample-label">
                DEMONSTRATION CONTENT
              </span>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="testimonials-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>
            Every project has a story. Real client experiences
            will be featured here with permission.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Testimonials;
