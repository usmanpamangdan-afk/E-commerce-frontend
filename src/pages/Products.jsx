
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import api from "../api";
import "./Products.css";
import Footer from "../components/Footer";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";

const BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const imageUrl = (path) =>
  path.startsWith("http") ? path : `${BASE_URL}${path}`;

const MIN_PRICE = 0;
const MAX_PRICE = 100000;

export default function Products() {
  const navigate = useNavigate();

  const { loadCartCount } = useCart();

  const [products, setProducts] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [categories, setCategories] = useState([]);

  // FILTERS
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceInput, setPriceInput] = useState(MAX_PRICE);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [ordering, setOrdering] = useState("");

  // LOAD CATEGORIES
  useEffect(() => {
    api
      .get("/categories/")
      .then((res) => {
        const data = res.data;

        if (Array.isArray(data)) {
          setCategories(data);
        } else if (Array.isArray(data.results)) {
          setCategories(data.results);
        } else {
          setCategories([]);
        }
      })
      .catch((err) => {
        console.log(
          "Category error:",
          err.response?.data
        );

        setCategories([]);
      });
  }, []);

  // PRICE SLIDER DELAY
  useEffect(() => {
    const timer = setTimeout(() => {
      setMaxPrice(priceInput);
    }, 400);

    return () => clearTimeout(timer);
  }, [priceInput]);

  // LOAD PRODUCTS
  useEffect(() => {
    const loadData = async () => {
      try {
        const params = new URLSearchParams();

        if (search) {
          params.set("search", search);
        }

        selectedCategories.forEach((id) => {
          params.append("category", id);
        });

        if (maxPrice < MAX_PRICE) {
          params.set("max_price", maxPrice);
        }

        if (ordering) {
          params.set("ordering", ordering);
        }

        const [productRes, imageRes, ratingRes] =
          await Promise.all([
            api.get("/products/", { params }),
            api.get("/product-images/"),
            api.get("/product-ratings/"),
          ]);

        // PRODUCTS
        const productData = productRes.data;

        if (Array.isArray(productData)) {
          setProducts(productData);
        } else if (Array.isArray(productData.results)) {
          setProducts(productData.results);
        } else {
          setProducts([]);
        }

        // PRODUCT IMAGES
        const imageData = imageRes.data;

        if (Array.isArray(imageData)) {
          setProductImages(imageData);
        } else if (Array.isArray(imageData.results)) {
          setProductImages(imageData.results);
        } else {
          setProductImages([]);
        }

        // RATINGS
        const ratingData = ratingRes.data;

        if (Array.isArray(ratingData)) {
          setRatings(ratingData);
        } else if (Array.isArray(ratingData.results)) {
          setRatings(ratingData.results);
        } else {
          setRatings([]);
        }
      } catch (err) {
        console.log(
          "Products API error:",
          err.response?.data
        );

        setProducts([]);
        setProductImages([]);
        setRatings([]);
      }
    };

    loadData();
  }, [
    search,
    selectedCategories,
    maxPrice,
    ordering,
  ]);

  // CATEGORY FILTER
  const toggleCategory = (id) => {
    setSelectedCategories((prev) =>
      prev.includes(id)
        ? prev.filter((c) => c !== id)
        : [...prev, id]
    );
  };

  // CLEAR FILTERS
  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceInput(MAX_PRICE);
    setMaxPrice(MAX_PRICE);
    setOrdering("");
    setSearch("");
  };

  // SEARCH
  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  // ADD TO CART
  const addToCart = async (product) => {
    const accessToken = sessionStorage.getItem("access");

    // NOT LOGGED IN
    if (!accessToken) {
      navigate("/login", {
        state: {
          from: `/products/${product.id}`,
        },
      });

      return;
    }

    try {
      // GET USER CART
      const cartResponse = await api.get("/carts/");

      const cartData = cartResponse.data;

      const carts = Array.isArray(cartData)
        ? cartData
        : Array.isArray(cartData?.results)
        ? cartData.results
        : cartData;

      let cart;

      if (
        Array.isArray(carts) &&
        carts.length > 0
      ) {
        cart = carts[0];
      } else if (
        carts &&
        !Array.isArray(carts)
      ) {
        cart = carts;
      } else {
        const newCartResponse =
          await api.post("/carts/");

        cart = newCartResponse.data;
      }

      // GET PRODUCT VARIANTS
      const variantResponse =
        await api.get("/product-variants/");

      const variantData = variantResponse.data;

      const variants = Array.isArray(variantData)
        ? variantData
        : Array.isArray(variantData?.results)
        ? variantData.results
        : [];

      const productVariant = variants.find(
        (item) =>
          item.product === Number(product.id)
      );

      if (!productVariant) {
        toast.error(
          "This product has no variant available."
        );

        return;
      }

      // GET EXISTING CART ITEMS
      const cartItemsResponse =
        await api.get("/cart-items/");

      const cartItemsData = cartItemsResponse.data;

      const cartItems = Array.isArray(cartItemsData)
        ? cartItemsData
        : Array.isArray(cartItemsData?.results)
        ? cartItemsData.results
        : [];

      const existingItem = cartItems.find(
        (item) =>
          item.cart === cart.id &&
          item.variant === productVariant.id
      );

      // INCREASE EXISTING QUANTITY
      if (existingItem) {
        await api.patch(
          `/cart-items/${existingItem.id}/`,
          {
            quantity:
              existingItem.quantity + 1,
          }
        );

        // UPDATE HEADER CART COUNT
        await loadCartCount();

        toast.success(
          `${product.name} quantity increased in cart!`
        );

        return;
      }

      // ADD NEW ITEM
      await api.post("/cart-items/", {
        cart: cart.id,
        variant: productVariant.id,
        quantity: 1,
      });

      // UPDATE HEADER CART COUNT
      await loadCartCount();

      toast.success(
        `${product.name} added to cart successfully!`
      );
    } catch (err) {
      console.log(
        "Add to cart error:",
        err.response?.data
      );

      if (err.response?.status === 401) {
        sessionStorage.removeItem("access");
        sessionStorage.removeItem("refresh");

        navigate("/login", {
          state: {
            from: `/products/${product.id}`,
          },
        });

        return;
      }

      toast.error(
        err.response?.data?.detail ||
        "Could not add product to cart."
      );
    }
  };

  return (
    <div className="products-page-container">

      <Header />

      {/* PAGE HEADER */}
      <section className="products-page">
        <div className="products-heading-content">

          <p className="products-eyebrow">
            E-SHOP COLLECTION
          </p>

          <h1>Our Products</h1>

          <h2>
            Discover the best electronics at great
            prices
          </h2>

        </div>
      </section>

      <div className="products-layout">

        {/* FILTER SIDEBAR */}
        <aside className="filters">

          <div className="filter-title">
            <span>☰</span>
            Filters
          </div>

          <div className="filter-section">

            <h3>Category</h3>

            <label className="filter-option">

              <input
                type="checkbox"
                checked={
                  selectedCategories.length === 0
                }
                onChange={() => {
                  setSelectedCategories([]);
                }}
              />

              <span>All Categories</span>

            </label>

            {categories.map((cat) => (

              <label
                key={cat.id}
                className="filter-option"
              >

                <input
                  type="checkbox"
                  checked={selectedCategories.includes(
                    cat.id
                  )}
                  onChange={() =>
                    toggleCategory(cat.id)
                  }
                />

                <span>{cat.name}</span>

              </label>

            ))}

          </div>

          <div className="filter-divider"></div>

          <div className="filter-section">

            <h3>Price Range</h3>

            <input
              className="price-range"
              type="range"
              min={MIN_PRICE}
              max={MAX_PRICE}
              value={priceInput}
              onChange={(e) =>
                setPriceInput(
                  Number(e.target.value)
                )
              }
            />

            <div className="price-labels">

              <span>
                ₹{MIN_PRICE}
              </span>

              <span>
                Up to ₹{priceInput}
              </span>

            </div>

          </div>

          <button
            className="clear-filters"
            onClick={clearFilters}
          >
            Clear Filters
          </button>

        </aside>

        {/* PRODUCTS AREA */}
        <main className="products-main">

          {/* TOOLBAR */}
          <div className="products-toolbar">

            <div className="products-count">

              <strong>
                {products.length}
              </strong>

              <span>
                products found
              </span>

            </div>

            <div className="toolbar-actions">

              <div className="search-wrapper">

                <span>
                  ⌕
                </span>

                <input
                  type="text"
                  className="toolbar-search"
                  placeholder="Search products..."
                  value={search}
                  onChange={handleSearch}
                />

              </div>

              <select
                value={ordering}
                onChange={(e) => {
                  setOrdering(e.target.value);
                }}
              >

                <option value="">
                  Featured
                </option>

                <option value="price">
                  Price: Low to High
                </option>

                <option value="-price">
                  Price: High to Low
                </option>

                <option value="name">
                  Name: A to Z
                </option>

                <option value="-name">
                  Name: Z to A
                </option>

              </select>

            </div>

          </div>

          {/* PRODUCT GRID */}
          <div className="product-grid">

            {products.length === 0 ? (

              <p className="no-products">
                No products found.
              </p>

            ) : (

              products.map((product) => {

                const image =
                  productImages.find(
                    (item) =>
                      item.product === product.id
                  );

                const rating =
                  ratings.find(
                    (r) =>
                      r.product === product.id
                  );

                const average = rating
                  ? Number(
                      rating.average_rating
                    )
                  : 0;

                const reviewCount = rating
                  ? rating.total_reviews
                  : 0;

                return (
                  <article
                    className="product-card"
                    key={product.id}
                    onClick={() =>
                      navigate(
                        `/products/${product.id}`
                      )
                    }
                  >

                    {/* IMAGE */}
                    <div className="product-image-wrapper">

                      {image ? (

                        <img
                          src={imageUrl(image.image)}
                          alt={product.name}
                          className="product-image"
                        />

                      ) : (

                        <div className="product-image no-image">
                          No Image
                        </div>

                      )}

                    </div>

                    {/* RATING */}
                    <div className="product-rating">

                      <span
                        className="stars"
                        style={{
                          "--rating": average,
                        }}
                      ></span>

                      <span className="rating-text">

                        {reviewCount > 0
                          ? `${average.toFixed(
                              1
                            )} (${reviewCount})`
                          : "No reviews"}

                      </span>

                    </div>

                    {/* PRODUCT NAME */}
                    <h3>
                      {product.name}
                    </h3>

                    {/* PRICE */}
                    <p className="price">
                      ₹{product.price}
                    </p>

                    {/* ADD TO CART */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                    >
                      Add to Cart
                    </button>

                  </article>
                );
              })
            )}

          </div>

        </main>

      </div>

      <Footer />

    </div>
  );
}
