import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AddCategory.css";

function AddCategory() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✍️ Handle Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      const file = files[0];
      setFormData({ ...formData, [name]: file });

      // 🖼️ preview
      setPreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // 💾 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      Swal.fire({
        icon: "warning",
        title: "Missing Name",
        text: "Please enter category name",
      });
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("category_image", formData.category_image);

    try {
      setLoading(true);

      await axios.post(
        "http://127.0.0.1:8000/api/categories/add/",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Category Added!",
        text: "Your category has been created",
        timer: 1500,
        showConfirmButton: false,
      });

      // 🔄 reset
      setFormData({
        name: "",
        description: "",
        category_image: null,
      });

      setPreview(null);
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to add category",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-category-wrapper">
      <h2 className="admin-category-title">Add New Category</h2>

      <form className="admin-category-form" onSubmit={handleSubmit}>
        <div className="category-group">
          <label>Category Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter category name"
            required
          />
        </div>

        <div className="category-group">
          <label>Description</label>
          <textarea
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter category description"
            required
          />
        </div>

        <div className="category-group">
          <label>Category Image</label>
          <input
            type="file"
            name="category_image"
            onChange={handleChange}
            accept="image/*"
          />

          {/* 🖼️ PREVIEW */}
          {preview && (
            <div className="category-preview">
              <img src={preview} alt="preview" />
            </div>
          )}
        </div>

        <button
          type="submit"
          className="category-btn"
          disabled={loading}
        >
          {loading ? "Saving..." : "💾 Save Category"}
        </button>
      </form>
    </div>
  );
}

export default AddCategory;