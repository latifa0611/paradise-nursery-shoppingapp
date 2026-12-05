import React from "react";

export default function CartItem({
  items = [],
  onQuantityChange = () => {},
  onRemove = () => {},
  onContinue = () => {},
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="cart-section">
      <div className="section-heading">
        <p className="eyebrow">Your green picks</p>
        <h1>Shopping Cart</h1>
        <p>{count} {count === 1 ? "item" : "items"} in your cart</p>
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🪴</div>
          <h2>Your cart is looking a little empty</h2>
          <p>Explore our collection and find a plant to bring home.</p>
          <button className="primary-button" onClick={onContinue}>Continue Shopping</button>
        </div>
      ) : (
        <>
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-row" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-product-details">
                    <h2>{item.name}</h2>
                    <p>${item.price.toFixed(2)} each</p>
                    <div className="quantity-controls">
                      <button aria-label={`Decrease ${item.name} quantity`} onClick={() => onQuantityChange(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button aria-label={`Increase ${item.name} quantity`} onClick={() => onQuantityChange(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <div className="cart-row-end">
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    <button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </article>
              ))}
            </div>
            <aside className="order-summary">
              <h2>Order Summary</h2>
              <div><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
              <div><span>Shipping</span><strong>Free</strong></div>
              <hr />
              <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
              <button className="primary-button checkout-button" onClick={() => window.alert("Thank you for shopping at Paradise Nursery!")}>Checkout</button>
              <button className="text-button continue-button" onClick={onContinue}>Continue Shopping</button>
            </aside>
          </div>
        </>
      )}
    </main>
  );
}
