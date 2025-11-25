import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="nav">
      <h2 className="logo">ShopEase</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
      </div>

      <Link to="/cart" className="cart-btn">
        Cart ({cartCount})
      </Link>
    </nav>
  );
}

