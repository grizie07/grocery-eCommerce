import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get("/orders/seller-orders");
      setOrders(res.data.orders || []);
    } catch (err) {
      setError("Failed to load seller orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, deliveryStatus) => {
    try {
      await api.patch(`/orders/${orderId}/delivery-status`, {
        deliveryStatus,
      });
      fetchOrders();
    } catch {
      alert("Unable to update order status");
    }
  };

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="seller-orders-page">
      <h2>Incoming Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          {/* HEADER */}
          <div className="order-header">
            <strong>ORD-{order._id.slice(-6)}</strong>
            <span className={`badge ${order.orderStatus}`}>
              {order.orderStatus.replaceAll("_", " ")}
            </span>
          </div>

          <p>
            <strong>Customer:</strong> {order.buyer?.name}
          </p>
          <p>
            <strong>Date:</strong>{" "}
            {new Date(order.createdAt).toLocaleDateString()}
          </p>

          <hr />

          {/* ITEMS */}
          {order.items.map((item) => (
            <div key={item.product?._id} className="order-item">
              <span>
                {item.product?.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <hr />

          <div className="order-footer">
            <strong>Total: ₹{order.totalAmount}</strong>

            {order.orderStatus === "placed" && (
              <button
                className="btn purple"
                onClick={() => updateStatus(order._id, "packed")}
              >
                📦 Mark Packed
              </button>
            )}

            {order.orderStatus === "packed" && (
              <button
                className="btn orange"
                onClick={() =>
                  updateStatus(order._id, "out_for_delivery")
                }
              >
                🚚 Out for Delivery
              </button>
            )}

            {order.orderStatus === "out_for_delivery" && (
              <button
                className="btn green"
                onClick={() => updateStatus(order._id, "delivered")}
              >
                ✅ Mark Delivered
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
