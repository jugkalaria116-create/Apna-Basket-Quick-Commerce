import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminTopbar.css";

const AdminTopbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 🔥 CLEAR ALL DATA
    localStorage.clear();

    // 🔁 Redirect to login
    navigate("/login", { replace: true });

    // 🔄 Force reload (extra safety)
    window.location.reload();
  };

  return (
    <div className="admin-topbar">
      <h2>Admin Panel</h2>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default AdminTopbar;