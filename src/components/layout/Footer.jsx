
import { ArrowUpRight, ArrowUp, Mail, MessageCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import "../../styles/Footer.css";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Collaborations", href: "#collaborations" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Working Together", href: "#working-together" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Asmau<span>.</span>
            </a>

            <p>
              Developer, digital creator and founder of Zento.
              Interested in meaningful technology and thoughtful
              digital experiences.
            </p>

            <div className="footer-socials">
              <a
                href="mailto:agboluajeasmau4@gmail.com"
                aria-label="Send an email"
                title="Email"
              >
                <Mail size={18} />
              </a>

              <a
                href="https://wa.me/2347081026981"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact on WhatsApp"
                title="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="https://github.com/agboluajeasmau4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                title="GitHub"
              >
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>Explore</h3>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-contact">
            <h3>Have a project in mind?</h3>

            <p>
              Let's discuss your ideas, challenges and what we
              can create together.
            </p>

            <a href="#contact" className="footer-contact-link">
              Get in touch
              <ArrowUpRight size={17} />
            </a>

            <a
              href="mailto:agboluajeasmau4@gmail.com"
              className="footer-email"
            >
              agboluajeasmau4@gmail.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Asmau Agboluaje. All rights reserved.</p>

          <a href="#home" className="footer-back-to-top">
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
