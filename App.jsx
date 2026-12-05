import React from "react";
import "./App.css";
import ProductList from "./ProductList";
import CartItem from "./CartItem";

export default function App() {
  const [started, setStarted] = React.useState(false);

  return (
    <main className="nursery-app">
      {!started ? (
        <section className="landing-page">
          <div className="landing-overlay">
            <nav className="navbar">
              <a className="brand" href="/" aria-label="Paradise Nursery home">Paradise Nursery</a>
              <span className="tagline">Bring nature home</span>
            </nav>
            <div className="hero-content">
              <p className="eyebrow">A little more green, every day</p>
              <h1>Welcome to Paradise Nursery</h1>
              <p>Discover beautiful plants that bring calm, color, and life to your space.</p>
              <button className="primary-button" onClick={() => setStarted(true)}>Get Started</button>
            </div>
          </div>
        </section>
      ) : (
        <ShoppingApp />
      )}
    </main>
  );
}

function ShoppingApp() {
  const [cartItems, setCartItems] = React.useState([]);
  const [showCart, setShowCart] = React.useState(false);

  const addToCart = (product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    setCartItems((items) =>
      quantity <= 0
        ? items.filter((item) => item.id !== id)
        : items.map((item) => item.id === id ? { ...item, quantity } : item)
    );
  };

  const removeItem = (id) => setCartItems((items) => items.filter((item) => item.id !== id));
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="shop-page">
      <header className="shop-header">
        <a className="brand" href="#" onClick={(event) => event.preventDefault()}>Paradise Nursery</a>
        <div className="header-actions">
          <button className="text-button" onClick={() => setShowCart(false)}>Plants</button>
          <button className="cart-button" onClick={() => setShowCart(true)} aria-label={`Open cart, ${totalCount} items`}>
            🛒 Cart <span className="cart-count">{totalCount}</span>
          </button>
        </div>
      </header>
      {showCart ? (
        <CartItem items={cartItems} onQuantityChange={updateQuantity} onRemove={removeItem} onContinue={() => setShowCart(false)} />
      ) : (
        <ProductList onAddToCart={addToCart} />
      )}
    </section>
  );
}
