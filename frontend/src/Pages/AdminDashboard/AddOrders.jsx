import React, { useState } from "react";
import "./AdminDashboard.css";

function AddOrders() {
  const [order, setOrder] = useState({
    customerName: "",
    phone: "",
    product: "",
    quantity: "",
    price: "",
    address: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Order Added Successfully");
    console.log(order);

    setOrder({
      customerName: "",
      phone: "",
      product: "",
      quantity: "",
      price: "",
      address: "",
      status: "Pending",
    });
  };

  return (
    <div className="add-order-container">
      <h2>Add New Order</h2>

      <form className="add-order-form" onSubmit={handleSubmit}>
        <input name="customerName" placeholder="Customer Name" value={order.customerName} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={order.phone} onChange={handleChange} required />
        <input name="product" placeholder="Product Name" value={order.product} onChange={handleChange} required />

        <div className="row">
          <input name="quantity" type="number" placeholder="Quantity" value={order.quantity} onChange={handleChange} required />
          <input name="price" type="number" placeholder="Price (₹)" value={order.price} onChange={handleChange} required />
        </div>

        <textarea name="address" placeholder="Delivery Address" value={order.address} onChange={handleChange} required />

        <select name="status" value={order.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>

        <button type="submit">Add Order</button>
      </form>
    </div>
  );
}

export default AddOrders;
