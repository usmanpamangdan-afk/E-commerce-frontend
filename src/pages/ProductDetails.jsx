import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import api from "../api";
import "./ProductDetails.css";
import Footer from "../components/Footer";

const BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const imageUrl = (path) =>
  path.startsWith("http") ? path : `${BASE_URL}${path}`;

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [image, setImage] = useState(null);
  const [variant, setVariant] = useState(null);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const [
          productResponse,
          imageResponse,
          variantResponse,
          cartResponse,
        ] = await Promise.all([
          api.get(`/products/${id}/`),
          api.get("/product-images/"),
          api.get("/product-variants/"),
          api.get("/carts/"),
        ]);

        // PRODUCT
        setProduct(productResponse.data);

        // IMAGE
        const images =
          imageResponse.data.results ?? imageResponse.data;

        const productImage = images.find(
          (item) => item.product === Number(id)
        );

        setImage(productImage);

        // VARIANT
        const variants =
          variantResponse.data.results ?? variantResponse.data;

        const productVariant = variants.find(
          (item) => item.product === Number(id)
        );

        setVariant(productVariant);

        // CART
        const carts =
          cartResponse.data.results ?? cartResponse.data;

        console.log("CARTS FROM FRONTEND:", carts);

        if (Array.isArray(carts) && carts.length > 0) {
          setCart(carts[0]);
        } else {
          console.log("No cart found:", cartResponse.data);
        }
      } catch (error) {
        console.log(
          "Error:",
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
    if (!cart) {
      alert("Cart not found.");
      return;
    }

    if (!variant) {
      alert("This product has no variant available.");
      return;
    }

    try {
      await api.post("/cart-items/", {
        cart: cart.id,
        variant: variant.id,
        quantity: quantity,
      });

      alert("Product added to cart!");
    } catch (error) {
      console.log(
        "Cart Error:",
        error.response?.data
      );

      alert(
        JSON.stringify(
          error.response?.data
        )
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
                  Number(e.target.value)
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

      <Footer />

    </div>
  );
}