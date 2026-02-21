import React, { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Modal from "./components/Modal";
import data from "./data.json";
import "./App.css";

function App() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
  };

  const changeQty = (product, amount) => {
    setCart(
      cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: Math.max(item.qty + amount, 1) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setShowModal(false);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="App">
      <h1>Our Desserts</h1>
      <div className="products">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>

      <Cart
        cart={cart}
        changeQty={changeQty}
        removeFromCart={removeFromCart}
        total={total}
        confirmOrder={() => setShowModal(true)}
      />

      {showModal && <Modal cart={cart} total={total} clearCart={clearCart} />}
    </div>
  );
}

export default App;