import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="store-footer">

      <div className="footer-overlay">

        <div className="footer-container">

          {/* Brand */}
          <div className="footer-section footer-brand">
            <h2> USMANS HUB</h2>

            <p>
              Your one-stop destination for the latest products
              and unbeatable deals.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Address */}
          <div className="footer-section">
            <h3>Our Address</h3>

            <p>
              USMANS HUB  Headquarters
            </p>

            <p>
              Kerala, India
            </p>

            <p>
              support@usmanshub.com
            </p>

            <p>
              +91 8921394993
            </p>
          </div>

          {/* Follow Us */}
          <div className="footer-section footer-social">
            <h3>Follow Us</h3>

            <div className="social-icons">

              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a
                href="https://wa.me/918921394993"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>

              <a href="#" aria-label="YouTube">
                <FaYoutube />
              </a>

            </div>
          </div>

        </div>

        {/* Policies */}
        <div className="footer-bottom">

          <div className="footer-policies">

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <span>|</span>

            <Link to="/terms">
              Terms & Conditions
            </Link>

            <span>|</span>

            <Link to="/returns">
              Return & Refund Policy
            </Link>

          </div>

          <p>
            © 2026 Usmans Hub. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}