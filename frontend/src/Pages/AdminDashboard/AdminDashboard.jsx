import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import AdminStats from "./AdminStats";

import User from "./User";
import Orders from "./ManageOrders";
import AddProduct from "./AddProduct";
import ManageProduct from "./ManageProduct";
import AddCategory from "./AddCategory";
import ManageCategory from "./ManageCategory";
import AddOrders from "./AddOrders";
import AdminContact from "./AdminContact";

import "./AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <AdminSidebar />

      {/* MAIN */}
      <div className="admin-main">

        {/* TOPBAR */}
        <AdminTopbar />

        {/* CONTENT */}
        <div className="admin-content">
          <Routes>

            {/* DASHBOARD */}
            <Route index element={<AdminStats />} />

            {/* PRODUCT */}
            <Route path="add-product" element={<AddProduct />} />
            <Route path="manage-product" element={<ManageProduct />} />

            {/* CATEGORY */}
            <Route path="add-category" element={<AddCategory />} />
            <Route path="manage-category" element={<ManageCategory />} />

            {/* ORDERS */}
            <Route path="orders" element={<Orders />} />
            <Route path="add-order" element={<AddOrders />} />

            {/* USERS */}
            <Route path="user" element={<User />} />

            {/* CONTACT */}
            <Route path="contact" element={<AdminContact />} />

            {/* FALLBACK */}
            <Route path="*" element={<AdminStats />} />

          </Routes>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;