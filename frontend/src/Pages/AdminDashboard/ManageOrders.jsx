import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ManageOrders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const navigate = useNavigate();

  const fetchOrders = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await axios.get(
        "http://127.0.0.1:8000/order/order_list/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data.orders);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.clear();
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const indexOfLast = currentPage * itemsPerPage;
  const currentOrders = orders.slice(
    indexOfLast - itemsPerPage,
    indexOfLast
  );
  const totalPages = Math.ceil(orders.length / itemsPerPage);

  return (
    <div className="admin-orders-page">
      <div className="top-bar">
        <h2 className="admin-orders-title">📦 Manage Orders</h2>
        <div className="records-select">
          <span>Total: {orders.length}</span>
        </div>
      </div>

      <div className="orders-table-wrapper">
        <table className="admin-orders-table">
          <thead>
            <tr>
              <th>#ID</th>
              <th>Customer</th>
              <th>City</th>
              <th>Phone</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" className="orders-empty">
                  Loading orders...
                </td>
              </tr>
            ) : currentOrders.length === 0 ? (
              <tr>
                <td colSpan="9" className="orders-empty">
                  No orders found
                </td>
              </tr>
            ) : (
              currentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">#{order.id}</td>

                  <td>
                    <div className="customer-name">{order.name}</div>
                  </td>

                  <td>{order.city}</td>
                  <td>{order.phone}</td>

                  <td>
                    {order.items?.length > 0 ? (
                      <ul className="order-items">
                        {order.items.map((item, i) => (
                          <li key={i}>
                            {item.product_name} × {item.quantity}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      "No items"
                    )}
                  </td>

                  <td className="price">₹{order.total_amount}</td>

                  <td>
                    <span className="payment-method">
                      {order.payment_method}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status ${
                        order.payment?.status === "success"
                          ? "completed"
                          : "pending"
                      }`}
                    >
                      {order.payment?.status || "pending"}
                    </span>
                  </td>

                  <td>{formatDate(order.created_at)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
        >
          ⬅ Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default Orders;