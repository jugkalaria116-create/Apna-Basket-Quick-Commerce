import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Rahul Sharma",
    text: "Amazing service! Delivery was super fast ⚡",
    image: "https://i.pravatar.cc/150?img=1",
    rating: 5,
  },
  {
    name: "Priya Patel",
    text: "Fresh products and great quality ❤️",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 4,
  },
  {
    name: "Amit Verma",
    text: "Best grocery app! Very convenient 👍",
    image: "https://i.pravatar.cc/150?img=8",
    rating: 5,
  },
  {
    name: "Neha Shah",
    text: "Very smooth experience and easy to use",
    image: "https://i.pravatar.cc/150?img=9",
    rating: 4,
  },
  {
    name: "Karan Mehta",
    text: "Products are always fresh and well packed",
    image: "https://i.pravatar.cc/150?img=11",
    rating: 5,
  },
  {
    name: "Sneha Joshi",
    text: "Love the UI and fast checkout process 💚",
    image: "https://i.pravatar.cc/150?img=15",
    rating: 5,
  },
];

const Testimonials = () => {
  const fullList = [...testimonials, ...testimonials];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>

      <div className="slider-wrapper">
        <div className="testimonial-track">
          {fullList.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <img src={t.image} alt={t.name} className="profile-img" />

              <p className="testimonial-text">"{t.text}"</p>

              <div className="stars">
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    className={index < t.rating ? "star filled" : "star"}
                  >
                    ★
                  </span>
                ))}
              </div>

              <h4 className="testimonial-name">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;