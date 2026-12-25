
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import "../../styles/Navbar.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Collaborations", href: "#collaborations" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Working Together", href: "#working-together" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container">

        <a
          href="#home"
          className="nav-logo"
          onClick={closeMenu}
          aria-label="Asmau Agboluaje home"
        >
          A<span>.</span>
        </a>

        <div
            id="portfolio-navigation"
            className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}
            >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="mobile-contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
