import Header from "../components/Header";
import {FaWhatsapp} from "react-icons/fa";
import "./Contact.css";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="contact-page">

      <Header />

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>

          <p>
            We would love to hear from you. Get in touch with us anytime.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">

        {/* CONTACT INFORMATION */}
        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p className="contact-description">
            Have a question, suggestion, or need help with your order?
            Our team is here to help.
          </p>

          <div className="contact-item">
            <div className="contact-icon">📞</div>

            <div>
              <h3>Phone</h3>
              <p>+91 8921394993</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📧</div>

            <div>
              <h3>Email</h3>
              <p>usmanpamangdan@eshop.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📍</div>

            <div>
              <h3>Address</h3>
              <p>
                E-Shop Headquarters
                Malappuram
                <br />
                Kerala, India
              </p>
            </div>
          </div>



        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-container">

          <h2>Send Us a Message</h2>

          <form className="contact-form">

            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
            />

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
            />

            <label>Subject</label>

            <input
              type="text"
              placeholder="Enter subject"
            />

            <label>Message</label>

            <textarea
              placeholder="Write your message..."
              rows="5"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

        <a
  href="https://wa.me/918921394993"
  target="_blank"
  rel="noopener noreferrer"
  className="whatsapp-float"
  aria-label="Chat with us on WhatsApp"
>
  <FaWhatsapp />
</a>

      </section>

      <Footer />

    </div>
  );
}