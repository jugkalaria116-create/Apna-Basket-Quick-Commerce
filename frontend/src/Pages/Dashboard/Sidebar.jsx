import { useNavigate, useLocation } from "react-router-dom";
import "./Dashboard.css";   // ✅ THIS IS REQUIRED

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", icon: "🏠", path: "/dashboard" },
    { name: "Profile", icon: "👤", path: "/dashboard/profile" },
    { name: "Orders", icon: "📦", path: "/dashboard/orders" },
    { name: "Settings", icon: "⚙", path: "/dashboard/settings" },
  ];

  return (
    <aside className="sidebar">

      <div className="menu">
        {menu.map((item) => (
          <div
            key={item.name}
            className={`menu-item ${
              location.pathname === item.path ? "active" : ""
            }`}
            onClick={() => navigate(item.path)}
          >
            <span className="icon">{item.icon}</span>
            <span className="text">{item.name}</span> {/* ✅ FIX */}
          </div>
        ))}

        <div
          className="menu-item logout"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          <span className="icon">🚪</span>
          <span className="text">Logout</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;