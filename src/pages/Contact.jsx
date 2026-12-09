import { useState } from "react";
import Header from "../components/Header";
import { FaWhatsapp } from "react-icons/fa";
import "./Contact.css";
import Footer from "../components/Footer";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("http://localhost:8000/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();

      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact-page">
      <Header />

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>We would love to hear from you. Get in touch with us anytime.</p>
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
                E-Shop Headquarters, Malappuram
                <br />
                Kerala, India
              </p>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-container">
          <h2>Send Us a Message</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="5"
              required
            ></textarea>

            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "sent" && (
              <p className="form-status success">
                Thanks! Your message was sent.
              </p>
            )}
            {status === "error" && (
              <p className="form-status error">
                Something went wrong. Please try again.
              </p>
            )}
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