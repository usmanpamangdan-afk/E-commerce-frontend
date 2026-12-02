import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Policy.css";

export default function PrivacyPolicy() {
  return (
    <div className="policy-page">

      <Header />

      <main className="policy-container">

        <h1>Privacy Policy</h1>

        <p>
          At E-Shop, we respect your privacy and are committed to
          protecting your personal information.
        </p>

        <h2>Information We Collect</h2>

        <p>
          We may collect information such as your name, email address,
          phone number, delivery address, and order information when
          you use our website.
        </p>

        <h2>How We Use Your Information</h2>

        <p>
          Your information may be used to process orders, provide
          customer support, manage your account, and improve our
          shopping experience.
        </p>

        <h2>Data Security</h2>

        <p>
          We take reasonable measures to protect your personal
          information from unauthorized access or misuse.
        </p>

        <h2>Contact Us</h2>

        <p>
          If you have questions about this Privacy Policy, please
          contact us through our Contact page.
        </p>

      </main>

      <Footer />

    </div>
  );
}