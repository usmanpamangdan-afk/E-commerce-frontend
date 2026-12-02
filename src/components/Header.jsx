
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "./Header.css";

export default function Header() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="store-header">

      <NavLink to="/" className="store-logo">
        🛒 E-Shop
      </NavLink>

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

        <button
          className="theme-button"
          onClick={toggleTheme}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

      </nav>

    </header>
  );
}
