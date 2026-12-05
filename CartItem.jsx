import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

export default function CartItem({ onContinue = () => {} }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const calculateTotalAmount = () => items.reduce((total,item)=>total+item.price*item.quantity,0);
  const calculateTotalCost = item => item.price*item.quantity;
  const handleIncrement = item => dispatch(updateQuantity({id:item.id,quantity:item.quantity+1}));
  const handleDecrement = item => {
    if(item.quantity<=1) dispatch(removeItem(item.id));
    else dispatch(updateQuantity({id:item.id,quantity:item.quantity-1}));
  };
  const handleDelete = itemId => dispatch(removeItem(itemId));
  const totalQuantity = items.reduce((total,item)=>total+item.quantity,0);

  return <main className="cart-section">
    <div className="section-heading"><p className="eyebrow">Your green picks</p><h1>Shopping Cart</h1><p>{totalQuantity} {totalQuantity===1?"item":"items"} in your cart</p></div>
    {items.length===0 ? <div className="empty-cart"><div className="empty-cart-icon">🪴</div><h2>Your cart is looking a little empty</h2><p>Explore our collection and find a plant to bring home.</p><button className="primary-button get-started-button" onClick={onContinue}>Continue Shopping</button></div> :
    <div className="cart-layout">
      <div className="cart-items">{items.map(item=><article className="cart-row" key={item.id}>
        <img className="cart-item-image" src={item.image} alt={item.name}/>
        <div className="cart-product-details"><h2 className="cart-item-name">{item.name}</h2><p className="cart-item-unit-price">${item.price.toFixed(2)} each</p>
          <div className="quantity-controls"><button className="cart-item-decrement" aria-label={`Decrease ${item.name} quantity`} onClick={()=>handleDecrement(item)}>−</button><span className="cart-item-quantity">{item.quantity}</span><button className="cart-item-increment" aria-label={`Increase ${item.name} quantity`} onClick={()=>handleIncrement(item)}>+</button></div>
        </div>
        <div className="cart-row-end"><strong className="cart-item-total">${calculateTotalCost(item).toFixed(2)}</strong><button className="cart-item-delete remove-button" onClick={()=>handleDelete(item.id)}>Delete</button></div>
      </article>)}</div>
      <aside className="order-summary"><h2>Order Summary</h2><div><span>Items</span><strong>{totalQuantity}</strong></div><div><span>Subtotal</span><strong>${calculateTotalAmount().toFixed(2)}</strong></div><div><span>Shipping</span><strong>Free</strong></div><hr/><div className="summary-total"><span>Total</span><strong>${calculateTotalAmount().toFixed(2)}</strong></div>
        <button className="primary-button get-started-button checkout-button" onClick={()=>window.alert("Thank you for shopping at Paradise Nursery! Checkout is coming soon.")}>Checkout</button>
        <button className="text-button continue-button" onClick={onContinue}>Continue Shopping</button>
      </aside>
    </div>}
  </main>;
}
