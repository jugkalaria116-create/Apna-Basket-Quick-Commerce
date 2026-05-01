import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./User.css";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/users/");
      setUsers(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // ❌ DELETE USER (SweetAlert)
  const deleteUser = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "User will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/users/${id}/delete/`
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "User deleted successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      fetchUsers();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Delete failed",
      });
    }
  };

  // 🔍 FILTER
  const filteredUsers = users.filter((user) => {
    const name = user.full_name || "";
    const email = user.email || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );
  });

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleString();
  };

  return (
    <div className="user-container">
      <h1>User Management</h1>
      <p className="subtitle">
        Manage all users in one place
      </p>

      {/* SEARCH */}
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      <div className="user-table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="7" className="empty">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && filteredUsers.length === 0 && (
              <tr>
                <td colSpan="7" className="empty">
                  No users found
                </td>
              </tr>
            )}

            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.full_name || "—"}</td>
                <td>{user.email}</td>
                <td>{user.username}</td>

                <td>
                  <span
                    className={`status ${
                      user.is_active ? "active" : "inactive"
                    }`}
                  >
                    {user.is_active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td>{formatDate(user.date_joined)}</td>
                <td>{formatDate(user.last_login)}</td>

                <td className="actions">
                  <button
                    className="btn-delete"
                    onClick={() => deleteUser(user.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserManagement;