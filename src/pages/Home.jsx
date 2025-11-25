import React, { useState } from "react";
import { products } from "../data";
import ProductCard from "../components/ProductCard";

export default function Home({ add }) {
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page">

      <section className="hero">
        <h1>Welcome to <span>ShopEase</span></h1>
        <p>Your all-in-one shopping destination – Best Quality, Best Prices.</p>

        <div className="contact-icons">
          <a href="https://wa.me/0000000000" target="_blank">📱 WhatsApp</a>
          <a href="https://instagram.com" target="_blank">📸 Instagram</a>
          <a href="tel:0000000000">📞 Call Us</a>
        </div>
      </section>

      <input
        className="search"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <h2 className="sec-title">Popular Products</h2>

      <div className="grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} add={add} product={p} />
        ))}
      </div>

      <footer className="footer">
        <h3>Contact Us</h3>
        <p>Email: support@shopease.com</p>
        <p>Phone: +91 00000 00000</p>
        <p>Instagram: @shopease_store</p>
      </footer>

    </div>
  );
}
