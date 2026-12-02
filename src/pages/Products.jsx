import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import api from "../api";
import "./Products.css";
import Footer from "../components/Footer";
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const imageUrl = (path) =>
  path.startsWith("http") ? path : `${BASE_URL}${path}`;

export default function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [, setMessage] = useState("");

  // SEARCH
  const [search, setSearch] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const loadData = async () => {
      try {
        const params = {
          page: currentPage,
          search: search,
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
          sessionStorage.removeItem("access");
          sessionStorage.removeItem("refresh");
          navigate("/login");
        } else {
          setMessage("Could not load products.");
        }
      }
    };

    loadData();
  }, [navigate, currentPage, search]);

  // SEARCH
  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // ADD TO CART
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
    <div className="products-page-container">

      {/* HEADER */}
      <Header />

      {/* PAGE TITLE */}
      <section className="products-page">
        <h1>E-Commerce Store</h1>
        <h2>Products</h2>
      </section>

      {/* SEARCH */}
      <div className="product-search">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      {/* PRODUCTS */}
      <div className="product-grid">

        {products.length === 0 ? (
          <p className="no-products">
            No products found.
          </p>
        ) : (
          products.map((product) => {

            const image = productImages.find(
              (item) => item.product === product.id
            );

            return (
              <div
                className="product-card"
                key={product.id}
                onClick={() =>
                  navigate(`/products/${product.id}`)
                }
              >

                {/* PRODUCT IMAGE */}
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

                {/* PRODUCT NAME */}
                <h3>{product.name}</h3>

                {/* PRODUCT PRICE */}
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

              </div>
            );
          })
        )}

      </div>

      {/* PAGINATION */}
      <div className="pagination">

        <button
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>

      </div>

      <Footer />

    </div>
  );
}