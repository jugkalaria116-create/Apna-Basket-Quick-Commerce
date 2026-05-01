import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Register.css";

import deliveryImg from "../assets/delivery.png";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDATION WITH SWEETALERT
    if (!form.name.trim()) {
      return Swal.fire("Error", "Full Name is required", "warning");
    }

    if (!form.email.trim()) {
      return Swal.fire("Error", "Email is required", "warning");
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return Swal.fire("Error", "Invalid email format", "warning");
    }

    if (!/^\d{10}$/.test(form.phone)) {
      return Swal.fire("Error", "Phone must be 10 digits", "warning");
    }

    if (form.password.length < 6) {
      return Swal.fire("Error", "Password must be at least 6 characters", "warning");
    }

    if (form.password !== form.confirmPassword) {
      return Swal.fire("Error", "Passwords do not match", "warning");
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          mobile: form.phone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text: data.error || "Something went wrong",
        });
        setLoading(false);
        return;
      }

      // SUCCESS ALERT
      Swal.fire({
        icon: "success",
        title: "Account Created 🎉",
        text: "You can now login!",
        timer: 1500,
        showConfirmButton: false,
      });

      setLoading(false);
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Try again later",
      });
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">

        {/* LEFT SIDE */}
        <div className="register-left">
          <div className="illustration">
            <img src={deliveryImg} alt="delivery" />
          </div>
          <h3>Apna Basket</h3>
          <p>Fresh groceries delivered fast</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="register-right">
          <h2>Create Account</h2>
          <p className="subtitle">Join Apna Basket</p>

          <form onSubmit={handleSubmit}>

            <div className="input-box">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <div className="register-options">
              <label>
                <input
                  type="checkbox"
                  onChange={() => setShowPassword(!showPassword)}
                />
                Show Password
              </label>
            </div>

            <button type="submit" className="register-btn" disabled={loading}>
              {loading ? "Creating account..." : "Sign Up"}
            </button>

            <p className="login-redirect">
              Already registered?{" "}
              <span onClick={() => navigate("/login")}>Login</span>
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Register;