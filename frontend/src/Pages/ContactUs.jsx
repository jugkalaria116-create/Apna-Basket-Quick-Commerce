import React, { useState } from "react";
import "./ContactUs.css";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json(); // ✅ now used

      if (response.ok) {
        setResponseMsg(data.message || "✅ Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setResponseMsg(data.error || "❌ Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      setResponseMsg("❌ Server error. Try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <div className="contact-header">
        <h1>Contact Us</h1>
      </div>

      {/* Content */}
      <div className="contact-container">
        {/* Left Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have questions or need support? We’d love to hear from you. Fill out
            the form and our team will get back to you shortly.
          </p>

          <ul>
            <li>
              <b>📍 Address:</b> Surat, Gujarat, India
            </li>
            <li>
              <b>📞 Phone:</b> +91 908245086541
            </li>
            <li>
              <b>✉ Email:</b> support@ApnaBasket.com
            </li>
          </ul>
        </div>

        {/* Right Form */}
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Response Message */}
          {responseMsg && (
            <p className="response-message">{responseMsg}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactUs;