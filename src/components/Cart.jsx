import React from "react";

const Cart = ({ cart, changeQty, removeFromCart, total, confirmOrder }) => {
  return (
    <div className="cart">
      <h2>Your Cart ({cart.length})</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>
          <div>
            <button onClick={() => changeQty(item, -1)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => changeQty(item, 1)}>+</button>
            <button onClick={() => removeFromCart(item)}>Remove</button>
          </div>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>
      {cart.length > 0 && <button onClick={confirmOrder}>Confirm Order</button>}
    </div>
  );
};

export default Cart;