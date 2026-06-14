import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import ScheduledCarts from "./pages/ScheduledCarts";
import ManageAddresses from "./pages/ManageAddresses";

import SellerProducts from "./pages/SellerProducts";
import SellerDashboard from "./pages/SellerDashboard";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import SellerProtectedRoute from "./components/SellerProtectedRoute";
import {Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= BUYER ================= */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Navbar />
              <Products />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Navbar />
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Navbar />
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Navbar />
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/scheduled"
          element={
            <ProtectedRoute>
              <Navbar />
              <ScheduledCarts />
            </ProtectedRoute>
          }
        />

        {/* ======== MANAGE ADDRESSES (CORPORATE FLOW) ======== */}
        <Route
          path="/addresses"
          element={
            <ProtectedRoute>
              <Navbar />
              <ManageAddresses />
            </ProtectedRoute>
          }
        />

        {/* ================= SELLER ================= */}
        <Route path="/seller" element={<Navigate to="/seller/products" />} />

        <Route
          path="/seller/products"
          element={
            <SellerProtectedRoute>
              <Navbar />
              <SellerProducts />
            </SellerProtectedRoute>
          }
        />

        <Route
          path="/seller/dashboard"
          element={
            <SellerProtectedRoute>
              <Navbar />
              <SellerDashboard />
            </SellerProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
