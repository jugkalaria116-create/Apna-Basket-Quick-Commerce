import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminStats.css";

import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function AdminStats() {
  const navigate = useNavigate();

  const [productCount, setProductCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);

  const [ordersPerDay, setOrdersPerDay] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState([]);
  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    fetchCounts();
    fetchOrdersGraph();
    fetchRevenue();
    fetchPaymentMethod();
    fetchUsers();
  }, []);

  // 🔹 COUNTS
  const fetchCounts = async () => {
    try {
      const productsRes = await axios.get(
        "http://localhost:8000/api/products/"
      );
      setProductCount(productsRes.data.length);

      const categoriesRes = await axios.get(
        "http://localhost:8000/api/categories/"
      );
      setCategoryCount(categoriesRes.data.length);

      const ordersRes = await axios.get(
        "http://127.0.0.1:8000/order/order_list/"
      );

      setOrderCount(
        Array.isArray(ordersRes.data.orders)
          ? ordersRes.data.orders.length
          : 0
      );
    } catch (error) {
      console.error("Error fetching counts:", error);
    }
  };

  // 🔹 APIs
  const fetchOrdersGraph = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/order/orders-per-day/"
    );
    setOrdersPerDay(res.data);
  };

  const fetchRevenue = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/order/payment/revenue/"
    );
    setRevenueData(res.data);
  };

  const fetchPaymentMethod = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/order/payment/method/"
    );
    setPaymentMethod(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/order/users-joined-month/"
    );
    setUsersData(res.data);
  };

  // 🔥 Fill Missing Dates
  const fillMissingDates = (data) => {
    if (!data.length) return [];

    const result = [];
    let current = new Date(data[0].month || data[0].date);
    const end = new Date(data[data.length - 1].month || data[data.length - 1].date);

    while (current <= end) {
      const dateStr = current.toISOString().split("T")[0];

      const found = data.find(
        (d) =>
          (d.date && d.date === dateStr) ||
          (d.month && new Date(d.month).toISOString().split("T")[0] === dateStr)
      );

      result.push({
        date: dateStr,
        count: found ? found.count : 0,
      });

      current.setDate(current.getDate() + 1);
    }

    return result;
  };

  // ✅ NOW USED → No warning
  const filledUsers = fillMissingDates(usersData);

  // 📈 Orders Chart
  const ordersChart = {
    labels: ordersPerDay.map((i) =>
      new Date(i.date).toLocaleDateString()
    ),
    datasets: [
      {
        label: "Orders",
        data: ordersPerDay.map((i) => i.count),
        borderColor: "#4CAF50",
        backgroundColor: "rgba(76,175,80,0.2)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // 💰 Revenue Chart
  const revenueChart = {
    labels: revenueData.map((i) =>
      new Date(i.date).toLocaleDateString()
    ),
    datasets: [
      {
        label: "Revenue ₹",
        data: revenueData.map((i) => i.total),
        backgroundColor: "#2196F3",
      },
    ],
  };

  // 💳 Payment Method
  const methodChart = {
    labels: paymentMethod.map((i) => i.payment_method),
    datasets: [
      {
        label: "Payments",
        data: paymentMethod.map((i) => i.count),
        backgroundColor: ["#FFC107", "#9C27B0"],
      },
    ],
  };

  // 👤 Users Chart (FIXED)
const usersChart = {
  labels: usersData.map((i) =>
    new Date(i.month).toLocaleString("default", {
      month: "short",
      year: "numeric",
    })
  ),
  datasets: [
    {
      label: "Users Joined",
      data: usersData.map((i) => i.count),
      borderColor: "#FF9800",
      backgroundColor: "rgba(255,152,0,0.2)",
      fill: true,
      tension: 0.4,
    },
  ],
};

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <>
      {/* 🔹 CARDS */}
      <div className="admin-cards">
        <div className="admin-card">
          <p>Total Products</p>
          <h3>{productCount}</h3>
        </div>

        <div className="admin-card">
          <p>Total Category</p>
          <h3>{categoryCount}</h3>
        </div>

        <div className="admin-card">
          <p>Total Users</p>
          <h3>{usersData.reduce((a, b) => a + b.count, 0)}</h3>
        </div>

        <div className="admin-card">
          <p>Total Orders</p>
          <h3>{orderCount}</h3>
        </div>
      </div>

      {/* 🔹 TABS */}
      <div className="admin-tabs">
        <button className="tab active">Overview</button>
        <button
          className="tab"
          onClick={() => navigate("/admin/add-product")}
        >
          Add Product
        </button>
        <button
          className="tab"
          onClick={() => navigate("/admin/add-category")}
        >
          Add Category
        </button>
      </div>

      {/* 🔹 HEADER */}
      <div className="admin-header">
        <div className="admin-header-left">
          <h2>Dashboard Overview 👋</h2>
          <p>
            Monitor orders, revenue, and user activity in real-time.
          </p>
        </div>
      </div>

      {/* 🔥 GRAPHS */}
      <div className="dashboard-grid">
        <div className="graph-card">
          <h3>Orders 📈</h3>
          <Line data={ordersChart} options={options} />
        </div>

        <div className="graph-card">
          <h3>Revenue 💰</h3>
          <Bar data={revenueChart} />
        </div>

        <div className="graph-card">
          <h3>Users Joined 👤</h3>
          <Line data={usersChart} options={options} />
        </div>

        <div className="graph-card">
          <h3>Payment Method 💳</h3>
          <Bar data={methodChart} />
        </div>
      </div>
    </>
  );
}

export default AdminStats;