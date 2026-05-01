import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Navbar.css";
import LocationDropdown from "./LocationDropdown";

const animatedTexts = [
  '🔍 Search "bread"',
  '🔍 Search "milk"',
  '🔍 Search "eggs"',
  '🔍 Search "fruits"',
  '🔍 Search "snacks"',
];

const Navbar = () => {
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const [showLocation, setShowLocation] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const [hintIndex, setHintIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const [location, setLocation] = useState(
    localStorage.getItem("location") || "Select Location"
  );

  /* AUTH */
  useEffect(() => {
    const updateAuth = () => {
      const token = localStorage.getItem("token");
      const name = localStorage.getItem("username");

      setIsLoggedIn(!!token);
      setUsername(name || "User");
    };

    updateAuth();
    window.addEventListener("authChanged", updateAuth);
    return () => window.removeEventListener("authChanged", updateAuth);
  }, []);

  /* LOCATION */
  useEffect(() => {
    const updateLocation = () => {
      setLocation(localStorage.getItem("location") || "Select Location");
    };
    window.addEventListener("locationChanged", updateLocation);
    return () => window.removeEventListener("locationChanged", updateLocation);
  }, []);

  /* SEARCH */
  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (query.length < 2) {
        setSuggestions([]);
        setShowSuggestions(false);
        return;
      }

      try {
        const res = await fetch(
          `http://127.0.0.1:8000/api/products/suggestions/?q=${query}`
        );
        const data = await res.json();
        setSuggestions(Array.isArray(data) ? data : []);
        setShowSuggestions(true);
      } catch {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  const performSearch = (text) => {
    if (!text.trim()) return;
    navigate(`/search?q=${encodeURIComponent(text)}`);
    setShowSuggestions(false);
  };

  /* SCROLL */
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      setScrolled(currentScroll > 80);

      if (currentScroll > lastScrollY.current) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* SEARCH ANIMATION */
  useEffect(() => {
    const interval = setInterval(() => {
      setHintIndex((prev) => (prev + 1) % animatedTexts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Enter") {
      if (activeIndex >= 0) {
        performSearch(suggestions[activeIndex].name);
      } else {
        performSearch(query);
      }
    }
  };

  /* ✅ SWEETALERT LOGOUT */
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        window.dispatchEvent(new Event("authChanged"));

        Swal.fire({
          icon: "success",
          title: "Logged out!",
          text: "You have been successfully logged out.",
          timer: 1500,
          showConfirmButton: false,
        });

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    });
  };

  return (
    <>
      <nav
        className={`navbar 
        ${scrolled ? "navbar-fixed" : ""} 
        ${showNavbar ? "nav-show" : "nav-hide"}`}
      >
        <div className="nav-left" onClick={() => navigate("/")}>
          <img src="/apna.png" alt="logo" />
        </div>

        <div className="nav-center">
          <span onClick={() => navigate("/")}>HOME</span>
          <span onClick={() => navigate("/shop")}>SHOP</span>
          <span onClick={() => navigate("/contact")}>CONTACT</span>
          <span onClick={() => navigate("/about")}>ABOUT</span>
        </div>

        <div className="nav-location" onClick={() => setShowLocation(true)}>
          📍 {location}
        </div>

        <div className="nav-right">
          <div className="search-wrapper" ref={searchRef}>
            <input
              type="text"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              onKeyDown={handleKeyDown}
            />

            {!query && !isFocused && (
              <div className="search-animated-text">
                {animatedTexts[hintIndex]}
              </div>
            )}

            {showSuggestions && (
              <div className="amazon-dropdown">
                {suggestions.map((item, index) => (
                  <div
                    key={index}
                    className={`dropdown-item ${
                      index === activeIndex ? "active" : ""
                    }`}
                    onClick={() => performSearch(item.name)}
                  >
                    🔍 {item.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="nav-icons">
            <span onClick={() => navigate("/cart")}>🛍️</span>

            <div className="user-menu">
              <span className="user-name">
                👤 {isLoggedIn ? username : "Login"}
              </span>

              <div className="user-dropdown">
                {isLoggedIn ? (
                  <>
                    <p onClick={() => navigate("/orders")}>📦 Orders</p>
                    <p className="logout" onClick={handleLogout}>
                      Logout
                    </p>
                  </>
                ) : (
                  <p onClick={() => navigate("/login")}>Login</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {showLocation && (
        <LocationDropdown onClose={() => setShowLocation(false)} />
      )}
    </>
  );
};

export default Navbar;