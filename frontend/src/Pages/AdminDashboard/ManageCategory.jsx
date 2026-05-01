import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./ManageCategory.css";

function ManageCategory() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchCategories();
  }, []);

  // 📥 FETCH
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/categories/");
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories", error);
    } finally {
      setLoading(false);
    }
  };

  // ✏️ START EDIT
  const startEdit = (cat) => {
    setEditId(cat.id);
    setEditData({
      name: cat.name,
      description: cat.description,
      category_image: null,
    });
  };

  // ✍️ HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setEditData({
      ...editData,
      [name]: files ? files[0] : value,
    });
  };

  // 💾 SAVE EDIT (SweetAlert)
  const saveEdit = async () => {
    try {
      let data;

      if (editData.category_image) {
        data = new FormData();
        Object.keys(editData).forEach((key) => {
          data.append(key, editData[key]);
        });
      } else {
        data = editData;
      }

      await axios.put(
        `http://127.0.0.1:8000/api/categories/${editId}/`,
        data,
        {
          headers: editData.category_image
            ? { "Content-Type": "multipart/form-data" }
            : { "Content-Type": "application/json" },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Category updated successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      setEditId(null);
      setEditData({});
      fetchCategories();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Update failed",
      });
    }
  };

  // ❌ DELETE (SweetAlert confirm)
  const deleteCategory = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This category will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/categories/${id}/`
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Category has been deleted",
        timer: 1500,
        showConfirmButton: false,
      });

      fetchCategories();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Delete failed",
      });
    }
  };

  return (
    <div className="manage-category">
      <h2>Manage Categories</h2>

      <div className="category-table-wrapper">
        <table className="category-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="4" className="empty">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && categories.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">
                  No categories found
                </td>
              </tr>
            )}

            {categories.map((cat, index) => (
              <tr key={cat.id}>
                <td>{index + 1}</td>

                {editId === cat.id ? (
                  <>
                    <td>
                      <input
                        name="name"
                        value={editData.name}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <input
                        name="description"
                        value={editData.description}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <button className="btn-save" onClick={saveEdit}>
                        Save
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => setEditId(null)}
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{cat.name}</td>
                    <td>{cat.description}</td>

                    <td>
                      <button
                        className="edit"
                        onClick={() => startEdit(cat)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete"
                        onClick={() => deleteCategory(cat.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageCategory;