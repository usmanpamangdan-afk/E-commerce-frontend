
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../api";
import "./Checkout.css";
import toast from "react-hot-toast";

const BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const imageUrl = (path) =>
  path?.startsWith("http")
    ? path
    : `${BASE_URL}${path}`;

export default function Checkout() {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");

  const [cartItems, setCartItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [savingAddress, setSavingAddress] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /*
   * ============================
   * ADDRESS FORM
   * ============================
   */

  const [addressForm, setAddressForm] = useState({
    full_name: "",
    phone: "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  /*
   * ============================
   * LOAD CHECKOUT
   * ============================
   */

  useEffect(() => {
    loadCheckout();
  }, []);

  const loadCheckout = async () => {
    const accessToken = sessionStorage.getItem("access");

    if (!accessToken) {
      navigate("/login");
      return;
    }

    try {
      /*
       * ============================
       * GET ADDRESSES
       * ============================
       */

      const addressResponse =
        await api.get("/addresses/");

      const addressData =
        addressResponse.data.results ??
        addressResponse.data;

      const addressList = Array.isArray(addressData)
        ? addressData
        : [];

      setAddresses(addressList);

      /*
       * Select first address
       */

      if (addressList.length > 0) {
        setSelectedAddress(
          String(addressList[0].id)
        );
      }

      /*
       * ============================
       * GET CART
       * ============================
       */

      const cartResponse =
        await api.get("/carts/");

      const cartData =
        cartResponse.data.results ??
        cartResponse.data;

      const cart = Array.isArray(cartData)
        ? cartData[0]
        : cartData;

      if (!cart) {
        setCartItems([]);
        setLoading(false);
        return;
      }

      /*
       * ============================
       * GET CART ITEMS
       * ============================
       */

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

      /*
       * ============================
       * GET VARIANTS
       * ============================
       */

      const variantResponse =
        await api.get("/product-variants/");

      const variants =
        variantResponse.data.results ??
        variantResponse.data;

      /*
       * ============================
       * GET IMAGES
       * ============================
       */

      const imageResponse =
        await api.get("/product-images/");

      const images =
        imageResponse.data.results ??
        imageResponse.data;

      /*
       * ============================
       * GET PRODUCTS
       * ============================
       */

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

      const products =
        productResponses.map(
          (response) => response.data
        );

      /*
       * ============================
       * COMBINE CART DATA
       * ============================
       */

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
        "Checkout loading error:",
        error.response?.data
      );

      if (error.response?.status === 401) {
        sessionStorage.removeItem("access");
        sessionStorage.removeItem("refresh");

        navigate("/login");
        return;
      }

      toast.error(
        "Could not load checkout information."
      );
    } finally {
      setLoading(false);
    }
  };

  /*
   * ============================
   * FORM CHANGE
   * ============================
   */

  const handleAddressChange = (event) => {
    const { name, value } = event.target;

    setAddressForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /*
   * ============================
   * SAVE NEW ADDRESS
   * ============================
   */

  const saveAddress = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    /*
     * Basic validation
     */

    if (
      !addressForm.full_name ||
      !addressForm.phone ||
      !addressForm.address_line ||
      !addressForm.city ||
      !addressForm.state ||
      !addressForm.pincode ||
      !addressForm.country
    ) {
      setError(
        "Please fill in all address fields."
      );
      return;
    }

    try {
      setSavingAddress(true);

      const response = await api.post(
        "/addresses/",
        addressForm
      );

      const newAddress = response.data;

      /*
       * Add new address to the list
       */

      setAddresses((previous) => [
        ...previous,
        newAddress,
      ]);

      /*
       * Automatically select new address
       */

      setSelectedAddress(
        String(newAddress.id)
      );

      setSuccess(
        "Address saved successfully."
      );

      /*
       * Clear form
       */

      setAddressForm({
        full_name: "",
        phone: "",
        address_line: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
      });

    } catch (error) {
      console.log(
        "Save address error:",
        error.response?.data
      );

      setError(
        error.response?.data?.detail ||
        "Could not save address."
      );
    } finally {
      setSavingAddress(false);
    }
  };

  /*
   * ============================
   * TOTALS
   * ============================
   */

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

  const FREE_SHIPPING_LIMIT = 500;
  const SHIPPING_CHARGE = 50;

  const shipping =
    subtotal >= FREE_SHIPPING_LIMIT
      ? 0
      : SHIPPING_CHARGE;

  const total = subtotal + shipping;

  const remainingForFreeShipping =
    Math.max(
      FREE_SHIPPING_LIMIT - subtotal,
      0
    );

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  /*
   * ============================
   * PLACE ORDER
   * ============================
   */

  const placeOrder = async () => {
    setError("");
    setSuccess("");

    if (!selectedAddress) {
      setError(
        "Please select an address to proceed."
      );
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setPlacingOrder(true);

      const response = await api.post(
        "/orders/",
        {
          address_id: Number(selectedAddress),
        }
      );

      console.log(
        "Order created:",
        response.data
      );

      /*
       * For now show successful order
       */

      toast.success(
        `Order placed successfully!\n\nOrder ID: ${response.data.id}\nTotal: ₹${response.data.total_amount}`
      );

      navigate("/");

    } catch (error) {
      console.log(
        "Order creation error:",
        error.response?.data
      );

      setError(
        error.response?.data?.detail ||
        "Could not place your order."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  /*
   * ============================
   * LOADING
   * ============================
   */

  if (loading) {
    return (
      <div className="checkout-page">

        <Header />

        <main className="checkout-loading">
          <div className="checkout-loader"></div>

          <p>
            Loading checkout...
          </p>
        </main>

        <Footer />

      </div>
    );
  }

  /*
   * ============================
   * PAGE
   * ============================
   */

  return (
    <div className="checkout-page">

      <Header />

      <main className="checkout-container">

        {/* BACK */}

        <button
          className="checkout-back"
          onClick={() => navigate("/cart")}
        >
          ← Back
        </button>

        {/* TITLE */}

        <div className="checkout-title">

          <div className="checkout-lock">
            🔒
          </div>

          <div>
            <h1>
              Checkout
            </h1>

            <p>
              Complete your order securely
            </p>
          </div>

        </div>

        {/* ERROR */}

        {error && (
          <div className="checkout-error">
            {error}
          </div>
        )}

        {/* SUCCESS */}

        {success && (
          <div className="checkout-success">
            {success}
          </div>
        )}

        <div className="checkout-layout">

          {/* =================================
              LEFT SIDE
          ================================== */}

          <section className="delivery-card">

            <div className="section-title">

              <span className="section-icon">
                📍
              </span>

              <h2>
                Delivery Address
              </h2>

            </div>

            {/* HOME ONLY */}

            <div className="address-type-single">
              🏠 Home
            </div>

            {/* =================================
                MANUAL ADDRESS FORM
            ================================== */}

            <form
              className="address-form"
              onSubmit={saveAddress}
            >

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Full Name
                    <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="full_name"
                    value={addressForm.full_name}
                    onChange={handleAddressChange}
                    placeholder="John Doe"
                  />

                </div>

                <div className="form-group">

                  <label>
                    Phone Number
                    <span>*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={addressForm.phone}
                    onChange={handleAddressChange}
                    placeholder="98765 43210"
                  />

                </div>

              </div>

              <div className="form-group">

                <label>
                  Address
                  <span>*</span>
                </label>

                <textarea
                  name="address_line"
                  value={
                    addressForm.address_line
                  }
                  onChange={handleAddressChange}
                  placeholder="House No, Street Name"
                  rows="3"
                />

              </div>

              <div className="form-row three">

                <div className="form-group">

                  <label>
                    City
                    <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={addressForm.city}
                    onChange={handleAddressChange}
                    placeholder="Kozhikode"
                  />

                </div>

                <div className="form-group">

                  <label>
                    State
                    <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={addressForm.state}
                    onChange={handleAddressChange}
                    placeholder="Kerala"
                  />

                </div>

                <div className="form-group">

                  <label>
                    Pincode
                    <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={addressForm.pincode}
                    onChange={handleAddressChange}
                    placeholder="673001"
                  />

                </div>

              </div>

              <div className="form-group">

                <label>
                  Country
                  <span>*</span>
                </label>

                <input
                  type="text"
                  name="country"
                  value={addressForm.country}
                  onChange={handleAddressChange}
                  placeholder="India"
                />

              </div>

              <button
                type="submit"
                className="save-address-button"
                disabled={savingAddress}
              >
                {savingAddress
                  ? "Saving Address..."
                  : "+ Save Address"}
              </button>

            </form>

            {/* =================================
                SAVED ADDRESSES
            ================================== */}

            {addresses.length > 0 && (

              <div className="saved-addresses-section">

                <div className="saved-address-title">
                  Saved Addresses
                </div>

                {addresses.map((address) => (

                  <label
                    key={address.id}
                    className={
                      String(address.id) ===
                      String(selectedAddress)
                        ? "saved-address selected"
                        : "saved-address"
                    }
                  >

                    <input
                      type="radio"
                      name="address"
                      value={address.id}
                      checked={
                        String(address.id) ===
                        String(selectedAddress)
                      }
                      onChange={() =>
                        setSelectedAddress(
                          String(address.id)
                        )
                      }
                    />

                    <div>

                      <strong>
                        {address.full_name}
                      </strong>

                      <p>
                        {address.address_line}
                      </p>

                      <p>
                        {address.city},{" "}
                        {address.state} -{" "}
                        {address.pincode}
                      </p>

                      <p>
                        {address.country}
                      </p>

                      <span>
                        📞 {address.phone}
                      </span>

                    </div>

                  </label>

                ))}

              </div>

            )}

          </section>

          {/* =================================
              RIGHT SIDE
          ================================== */}

          <aside className="checkout-summary">

            <h2>
              Order Summary
            </h2>

            {/* PRODUCTS */}

            <div className="summary-products">

              {cartItems.map((item) => {

                const price =
                  Number(
                    item.product?.price || 0
                  );

                const itemTotal =
                  price *
                  Number(item.quantity);

                return (
                  <div
                    className="summary-product"
                    key={item.id}
                  >

                    <div className="summary-product-image">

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
                          IMG
                        </span>
                      )}

                    </div>

                    <div className="summary-product-info">

                      <strong>
                        {item.product?.name}
                      </strong>

                      <span>
                        Qty: {item.quantity}
                      </span>

                      <b>
                        ₹{formatPrice(itemTotal)}
                      </b>

                    </div>

                  </div>
                );
              })}

            </div>

            <div className="summary-divider"></div>

            {/* SUBTOTAL */}

            <div className="summary-row">

              <span>
                Subtotal
              </span>

              <strong>
                ₹{formatPrice(subtotal)}
              </strong>

            </div>

            {/* SHIPPING */}

            <div className="summary-row">

              <span>
                Shipping
              </span>

              <strong>
                {shipping === 0
                  ? "FREE"
                  : `₹${formatPrice(
                      shipping
                    )}`}
              </strong>

            </div>

            {/* FREE SHIPPING MESSAGE */}

            {remainingForFreeShipping > 0 && (

              <div className="free-shipping-message">

                Add ₹
                {formatPrice(
                  remainingForFreeShipping
                )}{" "}
                more for free shipping!

              </div>

            )}

            {shipping === 0 && (

              <div className="free-shipping-message success">

                🎉 You qualify for free shipping!

              </div>

            )}

            <div className="summary-divider"></div>

            {/* TOTAL */}

            <div className="checkout-total">

              <span>
                Total
              </span>

              <strong>
                ₹{formatPrice(total)}
              </strong>

            </div>

            {/* PLACE ORDER */}

            <button
              className="place-order-button"
              onClick={placeOrder}
              disabled={
                placingOrder ||
                !selectedAddress ||
                cartItems.length === 0
              }
            >

              {placingOrder
                ? "Placing Order..."
                : "🔒 Place Order"}

            </button>

            {!selectedAddress && (

              <p className="address-warning">
                Please select an address to proceed
              </p>

            )}

            <div className="secure-checkout">
              🚚 Free shipping on orders over ₹500
            </div>

          </aside>

        </div>

      </main>

      <Footer />

    </div>
  );
}
