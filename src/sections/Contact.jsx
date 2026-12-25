
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  Send,
  MapPin,
} from "lucide-react";


import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const whatsappNumber = "2347081026981";
  const emailAddress = "agboluajeasmau4@gmail.com";

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Asmau,

My name is ${formData.name}.
My email is ${formData.email}.
I'm interested in: ${formData.service}.

Project details:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">GET IN TOUCH</span>

          <h2>
            Have an idea?
            <span> Let's talk.</span>
          </h2>

          <p>
            Have a business challenge, a project idea or an opportunity
            to collaborate? I'd be glad to hear about it.
          </p>
        </motion.div>

        <div className="contact-layout">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="contact-small-label">LET'S CONNECT</span>

            <h3>
              Let's make something
              <span> meaningful.</span>
            </h3>

            <p>
              Whether you're looking to establish your online presence,
              improve a digital experience or discuss a collaboration,
              you can reach me through any of these channels.
            </p>

            <div className="contact-links">

              <a
                href={`mailto:${emailAddress}`}
                className="contact-link"
              >
                <div className="contact-link-icon">
                  <Mail size={20} />
                </div>

                <div>
                  <span>EMAIL</span>
                  <strong>{emailAddress}</strong>
                </div>

                <ArrowUpRight size={18} />
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <div className="contact-link-icon">
                  <MessageCircle size={20} />
                </div>

                <div>
                  <span>WHATSAPP</span>
                  <strong>07081026981</strong>
                </div>

                <ArrowUpRight size={18} />
              </a>

              <a
                href="https://github.com/agboluajeasmau4"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <div className="contact-link-icon">
                  <FaGithub size={20} />
                </div>

                <div>
                  <span>GITHUB</span>
                  <strong>agboluajeasmau4</strong>
                </div>

                <ArrowUpRight size={18} />
              </a>

            </div>

            <div className="contact-location">
              <MapPin size={17} />
              <span>Lagos, Nigeria</span>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact-form-heading">
              <span>PROJECT ENQUIRY</span>
              <h3>Tell me what you have in mind.</h3>
              <p>
                Share a few details about your project. I'll receive
                your enquiry through WhatsApp.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="contact-input-group">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="service">What do you need?</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Website Development">
                    Website Development
                  </option>
                  <option value="Frontend Development">
                    Frontend Development
                  </option>
                  <option value="Business Website">
                    Business Website
                  </option>
                  <option value="Product Development Collaboration">
                    Product Development Collaboration
                  </option>
                  <option value="Other">
                    Something else
                  </option>
                </select>
              </div>

              <div className="contact-input-group">
                <label htmlFor="message">Tell me about your project</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="What does your business do? What challenge are you trying to solve?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send enquiry via WhatsApp
                <Send size={17} />
              </button>

              <p className="contact-form-note">
                Your enquiry will open in WhatsApp for you to review
                and send.
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
