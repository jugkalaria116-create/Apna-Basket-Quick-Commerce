import { NavLink } from "react-router-dom";
import "./AdminDashboard.css";

function AdminSidebar() {
  return (
    <div className="admin-sidebar">
      <div className="admin-logo">ApnaBasket</div>

      <nav className="admin-menu">
        <NavLink to="/admin" end className="admin-link">
          📊 Dashboard
        </NavLink>

        <NavLink to="/admin/manage-product" className="admin-link">
          📦 Manage Product
        </NavLink>

        <NavLink to="/admin/manage-category" className="admin-link">
          🗂️ Manage Category
        </NavLink>

        <NavLink to="/admin/user" className="admin-link">
          👤 User
        </NavLink>

        <NavLink to="/admin/orders" className="admin-link">
          🧾 Manage Order
        </NavLink>

        <NavLink to="/admin/contact" className="admin-link">
          📋 Contact us
        </NavLink>
      </nav>
    </div>
  );
}

export default AdminSidebar;
