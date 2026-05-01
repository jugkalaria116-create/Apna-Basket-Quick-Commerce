import React from "react";
import { useNavigate } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">

      {/* MAIN GREEN BOX */}
      <div className="footer-container">

        {/* TOP BAR */}
        <div className="footer-top">

          {/* LOGO */}
          <div className="footer-brand">
            <img src="/WhatsApp_Image_2026-04-02_at_16.04.24-removebg-preview.png" alt="Apna Basket Logo" />
          </div>

          {/* ADDRESS */}
          <div className="footer-info">
            <span className="icon">📍</span>
            <p>
              Office No. 402, International Trade Tower,<br />
              Nehru Place, New Delhi – 110019, India
            </p>
          </div>

          {/* PHONE */}
          <div className="footer-info">
            <span className="icon">📞</span>
            <h3>+123-456-7890</h3>
          </div>

          {/* SOCIAL */}
          <div className="footer-social-top">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Twitter" />
            <img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Facebook" />
            <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Instagram" />
            <img src="https://cdn-icons-png.flaticon.com/512/733/733553.png" alt="LinkedIn" />
          </div>

        </div>

        <hr />

        {/* MAIN SECTION */}
        <div className="footer-main">

          {/* LEFT */}
          {/* LEFT */}
          <div className="footer-links">
            <div>
              <h4>Legal</h4>

              <div className="legal-grid">
                <button onClick={() => navigate("/about")}>About Us</button>
                <button onClick={() => navigate("/refund-policy")}>Refund Policy</button>

                <button onClick={() => navigate("/contact")}>Contact Us</button>
                <button onClick={() => navigate("/delivery-info")}>Delivery Info</button>

                <button onClick={() => navigate("/shipping-policy")}>Shipping Policy</button>
                <button onClick={() => navigate("/privacy-policy")}>Privacy Policy</button>


              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="footer-center">

            {/* OPENING HOURS */}
            <div className="footer-sub-links">
              <h4>Opening Hours</h4>
              <p>Monday - Wednesday: 09:00 - 20:00</p>
              <p>Thursday - Friday: 09:00 - 19:00</p>
              <p>Saturday: 09:00 - 13:00</p>
              <p>Sunday: CLOSED</p>
            </div>

            {/* HIGHLIGHT LINE */}
            {/* <div className="footer-highlight"></div> */}

            {/* LOGO TEXT */}
            {/* <h2 className="footer-logo">Apna Basket</h2> */}

            {/* <p>
              We're Apna Basket Shop, an innovative team of food engineers
              providing fresh groceries at your doorstep.
            </p> */}

            {/* <small>© 2023 Apna Basket Grocery</small> */}

          </div>

          {/* RIGHT */}
          <div className="footer-right">
            <h3>Get Latest News</h3>
            <div className="newsletter">
              <input type="email" placeholder="Your Email" />
              <button>Subscribe</button>
            </div>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;