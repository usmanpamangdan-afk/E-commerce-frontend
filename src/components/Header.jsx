
import { NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="store-header">

      {/* LOGO */}
      <NavLink to="/" className="store-logo">
        🛒 E-Shop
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

    </header>
  );
}
