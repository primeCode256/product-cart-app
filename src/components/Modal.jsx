import React from "react";

const Modal = ({ cart, total, clearCart }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Order Confirmed ✅</h2>
        {cart.map((item) => (
          <p key={item.id}>
            {item.qty}x {item.name} = ${(item.price * item.qty).toFixed(2)}
          </p>
        ))}
        <h3>Total: ${total.toFixed(2)}</h3>
        <button onClick={clearCart}>Start New Order</button>
      </div>
    </div>
  );
};

export default Modal;