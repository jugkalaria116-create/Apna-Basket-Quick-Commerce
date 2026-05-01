import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./Navbar";
import HeroBanner from "./HeroBanner";
import Main from "./Main";
import Footer from "./Footer";
import ChatBot from "./Components/ChatBot";
import Testimonials from "./Components/Testimonials";

// Pages
import AboutUs from "./Pages/AboutUs";
import ContactUs from "./Pages/ContactUs";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import ForgotPassword from "./Pages/ForgotPassword";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";
import Search from "./Pages/Search";
import Shop from "./Pages/Shop";
import ShippingPolicy from "./Pages/ShippingPolicy";
import RefundPolicy from "./Pages/RefundPolicy";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import DeliveryInfo from "./Pages/DeliveryInfo";
import TermsAndConditions from "./Pages/TermsAndConditions";
import Checkout from "./Pages/Checkout";
import Orders from "./Pages/Dashboard/Orders";
import ResetPassword from "./Pages/ResetPassword";

// Dashboard
import ClientDashboard from "./Pages/Dashboard/ClientDashboard";
import AdminDashboard from "./Pages/AdminDashboard/AdminDashboard";
import AdminContact from "./Pages/AdminDashboard/AdminContact";

// 🔐 NEW (IMPORTANT)
import AdminRoute from "./Pages/AdminDashboard/AdminRoute";

function Layout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {/* NAVBAR (HIDDEN IN ADMIN PANEL) */}
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* AUTH */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/orders" element={<Orders />} />

        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <HeroBanner />
              <Main />
              <Testimonials />
            </>
          }
        />

        {/* SHOP */}
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:categoryId" element={<Shop />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* SEARCH */}
        <Route path="/search" element={<Search />} />

        {/* USER */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* INFO */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

        {/* POLICIES */}
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/delivery-info" element={<DeliveryInfo />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

        {/* 🔒 ADMIN (PROTECTED) */}
        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* (OPTIONAL) If you still need this separately */}
        <Route
          path="/admin/contact-us"
          element={
            <AdminRoute>
              <AdminContact />
            </AdminRoute>
          }
        />

        {/* CLIENT DASHBOARD */}
        <Route path="/dashboard/*" element={<ClientDashboard />} />
      </Routes>

      {/* FOOTER + CHATBOT (HIDDEN IN ADMIN) */}
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <ChatBot />}
    </>
  );
}

function App() {
  // LOAD SAVED UI SETTINGS
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("uiSettings"));

    if (saved) {
      document.body.className = `${saved.theme || "light"} font-${
        saved.fontSize || "medium"
      } density-${saved.density || "comfortable"}`;
    } else {
      document.body.className = "light font-medium density-comfortable";
    }
  }, []);

  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;