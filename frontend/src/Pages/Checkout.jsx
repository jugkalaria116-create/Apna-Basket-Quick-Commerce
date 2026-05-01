import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [payment, setPayment] = useState("cod");

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });

  // ✅ NEW: Card State
  const [cardDetails, setCardDetails] = useState({
    card_number: "",
    expiry: "",
    cvv: "",
  });

  const [cartItems, setCartItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  /* ================= LOAD CART ================= */
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);

    const sub = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = sub > 0 ? 40 : 0;
    const total = sub + delivery;

    setSubtotal(sub);
    setDeliveryFee(delivery);
    setTotalAmount(total);
  }, []);

  /* ================= INPUT HANDLER ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCardChange = (e) => {
    setCardDetails({
      ...cardDetails,
      [e.target.name]: e.target.value,
    });
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async () => {
    const { name, email, address, city, pincode, phone } = form;

    // ✅ BASIC VALIDATION
    if (!name.trim())
      return Swal.fire("Error", "Full Name required", "warning");
    if (!email.trim()) return Swal.fire("Error", "Email required", "warning");
    if (!address.trim())
      return Swal.fire("Error", "Address required", "warning");
    if (!city.trim()) return Swal.fire("Error", "City required", "warning");
    if (!/^\d{6}$/.test(pincode))
      return Swal.fire("Error", "Invalid pincode", "warning");
    if (!/^\d{10}$/.test(phone))
      return Swal.fire("Error", "Invalid phone", "warning");

    if (cartItems.length === 0) {
      return Swal.fire("Cart Empty", "Add items first", "warning");
    }

    // ✅ CARD VALIDATION
    if (payment === "card") {
      const { card_number, expiry, cvv } = cardDetails;

      if (!/^\d{16}$/.test(card_number)) {
        return Swal.fire("Error", "Invalid card number", "warning");
      }

      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        return Swal.fire("Error", "Expiry must be MM/YY", "warning");
      }

      if (!/^\d{3}$/.test(cvv)) {
        return Swal.fire("Error", "Invalid CVV", "warning");
      }
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        Swal.fire("Login Required", "Please login first", "warning");
        navigate("/login");
        return;
      }

      Swal.fire({
        title: "Processing...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const orderData = {
        ...form,
        payment_method: payment,
        total_amount: totalAmount,
        items: JSON.stringify(cartItems),
        card_details: payment === "card" ? cardDetails : null,
      };

      const res = await fetch("http://127.0.0.1:8000/order/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed");

      const orderId = data.order_id;

      /* ================= PAYMENT FLOW ================= */

      if (payment === "cod") {
        await fetch("http://127.0.0.1:8000/order/payment-success/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({ order_id: orderId }),
        });

        Swal.fire("Success 🎉", "Order placed (COD)", "success");
      } else if (payment === "card") {
        await new Promise((res) => setTimeout(res, 1500));

        await fetch("http://127.0.0.1:8000/order/payment-success/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({ order_id: orderId }),
        });

        Swal.fire("Success 🎉", "Card Payment Successful", "success");
      } else if (payment === "qr") {
        await new Promise((res) => setTimeout(res, 1500));

        await fetch("http://127.0.0.1:8000/order/payment-success/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({ order_id: orderId }),
        });

        Swal.fire("Success 🎉", "UPI Payment Successful", "success");
      }

      /* ================= CLEAN ================= */
      localStorage.removeItem("cart");

      setTimeout(() => {
        navigate("/orders");
      }, 1500);
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="checkout-container">
      <div className="checkout-left">
        {/* SHIPPING */}
        <div className="card">
          <h2>Shipping Details</h2>

          {["name", "address", "email", "city", "pincode", "phone"].map(
            (field) => (
              <div className="input-group" key={field}>
                <input
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  required
                />
                <label>{field}</label>
              </div>
            ),
          )}
        </div>

        {/* PAYMENT */}
        <div className="card">
          <h2>Payment Method</h2>

          <div className="payment-row">
            <div
              className={`payment-card ${payment === "cod" ? "active" : ""}`}
              onClick={() => setPayment("cod")}
            >
              COD
            </div>
            <div
              className={`payment-card ${payment === "card" ? "active" : ""}`}
              onClick={() => setPayment("card")}
            >
              Card
            </div>
            
          </div>
        </div>

        {/* ✅ CARD FORM */}
        {payment === "card" && (
          <div className="card">
            <h2>Card Details</h2>

            <div className="input-group">
              <input
                name="card_number"
                value={cardDetails.card_number}
                onChange={handleCardChange}
                maxLength={16}
              />
              <label>Card Number</label>
            </div>

            <div className="input-row">
              <div className="input-group">
                <input
                  name="expiry"
                  value={cardDetails.expiry}
                  onChange={handleCardChange}
                  placeholder="MM/YY"
                />
                <label>Expiry</label>
              </div>

              <div className="input-group">
                <input
                  name="cvv"
                  type="password"
                  value={cardDetails.cvv}
                  onChange={handleCardChange}
                  maxLength={3}
                />
                <label>CVV</label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="checkout-right">
        <div className="card">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id}>
              {item.name} x {item.quantity} - ₹{item.price * item.quantity}
            </div>
          ))}

          <hr />
          <p>Subtotal: ₹{subtotal}</p>
          <p>Delivery: ₹{deliveryFee}</p>
          <h3>Total: ₹{totalAmount}</h3>

          <button className="place-order-btn" onClick={handleSubmit}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
