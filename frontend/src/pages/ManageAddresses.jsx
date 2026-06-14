import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./ManageAddresses.css";

export default function ManageAddresses() {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({
    fullAddress: "",
    city: "",
    pincode: "",
    phone: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAddresses();
  }, []);

  /* ================= FETCH ADDRESSES ================= */
  const fetchAddresses = async () => {
    try {
      const res = await api.get("/users/addresses");
      setAddresses(res.data.addresses || []);
    } catch {
      setError("Failed to load addresses");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FORM HANDLING ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      fullAddress: "",
      city: "",
      pincode: "",
      phone: "",
    });
    setEditingId(null);
  };

  /* ================= ADD / UPDATE ================= */
  const handleSave = async () => {
    try {
      if (!form.fullAddress || !form.city || !form.pincode || !form.phone) {
        setError("All fields are required");
        return;
      }

      if (editingId) {
        await api.put(`/users/addresses/${editingId}`, form);
      } else {
        await api.post("/users/addresses", form);
      }

      // 🔁 REFRESH LIST IMMEDIATELY
      await fetchAddresses();

      resetForm();
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Action failed");
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (addr) => {
    setEditingId(addr._id);
    setForm({
      fullAddress: addr.fullAddress,
      city: addr.city,
      pincode: addr.pincode,
      phone: addr.phone,
    });
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this address?")) return;

    try {
      await api.delete(`/users/addresses/${id}`);
      await fetchAddresses();
    } catch {
      setError("Failed to delete address");
    }
  };

  return (
    <div className="manage-addresses">
      <h2>Manage Addresses</h2>

      {error && <p className="error">{error}</p>}

      {/* ================= ADDRESS LIST ================= */}
      {loading ? (
        <p>Loading addresses...</p>
      ) : (
        <div className="address-grid">
          {addresses.length === 0 && (
            <p className="muted-text">No saved addresses</p>
          )}

          {addresses.map((addr) => (
            <div key={addr._id} className="address-card">
              <h4>{addr.fullAddress}</h4>
              <p>
                {addr.city} - {addr.pincode}
              </p>
              <p>📞 {addr.phone}</p>

              <div className="address-actions">
                <button onClick={() => handleEdit(addr)}>✏️ Edit</button>
                <button onClick={() => handleDelete(addr._id)}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= ADD / EDIT FORM ================= */}
      {(addresses.length < 4 || editingId) && (
        <div className="address-form">
          <h3>{editingId ? "Edit Address" : "Add New Address"}</h3>

          <input
            name="fullAddress"
            placeholder="Full Address"
            value={form.fullAddress}
            onChange={handleChange}
          />
          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />
          <input
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />

          <div className="form-actions">
            <button className="save-btn" onClick={handleSave}>
              {editingId ? "Update Address" : "Add Address"}
            </button>

            {editingId && (
              <button className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </div>
      )}

      {addresses.length >= 4 && !editingId && (
        <p className="limit-text">Maximum 4 addresses allowed</p>
      )}

      <button className="back-btn" onClick={() => navigate("/checkout")}>
        ← Back to Checkout
      </button>
    </div>
  );
}
