import { Link } from "react-router-dom";
import Header from "../components/Header";
import "./Home.css";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="home-page">

      <Header />
      

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            🛍️ Your One-Stop Online Shop
          </span>

          <h1>
            Shop Smarter.
            <br />
            <span>Live Better.</span>
          </h1>

          <p>
            Discover amazing products, unbeatable prices, and a seamless
            shopping experience — all in one place.
          </p>

          <Link to="/products" className="shop-button">
            Start Shopping →
          </Link>

        </div>

      </section>


      {/* BENEFITS */}
      <section className="benefits-section">

        <div className="benefit">
          <span>🚚</span>
          <div>
            <h3>Free Shipping</h3>
            <p>On selected orders</p>
          </div>
        </div>

        <div className="benefit">
          <span>🔒</span>
          <div>
            <h3>Secure Payments</h3>
            <p>100% safe & secure</p>
          </div>
        </div>

        <div className="benefit">
          <span>🎧</span>
          <div>
            <h3>24/7 Support</h3>
            <p>Always here to help</p>
          </div>
        </div>

        <div className="benefit">
          <span>🔄</span>
          <div>
            <h3>Easy Returns</h3>
            <p>Hassle-free returns</p>
          </div>
        </div>

      </section>


      {/* ABOUT E-SHOP */}
      <section className="about-shop">

        <div className="about-content">

          <span className="section-label">
            ABOUT OUR E-SHOP
          </span>

          <h2>
            Everything You Need,
            <br />
            <span>All in One Place.</span>
          </h2>

          <p>
            Welcome to My Store, your trusted online shopping destination.
            We bring a wide range of quality products together in one
            convenient place, making it easier for you to find exactly
            what you need.
          </p>

          <p>
            From the latest electronics and accessories to everyday
            essentials, we are committed to providing great products,
            competitive prices, secure payments, and a smooth shopping
            experience.
          </p>

          <Link to="/products" className="about-button">
            Explore Products →
          </Link>

        </div>

      </section>

      <Footer />

    </div>
  );
}