import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import Cart from "./pages/Cart";
import { products } from "./data/products";

function App() {
  const [search, setSearch] = useState("");

  // koszyk: lista { id, quantity }, zapamiętana w localStorage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(id, quantity = 1) {
    const existing = cart.find((c) => c.id === id);
    if (existing) {
      setCart(cart.map((c) => (c.id === id ? { ...c, quantity: c.quantity + quantity } : c)));
    } else {
      setCart([...cart, { id, quantity: quantity }]);
    }
  }

  function changeQuantity(id, change) {
    setCart(
      cart
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + change } : c))
        .filter((c) => c.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter((c) => c.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  return (
    <>
      <Header search={search} setSearch={setSearch} cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home products={products} search={search} addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductPage products={products} addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart cart={cart} products={products} changeQuantity={changeQuantity} removeFromCart={removeFromCart} clearCart={clearCart} />
          }
        />
      </Routes>
    </>
  );
}

export default App;
