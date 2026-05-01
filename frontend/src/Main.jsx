import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Main.css";

const Main = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/categories/");

        if (!res.ok) throw new Error();

        const data = await res.json();
        setCategories(data);
      } catch {
        setError("Unable to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return <h2 className="loading-text">Loading categories...</h2>;
  }

  if (error) {
    return <h2 className="error-text">{error}</h2>;
  }

  return (
    <section className="main-wrapper">
      <div className="section-header">
        <h2 className="section-title">Shop by Categories</h2>
      </div>

      <div className="category-grid">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="category-card"
            onClick={() => navigate(`/shop?category=${cat.id}`)} // ✅ FIXED
          >
            <img src={cat.category_image} alt={cat.name} loading="lazy" />

            <p>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Main;
