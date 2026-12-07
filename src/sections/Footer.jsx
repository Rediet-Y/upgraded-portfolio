
import { Mail, ArrowUp } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a href="#home" className="footer-logo">
          R<span>.</span>
        </a>

      

        <a href="#home" className="footer-back-top">
          BACK TO TOP <ArrowUp size={14} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} REDIET YAKOB</span>
        <span>ADDIS ABABA, ETHIOPIA</span>
      </div>
    </footer>
  );
}

export default Footer;
