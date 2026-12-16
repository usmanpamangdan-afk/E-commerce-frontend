import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../api";
import toast from "react-hot-toast";
import "./Orders.css";

export default function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await api.get("/orders/");

        setOrders(
          response.data.results ?? response.data
        );

      } catch (error) {
        console.log(
          "Orders error:",
          error.response?.data
        );

        if (error.response?.status === 401) {
          sessionStorage.removeItem("access");
          sessionStorage.removeItem("refresh");

          navigate("/login");
          return;
        }

        toast.error("Could not load your orders.");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [navigate]);

  return (
    <div className="orders-page-container">

      <Header />

      <main className="orders-page">

        <div className="orders-heading">
          <p className="orders-eyebrow">
            E-SHOP
          </p>

          <h1>My Orders</h1>

          <p>
            Track and manage your orders
          </p>
        </div>

        {loading ? (
          <div className="orders-message">
            Loading your orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">

            <div className="orders-empty-icon">
              📦
            </div>

            <h2>No orders yet</h2>

            <p>
              You haven't placed any orders yet.
            </p>

            <button
              onClick={() => navigate("/products")}
            >
              Start Shopping
            </button>

          </div>
        ) : (
          <div className="orders-list">

            {orders.map((order) => (
              <div
                className="order-card"
                key={order.id}
              >

                <div className="order-card-top">

                  <div>
                    <span className="order-label">
                      Order ID
                    </span>

                    <h2>
                      #{order.id}
                    </h2>
                  </div>

                  <span
                    className={`order-status ${order.status}`}
                  >
                    {order.status}
                  </span>

                </div>

                <div className="order-details">

                  <div className="order-detail">
                    <span>Order Date</span>

                    <strong>
                      {new Date(
                        order.order_date
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </strong>
                  </div>

                  <div className="order-detail">
                    <span>Total Amount</span>

                    <strong>
                      ₹
                      {Number(
                        order.total_amount
                      ).toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div className="order-detail">
                    <span>Address ID</span>

                    <strong>
                      #{order.address}
                    </strong>
                  </div>

                </div>

                <div className="order-card-bottom">

                  <span>
                    Order #{order.id} placed successfully
                  </span>

                  <button
                    onClick={() =>
                      navigate(
                        `/orders/${order.id}`
                      )
                    }
                  >
                    View Order
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
}