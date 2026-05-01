import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import "./Shop.css";

const BASE_URL = "http://127.0.0.1:8000";
const ITEMS_PER_PAGE = 25;

const Shop = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const categoryId = params.get("category");

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [addedId, setAddedId] = useState(null);

  // ✅ FIXED PRICE STATE
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });
  const [maxLimit, setMaxLimit] = useState(0);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // 🔄 FETCH PRODUCTS
  useEffect(() => {
    let url = `${BASE_URL}/api/products/`;
    if (categoryId) url += `?category=${categoryId}`;

    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setProducts(list);

        // 🔥 Categories
        const uniqueCategories = [
          ...new Set(
            list.map((p) => {
              if (typeof p.category === "string") return p.category.trim();
              if (typeof p.category === "object")
                return p.category?.name?.trim();
              return "";
            })
          ),
        ].filter(Boolean);

        setCategories(uniqueCategories);

        // ✅ FIX PRICE RANGE
        const prices = list.map((p) => Number(p.price));
        const max = Math.max(...prices, 2000);

        setMaxLimit(max);
        setPriceRange({ min: 0, max: max });

        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [categoryId]);

  // 🔥 CATEGORY HELPER
  const getCategoryName = (product) => {
    if (!product.category) return "";

    if (typeof product.category === "string")
      return product.category.toLowerCase().trim();

    if (typeof product.category === "object")
      return (product.category.name || "").toLowerCase().trim();

    return "";
  };

  // 🔥 FILTER
  const filteredProducts = products
    .filter((p) => {
      const cat = getCategoryName(p);
      const price = Number(p.price);

      if (selectedCategory && cat !== selectedCategory.toLowerCase())
        return false;

      if (inStockOnly && p.stock === 0) return false;

      if (price < priceRange.min || price > priceRange.max) return false;

      return true;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  // 📄 PAGINATION
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // 🛒 ADD TO CART
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));

    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1000);

    Swal.fire({
      icon: "success",
      title: "Added 🛒",
      timer: 1000,
      showConfirmButton: false,
      toast: true,
      position: "top-end",
    });
  };

  const getImageUrl = (image) => {
    if (!image) return "https://via.placeholder.com/150";
    if (image.startsWith("http")) return image;
    if (!image.startsWith("/")) return `${BASE_URL}/${image}`;
    return `${BASE_URL}${image}`;
  };

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="shop-layout">

      {/* ===== SIDEBAR ===== */}
      <div className="sidebar">
        <h3>Filters</h3>

        {/* SORT */}
        <div className="filter-section">
          <h4>Sort by Price</h4>
          <label>
            <input
              type="radio"
              checked={sort === "low"}
              onChange={() => setSort("low")}
            />
            Low → High
          </label>
          <label>
            <input
              type="radio"
              checked={sort === "high"}
              onChange={() => setSort("high")}
            />
            High → Low
          </label>
        </div>

        {/* CATEGORY */}
        <div className="filter-section">
          <h4>Category</h4>

          <label>
            <input
              type="radio"
              checked={selectedCategory === ""}
              onChange={() => setSelectedCategory("")}
            />
            All
          </label>

          {categories.map((cat, index) => (
            <label key={index}>
              <input
                type="radio"
                checked={selectedCategory === cat}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === cat ? "" : cat
                  )
                }
                readOnly
              />
              {cat}
            </label>
          ))}
        </div>

        {/* ✅ PRICE RANGE FIXED */}
        <div className="filter-section">
          <h4>Price Range</h4>

          <input
            type="range"
            min="0"
            max={maxLimit}
            value={priceRange.min}
            onChange={(e) =>
              setPriceRange({
                ...priceRange,
                min: Number(e.target.value),
              })
            }
          />

          <input
            type="range"
            min="0"
            max={maxLimit}
            value={priceRange.max}
            onChange={(e) =>
              setPriceRange({
                ...priceRange,
                max: Number(e.target.value),
              })
            }
          />

          <p>
            ₹{priceRange.min} - ₹{priceRange.max}
          </p>
        </div>

        {/* STOCK */}
        <div className="filter-section">
          <h4>Availability</h4>
          <label>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In Stock Only
          </label>
        </div>

        {/* CLEAR */}
        <button
          className="clear-btn"
          onClick={() => {
            setSort("");
            setSelectedCategory("");
            setInStockOnly(false);
            setPriceRange({ min: 0, max: maxLimit });
          }}
        >
          Clear Filters
        </button>
      </div>

      {/* ===== PRODUCTS ===== */}
      <div className="shop-page">
        <h2 className="shop-title">Products</h2>

        <div className="product-grid">
          {currentProducts.length === 0 ? (
            <p>No products found</p>
          ) : (
            currentProducts.map((product, index) => (
              <div
                className="product-card fade-in"
                key={product.id}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <img src={getImageUrl(product.image)} alt="" />
                <h4>{product.name}</h4>
                <p className="price">₹{product.price}</p>

                <button
                  className={`add-btn ${
                    addedId === product.id ? "added" : ""
                  }`}
                  onClick={() => addToCart(product)}
                >
                  {addedId === product.id ? "✓ Added" : "+ Add"}
                </button>
              </div>
            ))
          )}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              ← Prev
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;