
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import api from "../api";
import "./ProductDetails.css";
import Footer from "../components/Footer";
import toast from "react-hot-toast";


const BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const imageUrl = (path) =>
  path.startsWith("http") ? path : `${BASE_URL}${path}`;

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        // Load only product and images.
        // These are public, so logged-out users can view them.
        const [productResponse, imageResponse] = await Promise.all([
          api.get(`/products/${id}/`),
          api.get("/product-images/"),
        ]);

        // PRODUCT
        setProduct(productResponse.data);

        // IMAGE
        const images =
          imageResponse.data.results ?? imageResponse.data;

        const productImage = images.find(
          (item) => item.product === Number(id)
        );

        setImage(productImage || null);

      } catch (error) {
        console.log(
          "Product loading error:",
          error.response?.data
        );
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  // ADD TO CART
  const handleAddToCart = async () => {
    // Check login first
    const accessToken = sessionStorage.getItem("access");

    if (!accessToken) {
      navigate("/login", {
        state: {
          from: `/products/${id}`,
        },
      });

      return;
    }

    try {
      // Get user's cart
      const cartResponse = await api.get("/carts/");

      const carts =
        cartResponse.data.results ?? cartResponse.data;

      let cart;

      if (Array.isArray(carts) && carts.length > 0) {
        cart = carts[0];
      } else {
        // Create cart if user doesn't have one
        const newCartResponse = await api.post("/carts/");
        cart = newCartResponse.data;
      }

      // Get product variants
      const variantResponse =
        await api.get("/product-variants/");

      const variants =
        variantResponse.data.results ?? variantResponse.data;

      const productVariant = variants.find(
        (item) => item.product === Number(id)
      );

      if (!productVariant) {
        toast.error("This product has no variant available.");
        return;
      }

      // Check if product already exists in cart
      const cartItemsResponse =
        await api.get("/cart-items/");

      const cartItems =
        cartItemsResponse.data.results ??
        cartItemsResponse.data;

      const existingItem = cartItems.find(
        (item) =>
          item.cart === cart.id &&
          item.variant === productVariant.id
      );

      if (existingItem) {
        // Increase quantity
        await api.patch(
          `/cart-items/${existingItem.id}/`,
          {
            quantity: existingItem.quantity + quantity,
          }
        );

        toast.success("Product quantity increased in cart!");
        return;
      }

      // Add new product to cart
      await api.post("/cart-items/", {
        cart: cart.id,
        variant: productVariant.id,
        quantity: quantity,
      });

      toast.success("Product added to cart successfully!");

    } catch (error) {
      console.log(
        "Cart Error:",
        error.response?.data
      );

      toast.error(
        error.response?.data?.detail ||
        "Could not add product to cart."
      );
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="product-details-page">
        <Header />

        <div className="product-loading">
          <h2>Loading product...</h2>
        </div>

        <Footer />
      </div>
    );
  }

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <div className="product-details-page">
        <Header />

        <div className="product-loading">
          <h2>Product not found</h2>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="product-details-page">

      {/* HEADER */}
      <Header />

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/products")}
        className="back-button"
      >
        ← Back to Products
      </button>

      {/* PRODUCT CONTAINER */}
      <div className="product-details-card">

        {/* PRODUCT IMAGE */}
        <div className="product-image-section">

          {image ? (
            <img
              src={imageUrl(image.image)}
              alt={product.name}
              className="product-details-image"
            />
          ) : (
            <div className="no-product-image">
              No Image Available
            </div>
          )}

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="product-info-section">

          <h1 className="product-details-name">
            {product.name}
          </h1>

          <p className="product-details-price">
            ₹{product.price}
          </p>

          {/* DESCRIPTION */}
          <div className="product-description">

            <h3>Description</h3>

            <p>
              {product.description ||
                "No description available."}
            </p>

          </div>

          {/* QUANTITY */}
          <div className="quantity-section">

            <label>Quantity</label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  Math.max(1, Number(e.target.value))
                )
              }
            />

          </div>

          {/* ADD TO CART */}
          <button
            className="add-cart-button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

        </div>

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
