import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Navbar from "./components/Navbar";

export default function App() {
  const [cart, setCart] = useState([]);

  const add = (p) => {
    setCart((c) => {
      const f = c.find((x) => x.id === p.id);
      if (f) return c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { ...p, qty: 1 }];
    });
  };

  return (
    <BrowserRouter>
      <Navbar cartCount={cart.reduce((s, p) => s + p.qty, 0)} />

      <Routes>
        <Route path="/" element={<Home add={add} />} />
        <Route path="/products" element={<Products add={add} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
    </BrowserRouter>
  );
}
