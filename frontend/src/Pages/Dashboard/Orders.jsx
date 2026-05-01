import React, { useState, useEffect } from "react";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [dateFilter, setDateFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const rowsPerPage = 4;

  // 🔥 Fetch orders from Django
  useEffect(() => {
    const fetchOrders = async () => {
      console.log("API CALL STARTED");

      try {
        const token = localStorage.getItem("token");
        console.log("TOKEN:", token);

        // ❌ If token missing → stop API call
        if (!token) {
          console.error("No token found. User not logged in.");
          setLoading(false);
          return;
        }

        const res = await fetch("http://127.0.0.1:8000/order/list/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`, // 🔥 REQUIRED
          },
        });

        console.log("RESPONSE STATUS:", res.status);

        // ❌ Handle unauthorized
        if (res.status === 401) {
          console.error("Unauthorized! Token invalid or expired.");
          setOrders([]);
          setLoading(false);
          return;
        }

        const data = await res.json();
        console.log("API DATA:", data);

        setOrders(data.orders || []);
      } catch (err) {
        console.error("FETCH ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // 🔍 Filters
  const filteredOrders = orders
    .filter((o) => {
      if (statusFilter === "all") return true;
      return (o.payment?.status || "pending") === statusFilter;
    })
    .filter((o) => {
      if (dateFilter === "all") return true;

      const now = new Date();

      if (dateFilter === "lastYear") {
        return new Date(o.created_at).getFullYear() === now.getFullYear() - 1;
      }

      const months = parseInt(dateFilter);
      const past = new Date();
      past.setMonth(now.getMonth() - months);

      return new Date(o.created_at) >= past;
    })
    .filter((o) => o.name?.toLowerCase().includes(search.toLowerCase()));

  // 📄 Pagination
  const totalPages = Math.ceil(filteredOrders.length / rowsPerPage);
  const start = (page - 1) * rowsPerPage;
  const paginatedOrders = filteredOrders.slice(start, start + rowsPerPage);

  return (
    <div className="section">
      <h2>Orders Dashboard</h2>

      {/* 🔄 Loading */}
      {loading && <p>Loading orders...</p>}

      {/* ❌ No Data */}
      {!loading && orders.length === 0 && <p>No orders found</p>}

      {/* 🔥 FILTER BAR */}
      {!loading && orders.length > 0 && (
        <div className="filter-bar">
          {/* 🔍 Search */}
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          {/* 📦 Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="success">Success</option>
          </select>

          {/* 📅 Date Filter */}
          <select
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All Time</option>
            <option value="1">Last 1 Month</option>
            <option value="3">Last 3 Months</option>
            <option value="6">Last 6 Months</option>
            <option value="12">Last 1 Year</option>
            <option value="lastYear">Last Year Only</option>
          </select>
        </div>
      )}

      {/* TABLE */}
      {!loading && orders.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>City</th>
              <th>Phone</th>
              <th>Items</th>
              <th>Payment</th>
              <th>Total</th>
              <th>Status</th>
              
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {paginatedOrders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.name}</td>
                <td>{o.city}</td>
                <td>{o.phone}</td>

                {/* ✅ ITEMS */}
                <td>
                  {o.items && o.items.length > 0 ? (
                    <ul style={{ paddingLeft: "15px" }}>
                      {o.items.map((item, i) => (
                        <li key={i}>
                          {item.name} × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "No items"
                  )}
                </td>

                <td>{o.payment_method}</td>
                <td>₹{o.total_amount}</td>

                <td className={o.payment?.status || "pending"}>
                  {o.payment?.status || "pending"}
                </td>

                

                <td>{new Date(o.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* PAGINATION */}
      {!loading && totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>

          <span>
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Orders;
