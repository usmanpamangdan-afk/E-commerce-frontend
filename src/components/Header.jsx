import { NavLink, useNavigate } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

import "./Header.css";
import logo from "../assets/logo.jpg";
import { useCart } from "../context/CartContext";

export default function Header() {
  const navigate = useNavigate();

  const { cartCount } = useCart();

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

        <NavLink
          to="/products"
          className="nav-link order-link"
        >
          Order Now
        </NavLink>

        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>

      </nav>


      {/* RIGHT SIDE ICONS */}
      <div className="header-actions">

        {/* SEARCH */}
        <button
          className="header-icon"
          onClick={() => navigate("/products")}
          aria-label="Search"
        >
          <MagnifyingGlassIcon />
        </button>


        {/* CART */}
        <button
          className="header-icon cart-icon"
          onClick={() => navigate("/cart")}
          aria-label="Cart"
        >
          <ShoppingBagIcon />

          {cartCount > 0 && (
            <span className="cart-count">
              {cartCount}
            </span>
          )}
        </button>


        {/* USER */}
        <button
          className="header-icon"
          onClick={() => navigate("/profile")}
          aria-label="Profile"
        >
          <UserIcon />
        </button>

      </div>

    </header>
  );
}