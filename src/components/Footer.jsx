
import {
  MapPin,
  Phone,
  Mail,
  ThumbsUp,
  Camera,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-about">
          <h2>BUILT RIGHT</h2>
          <span>CONSTRUCTION</span>

          <p>
            Building excellence through quality,
            innovation and integrity. Your trusted
            partner for every construction project.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><ThumbsUp /></a>
            <a href="#" aria-label="Instagram"><Camera /></a>
            <a href="#" aria-label="LinkedIn"><BriefcaseBusiness /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#services">Commercial Construction</a>
          <a href="#services">Residential Construction</a>
          <a href="#services">Industrial Construction</a>
          <a href="#services">Renovation</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><MapPin size={16} /> Chennai, India</p>
          <p><Phone size={16} /> (800) 123-4567</p>
          <p><Mail size={16} /> info@buildright.com</p>

          <h3 className="newsletter-title">Get Updates</h3>

          <form
            className="newsletter"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              required
            />

            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Built Right Construction. All Rights Reserved.</p>
        <p>Privacy Policy | Terms & Conditions</p>
      </div>
    </footer>
  );
}

export default Footer;
