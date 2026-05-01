import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Login.css";

import deliveryImg from "../assets/delivery.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please fill all fields!",
      });
      return;
    }

    setLoading(true);

    // ADMIN LOGIN
    if (email === "admin123@gmail.com" && password === "admin123") {
      localStorage.setItem("token", "admin_logged_in");
      localStorage.setItem("username", "Admin");
      localStorage.setItem("role", "admin");

      window.dispatchEvent(new Event("authChanged"));

      Swal.fire({
        icon: "success",
        title: "Welcome Admin 🎉",
        text: "Login successful!",
        timer: 1500,
        showConfirmButton: false,
      });

      setLoading(false);
      setTimeout(() => navigate("/admin"), 1500);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("email", data.email);
        localStorage.setItem("role", "user");
        localStorage.setItem("username", data.username);

        window.dispatchEvent(new Event("authChanged"));

        Swal.fire({
          icon: "success",
          title: "Login Successful 🎉",
          text: `Welcome ${data.username}`,
          timer: 1500,
          showConfirmButton: false,
        });

        setLoading(false);
        setTimeout(() => navigate("/"), 1500);
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: data.error || "Invalid credentials",
        });

        setLoading(false);
      }
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Try again later!",
      });

      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* LEFT */}
        <div className="login-left">
          <div className="illustration">
            <img src={deliveryImg} alt="delivery" />
          </div>
          <h3>Apna Basket</h3>
          <p>Fresh groceries delivered fast</p>
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <h2>Welcome Back</h2>
          <p className="subtitle">Get groceries at your doorstep</p>

          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <input
                type="email"
                placeholder="Email or Username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="login-options">
              <label>
                <input
                  type="checkbox"
                  onChange={() => setShowPassword(!showPassword)}
                />
                Show Password
              </label>

              <span onClick={() => navigate("/forgot-password")}>
                Forgot?
              </span>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <p className="register-text">
              New user?{" "}
              <span onClick={() => navigate("/register")}>Register</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;