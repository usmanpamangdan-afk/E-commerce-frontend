import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Policy.css";

export default function Terms() {
  return (
    <div className="policy-page">

      <Header />

      <main className="policy-container">

        <h1>Terms & Conditions</h1>

        <p>
          By using E-Shop, you agree to follow these Terms &
          Conditions.
        </p>

        <h2>Use of Our Website</h2>

        <p>
          You agree to provide accurate information when creating an
          account or placing an order and to use the website only for
          lawful purposes.
        </p>

        <h2>Products and Prices</h2>

        <p>
          Product information, availability, and prices may change
          from time to time. We make reasonable efforts to keep
          product information accurate.
        </p>

        <h2>Orders</h2>

        <p>
          An order is subject to product availability and successful
          order processing. We reserve the right to cancel an order
          when necessary.
        </p>

        <h2>Account Responsibility</h2>

        <p>
          You are responsible for keeping your account credentials
          secure and for activities performed through your account.
        </p>

      </main>

      <Footer />

    </div>
  );
}