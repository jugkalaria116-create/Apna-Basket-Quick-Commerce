import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./ManageProduct.css";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  // ✅ PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/products/");
      setProducts(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/categories/");
      setCategories(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  // ✏️ EDIT START
  const startEdit = (product) => {
    setEditId(product.id);
    setEditData({
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category?.id || product.category,
      image: null,
    });
  };

  // ✏️ INPUT CHANGE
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
      let data = editData;

      if (editData.image) {
        data = new FormData();
        Object.keys(editData).forEach((key) => {
          data.append(key, editData[key]);
        });
      }

      await axios.put(
        `http://127.0.0.1:8000/api/products/${editId}/`,
        data
      );

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Product updated successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      setEditId(null);
      fetchProducts();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Update failed",
      });
    }
  };

  // ❌ DELETE (SweetAlert confirm)
  const deleteProduct = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This product will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/products/${id}/`
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Product has been deleted",
        timer: 1500,
        showConfirmButton: false,
      });

      fetchProducts();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Delete failed",
      });
    }
  };

  // 🔥 PAGINATION
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  return (
    <div className="manage-product-page">

      {/* TOP BAR */}
      <div className="top-bar">
        <h2 className="page-title">Manage Products</h2>

        <div className="records-select">
          <label>Show:</label>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="6" className="empty">Loading...</td>
              </tr>
            )}

            {!loading && currentProducts.length === 0 && (
              <tr>
                <td colSpan="6" className="empty">No products found</td>
              </tr>
            )}

            {currentProducts.map((product, index) => (
              <tr key={product.id}>
                <td>{indexOfFirst + index + 1}</td>

                {editId === product.id ? (
                  <>
                    <td>
                      <input
                        name="name"
                        value={editData.name}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <select
                        name="category"
                        value={editData.category}
                        onChange={handleChange}
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <input
                        name="stock"
                        value={editData.stock}
                        onChange={handleChange}
                      />
                    </td>

                    <td>
                      <input
                        name="price"
                        value={editData.price}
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
                    <td>{product.name}</td>
                    <td>{product.category_name}</td>
                    <td>{product.stock}</td>
                    <td>₹{product.price}</td>

                    <td>
                      <button
                        className="btn-edit"
                        onClick={() => startEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => deleteProduct(product.id)}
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

      {/* PAGINATION */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ManageProducts;