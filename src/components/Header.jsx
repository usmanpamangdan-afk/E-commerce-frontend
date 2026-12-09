
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "./Header.css";
import logo from "../assets/logo.png";

export default function Header() {
  const { darkMode, toggleTheme } = useTheme();

  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);

  const isLoggedIn = !!sessionStorage.getItem("access");

  const handleLogout = () => {
    sessionStorage.removeItem("access");
    sessionStorage.removeItem("refresh");

    setProfileOpen(false);

    navigate("/");
  };

  return (
    <header className="store-header">

      {/* LOGO */}
      <NavLink to="/" className="store-logo">
        <img src={logo} alt="Store Logo" />
      </NavLink>

      {/* NAVIGATION */}
      <nav className="store-nav">

        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/about" className="nav-link">
          About
        </NavLink>

        <NavLink to="/products" className="nav-link">
          Products
        </NavLink>

        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>

      </nav>

      {/* RIGHT SIDE */}
      <div className="header-actions">

        {/* SEARCH ICON */}
        <button
          className="header-icon search-icon"
          title="Search"
          onClick={() => navigate("/products")}
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              strokeWidth="1.8"
            />

            <path
              d="M16.5 16.5L21 21"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* CART ICON */}
        {isLoggedIn && (
          <NavLink
            to="/cart"
            className="header-icon cart-icon"
            title="My Cart"
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M3 3H5L7.4 14.2C7.6 15.2 8.5 16 9.6 16H17.5C18.5 16 19.4 15.3 19.7 14.4L21 9H6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle
                cx="10"
                cy="20"
                r="1.5"
                fill="currentColor"
              />

              <circle
                cx="18"
                cy="20"
                r="1.5"
                fill="currentColor"
              />
            </svg>
          </NavLink>
        )}

        {/* PROFILE */}
        <div className="profile-menu">

          <button
            className={`header-icon profile-icon ${
              profileOpen ? "profile-active" : ""
            }`}
            onClick={() =>
              setProfileOpen(!profileOpen)
            }
            title="Account"
          >
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="7"
                r="4"
                stroke="currentColor"
                strokeWidth="1.8"
              />

              <path
                d="M4 21C4 16.6 7.6 13 12 13C16.4 13 20 16.6 20 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* DROPDOWN */}
          {profileOpen && (
            <div className="profile-dropdown">

              {!isLoggedIn ? (
                <>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/login");
                    }}
                  >
                    <span>🔐</span>
                    Login
                  </button>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/register");
                    }}
                  >
                    <span>✨</span>
                    Signup
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      navigate("/cart");
                    }}
                  >
                    <span>🛒</span>
                    My Cart
                  </button>

                  <button
                    onClick={handleLogout}
                  >
                    <span>🚪</span>
                    Logout
                  </button>
                </>
              )}

            </div>
          )}

        </div>

      </div>

    </header>
  );
}
