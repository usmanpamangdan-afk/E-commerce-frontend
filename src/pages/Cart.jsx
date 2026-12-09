
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../api";
import "./Cart.css";

const BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const imageUrl = (path) =>
  path?.startsWith("http")
    ? path
    : `${BASE_URL}${path}`;

export default function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const accessToken = sessionStorage.getItem("access");

    if (!accessToken) {
      navigate("/login");
      return;
    }

    try {
      // ==============================
      // GET CART
      // ==============================

      const cartResponse =
        await api.get("/carts/");

      const cartData =
        cartResponse.data.results ??
        cartResponse.data;

      let cart;

      if (Array.isArray(cartData)) {
        cart = cartData[0];
      } else {
        cart = cartData;
      }

      if (!cart) {
        setCartItems([]);
        setLoading(false);
        return;
      }

      // ==============================
      // GET CART ITEMS
      // ==============================

      const cartItemsResponse =
        await api.get("/cart-items/");

      const items =
        cartItemsResponse.data.results ??
        cartItemsResponse.data;

      const userCartItems = Array.isArray(items)
        ? items.filter(
            (item) => item.cart === cart.id
          )
        : [];

      if (userCartItems.length === 0) {
        setCartItems([]);
        setLoading(false);
        return;
      }

      // ==============================
      // GET VARIANTS
      // ==============================

      const variantResponse =
        await api.get("/product-variants/");

      const variants =
        variantResponse.data.results ??
        variantResponse.data;

      // ==============================
      // GET IMAGES
      // ==============================

      const imageResponse =
        await api.get("/product-images/");

      const images =
        imageResponse.data.results ??
        imageResponse.data;

      // ==============================
      // GET PRODUCTS INDIVIDUALLY
      // ==============================

      const productIds = [
        ...new Set(
          userCartItems
            .map((item) => {
              const variant = variants.find(
                (v) => v.id === item.variant
              );

              return variant?.product;
            })
            .filter(Boolean)
        ),
      ];

      const productResponses =
        await Promise.all(
          productIds.map((productId) =>
            api.get(`/products/${productId}/`)
          )
        );

      const products = productResponses.map(
        (response) => response.data
      );

      // ==============================
      // COMBINE EVERYTHING
      // ==============================

      const completeItems =
        userCartItems.map((item) => {
          const variant = variants.find(
            (v) => v.id === item.variant
          );

          const product = variant
            ? products.find(
                (p) => p.id === variant.product
              )
            : null;

          const productImage = product
            ? images.find(
                (img) =>
                  img.product === product.id
              )
            : null;

          return {
            ...item,
            variant,
            product,
            image: productImage,
          };
        });

      setCartItems(completeItems);

    } catch (error) {
      console.log(
        "Cart loading error:",
        error.response?.data
      );

      if (error.response?.status === 401) {
        sessionStorage.removeItem("access");
        sessionStorage.removeItem("refresh");

        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // INCREASE QUANTITY
  // ==============================

  const increaseQuantity = async (item) => {
    try {
      const newQuantity =
        item.quantity + 1;

      await api.patch(
        `/cart-items/${item.id}/`,
        {
          quantity: newQuantity,
        }
      );

      setCartItems((prev) =>
        prev.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: newQuantity,
              }
            : cartItem
        )
      );

    } catch (error) {
      console.log(
        "Quantity update error:",
        error.response?.data
      );

      alert("Could not update quantity.");
    }
  };

  // ==============================
  // DECREASE QUANTITY
  // ==============================

  const decreaseQuantity = async (item) => {
    if (item.quantity <= 1) {
      return;
    }

    try {
      const newQuantity =
        item.quantity - 1;

      await api.patch(
        `/cart-items/${item.id}/`,
        {
          quantity: newQuantity,
        }
      );

      setCartItems((prev) =>
        prev.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: newQuantity,
              }
            : cartItem
        )
      );

    } catch (error) {
      console.log(
        "Quantity update error:",
        error.response?.data
      );

      alert("Could not update quantity.");
    }
  };

  // ==============================
  // REMOVE ITEM
  // ==============================

  const removeItem = async (itemId) => {
    try {
      await api.delete(
        `/cart-items/${itemId}/`
      );

      setCartItems((prev) =>
        prev.filter(
          (item) => item.id !== itemId
        )
      );

    } catch (error) {
      console.log(
        "Remove item error:",
        error.response?.data
      );

      alert("Could not remove item.");
    }
  };

  // ==============================
  // CALCULATE TOTAL
  // ==============================

  const subtotal = cartItems.reduce(
    (total, item) => {
      const price = Number(
        item.product?.price || 0
      );

      return (
        total +
        price * Number(item.quantity)
      );
    },
    0
  );

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="cart-page">

        <Header />

        <main className="cart-loading">
          <div>
            <div className="cart-loader"></div>
            <p>Loading your cart...</p>
          </div>
        </main>

        <Footer />

      </div>
    );
  }

  return (
    <div className="cart-page">

      <Header />

      <main className="cart-container">

        {/* =========================
            CART HEADER
        ========================== */}

        <div className="cart-heading">

          <div>
            <p className="cart-eyebrow">
              YOUR SHOPPING BAG
            </p>

            <h1>
              My Cart
            </h1>

            <p className="cart-subtitle">
              Review your selected products
              before checkout.
            </p>
          </div>

          {cartItems.length > 0 && (
            <div className="cart-count">
              {cartItems.length}{" "}
              {cartItems.length === 1
                ? "Item"
                : "Items"}
            </div>
          )}

        </div>

        {/* =========================
            EMPTY CART
        ========================== */}

        {cartItems.length === 0 ? (

          <div className="empty-cart">

            <div className="empty-cart-icon">
              🛒
            </div>

            <h2>
              Your cart is empty
            </h2>

            <p>
              Looks like you haven't added
              anything to your cart yet.
            </p>

            <button
              className="continue-shopping-button"
              onClick={() =>
                navigate("/products")
              }
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          /* =========================
             CART CONTENT
          ========================== */

          <div className="cart-content">

            {/* =======================
                LEFT SIDE
            ======================== */}

            <section className="cart-items-section">

              <div className="cart-section-header">
                <h2>
                  Shopping Cart
                </h2>

                <span>
                  {cartItems.length} products
                </span>
              </div>

              <div className="cart-items">

                {cartItems.map((item) => {

                  const price = Number(
                    item.product?.price || 0
                  );

                  const itemTotal =
                    price *
                    Number(item.quantity);

                  return (
                    <article
                      className="cart-item"
                      key={item.id}
                    >

                      {/* IMAGE */}

                      <div className="cart-item-image">

                        {item.image ? (

                          <img
                            src={imageUrl(
                              item.image.image
                            )}
                            alt={
                              item.product?.name ||
                              "Product"
                            }
                          />

                        ) : (

                          <span>
                            No Image
                          </span>

                        )}

                      </div>

                      {/* DETAILS */}

                      <div className="cart-item-details">

                        <div className="cart-product-top">

                          <div>

                            <h3>
                              {item.product?.name ||
                                "Product"}
                            </h3>

                            {item.variant && (
                              <div className="variant-details">

                                {item.variant.size && (
                                  <span>
                                    Size:{" "}
                                    {item.variant.size}
                                  </span>
                                )}

                                {item.variant.colour && (
                                  <span>
                                    Colour:{" "}
                                    {item.variant.colour}
                                  </span>
                                )}

                              </div>
                            )}

                          </div>

                          <button
                            className="remove-button"
                            onClick={() =>
                              removeItem(item.id)
                            }
                            title="Remove item"
                          >
                            ×
                          </button>

                        </div>

                        <div className="cart-item-bottom">

                          <div className="cart-price">
                            ₹{formatPrice(price)}
                          </div>

                          {/* QUANTITY */}

                          <div className="quantity-control">

                            <button
                              onClick={() =>
                                decreaseQuantity(
                                  item
                                )
                              }
                              disabled={
                                item.quantity <= 1
                              }
                            >
                              −
                            </button>

                            <span>
                              {item.quantity}
                            </span>

                            <button
                              onClick={() =>
                                increaseQuantity(
                                  item
                                )
                              }
                            >
                              +
                            </button>

                          </div>

                          <div className="item-total">

                            <small>
                              Item Total
                            </small>

                            <strong>
                              ₹
                              {formatPrice(
                                itemTotal
                              )}
                            </strong>

                          </div>

                        </div>

                      </div>

                    </article>
                  );
                })}

              </div>

              <button
                className="back-products-button"
                onClick={() =>
                  navigate("/products")
                }
              >
                ← Continue Shopping
              </button>

            </section>

            {/* =======================
                ORDER SUMMARY
            ======================== */}

            <aside className="cart-summary">

              <h2>
                Order Summary
              </h2>

              <div className="summary-row">
                <span>
                  Subtotal
                </span>

                <strong>
                  ₹{formatPrice(subtotal)}
                </strong>
              </div>

              <div className="summary-row">
                <span>
                  Delivery
                </span>

                <strong className="free">
                  FREE
                </strong>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">
                <span>
                  Total
                </span>

                <strong>
                  ₹{formatPrice(subtotal)}
                </strong>
              </div>

              <button
                className="checkout-button"
                onClick={() =>
                  alert(
                    "Checkout page will be added next."
                  )
                }
              >
                Proceed to Checkout
                <span>→</span>
              </button>

              <div className="secure-checkout">
                🔒 Secure checkout
              </div>

            </aside>

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
}
