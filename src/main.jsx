import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";
import { Toaster } from "react-hot-toast";
import {CartProvider} from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <CartProvider>
        <App />
      </CartProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2500,
        }}
      />
    </ThemeProvider>
  </React.StrictMode>
);