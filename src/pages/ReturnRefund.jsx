import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Policy.css";

export default function ReturnRefund() {
  return (
    <div className="policy-page">

      <Header />

      <main className="policy-container">

        <h1>Return & Refund Policy</h1>

        <p>
          We want our customers to have a smooth shopping experience.
          This policy explains how returns and refunds are handled.
        </p>

        <h2>Returns</h2>

        <p>
          Customers may request a return for eligible products
          according to the applicable return conditions of the order.
        </p>

        <h2>Damaged or Incorrect Products</h2>

        <p>
          If you receive a damaged, defective, or incorrect product,
          please contact our support team as soon as possible with
          your order details.
        </p>

        <h2>Refunds</h2>

        <p>
          Once an eligible return is approved and processed, the
          applicable refund will be initiated using the appropriate
          payment method.
        </p>

        <h2>Non-Returnable Products</h2>

        <p>
          Certain products may not be eligible for return depending
          on their type, condition, or applicable return conditions.
        </p>

        <h2>Contact Us</h2>

        <p>
          For questions about a return or refund, please contact us
          through our Contact page.
        </p>

      </main>

      <Footer />

    </div>
  );
}