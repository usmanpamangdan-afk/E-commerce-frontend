
import Header from "../components/Header";
import "./About.css";
import Footer from "../components/Footer";
import aboutImage from "/medias/about-content.webp";
import aboutBg from "/medias/about.webp";

import {
  ShoppingBagIcon,
  TruckIcon,
  LockClosedIcon,
  HeartIcon,
  ArrowPathIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

export default function About() {
  return (
    <div className="about-page">

      <Header />

      {/* HERO SECTION */}
      <section className="about-hero"
        style={{ backgroundImage: `url(${aboutBg})` }}>
        <div className="about-hero-content">
          <h1>About Our Store</h1>

          <p>
            Making online shopping simple, convenient, and enjoyable.
          </p>
        </div>
      </section>


      {/* ABOUT SECTION */}
      <section className="about-content">

        <div className="about-image">
          <img src={aboutImage} alt="Our products" />
        </div>

        <div className="about-text">
          <h2>Who We Are</h2>

          <p>
            Welcome to our e-commerce store, your trusted destination
            for quality products and a smooth online shopping experience.
          </p>

          <p>
            We are building a simple and customer-friendly shopping
            platform where you can discover products, compare options,
            and place your orders with ease.
          </p>

          <p>
            Our goal is to make online shopping comfortable, reliable,
            and accessible for everyone.
          </p>
        </div>

      </section>


      {/* FEATURES */}
      <section className="about-features">

        <h2 className="features-title">
          Why Choose Us?
        </h2>


        {/* CARD 1 */}
        <div className="about-feature-card">

          <div className="feature-icon">
            <ShoppingBagIcon />
          </div>

          <h3>Quality Products</h3>

          <p>
            We aim to provide useful and reliable products for our customers.
          </p>

        </div>


        {/* CARD 2 */}
        <div className="about-feature-card">

          <div className="feature-icon">
            <TruckIcon />
          </div>

          <h3>Fast Delivery</h3>

          <p>
            We focus on making your shopping and delivery experience smooth.
          </p>

        </div>


        {/* CARD 3 */}
        <div className="about-feature-card">

          <div className="feature-icon">
            <LockClosedIcon />
          </div>

          <h3>Secure Shopping</h3>

          <p>
            Your account and shopping experience are designed with security
            in mind.
          </p>

        </div>


        {/* CARD 4 */}
        <div className="about-feature-card">

          <div className="feature-icon">
            <HeartIcon />
          </div>

          <h3>Customer First</h3>

          <p>
            Our goal is to make every shopping experience simple and enjoyable.
          </p>

        </div>


        {/* CARD 5 */}
        <div className="about-feature-card">

          <div className="feature-icon">
            <ArrowPathIcon />
          </div>

          <h3>Easy Returns</h3>

          <p>
            We aim to make the return process simple and convenient for you.
          </p>

        </div>


        {/* CARD 6 */}
        <div className="about-feature-card">

          <div className="feature-icon">
            <StarIcon />
          </div>

          <h3>Trusted Service</h3>

          <p>
            We are committed to providing a reliable and enjoyable shopping
            experience.
          </p>

        </div>

      </section>


      <Footer />

    </div>
  );
}
