import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import api from "../api";
import "./Products.css";


const BASE_URL =
  import.meta.env.VITE_API_URL || "https://0fxbpgxl-8000.inc1.devtunnels.ms";

const imageUrl = (path) =>
  path.startsWith("http") ? path : `${BASE_URL}${path}`;

export default function Products() {
  const navigate = useNavigate();

  const { darkMode, toggleTheme } = useTheme();

  const [products, setProducts] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [ordering, setOrdering] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
  const loadData = async () => {
    try {
      const params = {
        page: currentPage,
        search: search,
        min_price: minPrice,
        max_price: maxPrice,
        ordering: ordering,
      };

      const [productRes, imageRes] = await Promise.all([
        api.get("/products/", { params }),
        api.get("/product-images/"),
      ]);

      console.log("PRODUCTS:", productRes.data);
      console.log("IMAGES:", imageRes.data);

      setProducts(productRes.data.results ?? productRes.data);

      setTotalPages(productRes.data.total_pages ?? 1);

      setProductImages(imageRes.data.results ?? imageRes.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/login");
      } else {
        setMessage("Could not load products.");
      }
    }
  };

  loadData();
}, [navigate, currentPage, search, minPrice, maxPrice, ordering]);


  const addToCart = async (product) => {
    try {
      await api.post("/cart-items/", {
        cart: 3,
        variant: 3,
        quantity: 1,
      });

      setMessage(`${product.name} added to cart`);
    } catch (err) {
      console.log(err.response?.data);
      setMessage("Could not add to cart.");
    }
  };

  return (
    <div>

      

      {/* THEME BUTTON */}
      <button className="theme" onClick={toggleTheme}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* PAGE TITLE */}
      <div className="products-page">

        <h1>E-Commerce Store</h1>

        <h2>Products</h2>

      </div>

        {/* PRODUCTS */}
        <div className="product-grid">

          {products.map((product) => {

            const image = productImages.find(
              (item) => item.product === product.id
            );

            return (
              <div
                className="product-card"
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
              >

                {image ? (
                  <img
                    src={imageUrl(image.image)}
                    alt={product.name}
                    className="product-image"
                  />
                ) : (
                  <div className="product-image">
                    No Image
                  </div>
                )}

                <h3>{product.name}</h3>

                <p className="price">
                  ₹{product.price}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                >
                  Add to Cart
                </button>

              </div>
            );
          })}

        </div>

        <div className="pagination">
  <button
    onClick={() => setCurrentPage(currentPage - 1)}
    disabled={currentPage === 1}
  >
    Previous
  </button>

  <span>
    Page {currentPage} of {totalPages}
  </span>

  <button
    onClick={() => setCurrentPage(currentPage + 1)}
    disabled={currentPage === totalPages}
  >
    Next
  </button>
</div>

      </div>
    );
  }