import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { FiBox, FiCheckCircle, FiXCircle } from "react-icons/fi";
import { Toaster, toast } from "react-hot-toast";
import "./SellerDashboard.css";

export default function SellerDashboard() {
  /* ---------------- STATE ---------------- */
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    inStock: 0,
    outStock: 0,
  });

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "Vegetables",
    image: "",
    description: "",
  });

  /* ---------------- FETCH DATA ---------------- */
  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/seller-orders");
      setOrders(res.data.orders || []);
    } catch {
      toast.error("Failed to load seller orders");
    }
  };

  const fetchStats = async () => {
    try {
      const res = await api.get("/products");
      const products = res.data.products || [];

      setStats({
        total: products.length,
        inStock: products.filter((p) => p.stock > 0).length,
        outStock: products.filter((p) => p.stock === 0).length,
      });
    } catch {
      toast.error("Failed to load product stats");
    }
  };

  /* ---------------- CREATE PRODUCT ---------------- */
  const createProduct = async () => {
    if (!form.name || !form.price || !form.category || !form.image) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });

      toast.success("Product added successfully");

      setForm({
        name: "",
        price: "",
        stock: "",
        category: "Vegetables",
        image: "",
        description: "",
      });

      fetchStats();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to create product"
      );
    }
  };

  /* ---------------- UPDATE ORDER STATUS ---------------- */
  const updateStatus = async (orderId, status) => {
    try {
      await api.patch(`/orders/${orderId}/delivery-status`, {
        deliveryStatus: status,
      });
      fetchOrders();
    } catch {
      toast.error("Failed to update order status");
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="seller-dashboard">
      {/* 🔥 REQUIRED FOR TOASTS */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2500,
          style: {
            borderRadius: "10px",
            background: "#111827",
            color: "#fff",
          },
          success: {
            iconTheme: {
              primary: "#16a34a",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#dc2626",
              secondary: "#fff",
            },
          },
        }}
      />

      <h2>Seller Dashboard</h2>

      {/* ================= TOP GRID ================= */}
      <div className="top-grid">
        {/* CREATE PRODUCT */}
        <div className="card">
          <h3>Create New Product</h3>

          <input
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          >
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Dairy">Dairy</option>
            <option value="Snacks">Snacks</option>
            <option value="Beverages">Beverages</option>
            <option value="Household">Household</option>
          </select>

          <input
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <input
            type="text"
            placeholder="Image URL (https://...)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <textarea
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button className="primary" onClick={createProduct}>
            Create Product
          </button>
        </div>

        {/* MY PRODUCTS STATS */}
        <div className="card">
          <h3>My Products</h3>

          <div className="stat">
            <FiBox className="stat-icon" />
            <span>Total Products</span>
            <b>{stats.total}</b>
          </div>

          <div className="stat">
            <FiCheckCircle className="stat-icon green" />
            <span>In Stock</span>
            <b>{stats.inStock}</b>
          </div>

          <div className="stat">
            <FiXCircle className="stat-icon red" />
            <span>Out of Stock</span>
            <b>{stats.outStock}</b>
          </div>
        </div>
      </div>

      {/* ================= ORDERS ================= */}
      <h3 className="section">Incoming Orders</h3>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((o) => (
        <div key={o._id} className="order-card">
          <div className="row">
            <b>ORD-{o._id.slice(-4)}</b>
            <span className={`badge ${o.orderStatus}`}>
              {o.orderStatus.replaceAll("_", " ")}
            </span>
          </div>

          <p>Customer: {o.buyer?.name}</p>
          <p>{new Date(o.createdAt).toDateString()}</p>

          {o.items.map((i) => (
            <p key={i.product._id}>
              {i.product.name} × {i.quantity}
            </p>
          ))}

          <div className="row">
            <b>₹{o.totalAmount}</b>

            {o.orderStatus === "placed" && (
              <button onClick={() => updateStatus(o._id, "packed")}>
                Mark Packed
              </button>
            )}

            {o.orderStatus === "packed" && (
              <button
                className="warn"
                onClick={() =>
                  updateStatus(o._id, "out_for_delivery")
                }
              >
                Out for Delivery
              </button>
            )}

            {o.orderStatus === "out_for_delivery" && (
              <button
                className="success"
                onClick={() =>
                  updateStatus(o._id, "delivered")
                }
              >
                Mark Delivered
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
