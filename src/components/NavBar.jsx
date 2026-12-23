
import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import logo from "../assets/image.png";
import "./NavBar.css";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar">

      <div className="navbar-logo">
        <div className="logo-icon">
          <img src={logo} alt="BUILT RIGHT Logo" />
        </div>

        <div>
          <h2>BUILT RIGHT</h2>
          <span>CONSTRUCTION</span>
        </div>
      </div>

      <nav className={`nav-links${isMenuOpen ? " mobile-open" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About Us</a>

        <a href="#services" onClick={closeMenu}>
          Services <ChevronDown size={13} />
        </a>

        <a href="#projects" onClick={closeMenu}>Projects</a>

        <a href="#industries" onClick={closeMenu}>
          Industries <ChevronDown size={13} />
        </a>

        <a href="#quote" onClick={closeMenu}>Careers</a>
        <a href="#projects" onClick={closeMenu}>Blog</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <button
          type="button"
          className="mobile-quote-button"
          onClick={() => {
            closeMenu();
            window.location.hash = "quote";
          }}
        >
          Get a Quote
        </button>
      </nav>

      <button
        type="button"
        className="quote-button"
        onClick={() => {
          window.location.hash = "quote";
        }}
      >
        Get a Quote
      </button>

      <button
        type="button"
        className="mobile-menu"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <Menu size={26} />
      </button>

    </header>
  );
}

export default NavBar;
