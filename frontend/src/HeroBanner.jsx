import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HeroBanner.css";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1200",
    title: "Fresh Groceries ",
    desc: "Get fruits, vegetables & essentials in minutes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200",
    title: "Healthy & Organic Products",
    desc: "Best quality items at affordable prices",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1200",
    title: "Daily Essentials",
    desc: "Everything you need, delivered instantly",
  },
];

const HeroBanner = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  // 🔄 Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="hero-wrapper">
      {/* TOP BANNER (UNCHANGED) */}
      <div className="hero-image-banner" onClick={() => navigate("/shop")}>
        {/* <img
          src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg"
          alt="banner"
        /> */}
      </div>

      {/* 🔥 PREMIUM SLIDER */}
      <div className="hero-slider premium">
        <img src={slides[current].image} alt="slide" />

        {/* TEXT OVERLAY */}
        <div className="overlay">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].desc}</p>
          <button onClick={() => navigate("/shop")}>Shop Now</button>
        </div>

        {/* DOTS */}
        <div className="slider-dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={current === index ? "dot active" : "dot"}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
