
import { Mail, ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a href="#home" className="footer-logo">
          R<span>.</span>
        </a>

        <p>
          Designed with intention.
          <br />
          Built with curiosity.
        </p>

        <div className="footer-socials">
          <a
            href="https://linkedin.com/in/rediet-yakob-a5973528b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>

          <a
            href="mailto:redietyakobw@gmail.com"
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
        </div>

        <a href="#home" className="footer-back-top">
          BACK TO TOP <ArrowUp size={14} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} REDIET YAKOB</span>
        <span>MADE WITH CARE & A LITTLE CURIOSITY.</span>
        <span>ADDIS ABABA, ETHIOPIA</span>
      </div>
    </footer>
  );
}

export default Footer;
