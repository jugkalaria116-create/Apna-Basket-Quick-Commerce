import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const increaseQty = (id) => {
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );

    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const decreaseQty = (id) => {
    const updated = cartItems
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0);

    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const deliveryFee = subtotal > 0 ? 40 : 0;

  const total = subtotal + deliveryFee;

  return (
    <div className="cart-page">
      <div className="cart-container">
        {cartItems.length === 0 ? (
          // EMPTY CART UI
          <div className="empty-cart">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
              alt="Empty Cart"
            />
            <h2>Your Cart is Empty 🛒</h2>
            <p>Add some products to get started!</p>

            <button onClick={() => navigate("/shop")}>Go to Shop</button>
          </div>
        ) : (
          <>
            {/* LEFT SIDE ITEMS */}

            <div className="cart-left">
              <h1 className="cart-title">Your Cart</h1>
              {cartItems.map((item) => (
                <div className="cart-row" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h4>{item.name}</h4>
                    <p className="price">₹{item.price}</p>
                  </div>

                  <div className="qty-selector">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE SUMMARY */}
            <div className="cart-summary">
              <h3>Summary</h3>

              {cartItems.map((item) => (
                <div className="summary-row" key={item.id}>
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}

              <hr />

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                Place Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
