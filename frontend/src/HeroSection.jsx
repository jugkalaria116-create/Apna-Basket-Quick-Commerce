import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HeroBanner.css";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=1200",
    title: "Turn Ideas Into Great Products!",
    desc: "Shop groceries, essentials and more at lightning speed.",
  },
  {
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200",
    title: "Fresh & Organic Items",
    desc: "Healthy lifestyle starts with fresh food.",
  },
  {
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1200",
    title: "Daily Essentials Delivered",
    desc: "Everything you need in minutes.",
  },
];

const HeroBanner = () => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="hero-wrapper">
      {/* TOP BANNER (UNCHANGED) */}
      <div className="hero-image-banner" onClick={() => navigate("/shop")}>
        <img
          src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg"
          alt="banner"
        />
      </div>

      {/* 🔥 STACKED SLIDER */}
      <div className="stacked-slider">
        <button className="arrow left" onClick={prev}>❮</button>

        <div className="cards">
          {slides.map((slide, index) => {
            let position = index - current;

            if (position < 0) position += slides.length;

            return (
              <div
                key={index}
                className={`card ${position === 0 ? "active" : ""}`}
                style={{
                  transform: `translateX(${position * 60}px) scale(${position === 0 ? 1 : 0.9})`,
                  zIndex: slides.length - position,
                }}
              >
                <img src={slide.image} alt="slide" />

                {position === 0 && (
                  <div className="card-overlay">
                    <h2>{slide.title}</h2>
                    <p>{slide.desc}</p>
                    <button onClick={() => navigate("/shop")}>
                      Let's Get Started
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button className="arrow right" onClick={next}>❯</button>
      </div>
    </div>
  );
};

export default HeroBanner;