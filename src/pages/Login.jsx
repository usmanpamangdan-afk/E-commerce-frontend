
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import api from "../api";
import "./Auth.css";
import Header from "../components/Header";
import Footer from "../components/Footer";


export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/login/", form);

      sessionStorage.setItem("access", data.access);
      sessionStorage.setItem("refresh", data.refresh);

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">

      {/* HEADER */}
      <Header />

      {/* LOGIN SECTION */}
      <main className="auth-page">

        <div className="login-animation">
          <DotLottieReact
            src="/Login.lottie"
            autoplay
            loop
            style={{
              width: "400px",
              height: "400px",
            }}
          />
        </div>

        {/* LOGIN FORM */}
        <form
          className="auth-card"
          onSubmit={handleSubmit}
        >
          <h2>Login</h2>

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="auth-switch">
            New here?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </p>

        </form>

      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
