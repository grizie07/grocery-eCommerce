// import React, { useEffect, useState } from "react";
// import api from "../api/axios";
// import "./Orders.css";

// export default function Orders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // 🔔 modal state
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [selectedOrderId, setSelectedOrderId] = useState(null);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const res = await api.get("/orders/my-orders");
//       setOrders(res.data.orders || []);
//     } catch {
//       setError("Failed to load orders");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const openCancelModal = (orderId) => {
//     setSelectedOrderId(orderId);
//     setShowConfirm(true);
//   };

//   const closeCancelModal = () => {
//     setSelectedOrderId(null);
//     setShowConfirm(false);
//   };

//   const confirmCancel = async () => {
//     try {
//       await api.patch(`/orders/${selectedOrderId}/cancel`);
//       closeCancelModal();
//       fetchOrders();
//     } catch {
//       alert("Unable to cancel order");
//     }
//   };

//   if (loading) return <p className="loading">Loading orders...</p>;
//   if (error) return <p className="error">{error}</p>;

//   return (
//     <div className="orders-wrapper">
//       <h2 className="page-title">My Orders</h2>

//       {orders.map((order) => (
//         <div key={order._id} className="order-card">
//           <div className="order-header">
//             <div>
//               <strong>ORD-{order._id.slice(-6).toUpperCase()}</strong>
//               <p className="date">
//                 Ordered on {new Date(order.createdAt).toLocaleDateString()}
//               </p>
//             </div>

//             <span className={`status ${order.orderStatus}`}>
//               {order.orderStatus.replaceAll("_", " ")}
//             </span>
//           </div>

//           <div className="items">
//             {order.items.map((item) => (
//               <div key={item.product?._id} className="item-row">
//                 <div className="item-left">
//                   {item.product?.image && (
//                     <img src={item.product.image} alt={item.product.name} />
//                   )}
//                   <div>
//                     <strong>{item.product?.name}</strong>
//                     <p>Qty: {item.quantity}</p>
//                   </div>
//                 </div>

//                 <strong>₹{item.price * item.quantity}</strong>
//               </div>
//             ))}
//           </div>

//           <div className="order-footer">
//             <strong>Total: ₹{order.totalAmount}</strong>

//             {order.orderStatus === "placed" && (
//               <button
//                 className="cancel-btn"
//                 onClick={() => openCancelModal(order._id)}
//               >
//                 ✕ Cancel Order
//               </button>
//             )}
//           </div>
//         </div>
//       ))}

//       {/* ✅ CUSTOM CONFIRM MODAL */}
//       {showConfirm && (
//         <div className="modal-overlay">
//           <div className="modal-box">
//             <h3>Cancel this order?</h3>
//             <p>This action cannot be undone.</p>

//             <div className="modal-actions">
//               <button className="btn-secondary" onClick={closeCancelModal}>
//                 No
//               </button>
//               <button className="btn-primary" onClick={confirmCancel}>
//                 Yes, Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // modal
  const [showModal, setShowModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // toast
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/my-orders");
      setOrders(res.data.orders || []);
    } catch {
      showToast("Failed to load orders", "error");
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const openCancelModal = (id) => {
    setSelectedOrderId(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOrderId(null);
  };

  const confirmCancel = async () => {
    try {
      await api.patch(`/orders/${selectedOrderId}/cancel`);
      closeModal();
      fetchOrders();
      showToast("Order cancelled successfully", "success");
    } catch {
      closeModal();
      showToast("Unable to cancel order", "error");
    }
  };

  if (loading) return <p className="loading">Loading orders...</p>;

  return (
    <div className="orders-wrapper">
      <h2 className="page-title">My Orders</h2>

      {orders.map((order) => (
        <div key={order._id} className="order-card green-accent">
          <div className="order-header">
            <div>
              <strong>ORD-{order._id.slice(-6).toUpperCase()}</strong>
              <p className="date">
                Ordered on {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            <span className={`status ${order.orderStatus}`}>
              {order.orderStatus.replaceAll("_", " ")}
            </span>
          </div>

          {order.items.map((item) => (
            <div key={item.product?._id} className="item-row">
              <div className="item-left">
                {item.product?.image && (
                  <img src={item.product.image} alt={item.product.name} />
                )}
                <div>
                  <strong>{item.product?.name}</strong>
                  <p>Qty: {item.quantity}</p>
                </div>
              </div>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="order-footer">
            <strong>Total: ₹{order.totalAmount}</strong>

            {order.orderStatus === "placed" && (
              <button
                className="cancel-btn"
                onClick={() => openCancelModal(order._id)}
              >
                ✕ Cancel Order
              </button>
            )}
          </div>
        </div>
      ))}

      {/* ✅ ANIMATED MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal animated">
            <h3>Cancel this order?</h3>
            <p>This action cannot be undone.</p>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={closeModal}>
                No
              </button>
              <button className="btn-primary" onClick={confirmCancel}>
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ TOAST */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
