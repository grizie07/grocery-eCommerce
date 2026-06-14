// import React, { useEffect, useState } from "react";
// import api from "../api/axios";
// import "./ScheduledCarts.css";

// export default function ScheduledCarts() {
//   const [carts, setCarts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchScheduledCarts();
//   }, []);

//   const fetchScheduledCarts = async () => {
//     try {
//       const res = await api.get("/scheduled-carts");
//       setCarts(res.data.carts || []);
//     } catch (err) {
//       setError("Not authenticated");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const pauseCart = async (id) => {
//     await api.patch(`/scheduled-carts/${id}/pause`);
//     fetchScheduledCarts();
//   };

//   const resumeCart = async (id) => {
//     await api.patch(`/scheduled-carts/${id}/resume`);
//     fetchScheduledCarts();
//   };

//   if (loading) return <p>Loading scheduled carts...</p>;

//   return (
//     <div className="orders-page">
//       <h2>Scheduled Carts</h2>

//       {error && <p className="error">{error}</p>}

//       {carts.length === 0 && <p>No scheduled carts</p>}

//       {carts.map((cart) => (
//         <div key={cart._id} className="order-card">
//           {/* HEADER */}
//           <div className="order-header">
//             <div>
//               <strong>Schedule:</strong>{" "}
//               {cart.schedule.frequency.toUpperCase()}
//               <br />
//               <small>
//                 Next run:{" "}
//                 {cart.schedule.nextRunAt
//                   ? new Date(cart.schedule.nextRunAt).toLocaleString()
//                   : "—"}
//               </small>
//             </div>

//             <span
//               className={`status-badge ${
//                 cart.schedule.isPaused ? "cancelled" : "placed"
//               }`}
//             >
//               {cart.schedule.isPaused ? "Paused" : "Active"}
//             </span>
//           </div>

//           <hr />

//           {/* ITEMS */}
//           {cart.items.map((item) => (
//             <div key={item.product._id} className="order-item">
//               <span>
//                 {item.product.name} × {item.quantity}
//               </span>
//               <span>₹{item.priceAtAdd * item.quantity}</span>
//             </div>
//           ))}

//           <hr />

//           {/* ACTIONS */}
//           <div className="order-footer">
//             {cart.schedule.isPaused ? (
//               <button
//                 className="btn-primary"
//                 onClick={() => resumeCart(cart._id)}
//               >
//                 ▶ Resume
//               </button>
//             ) : (
//               <button
//                 className="btn-danger"
//                 onClick={() => pauseCart(cart._id)}
//               >
//                 ⏸ Pause
//               </button>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "./ScheduledCarts.css";

export default function ScheduledCarts() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchScheduledCarts();
  }, []);

  const fetchScheduledCarts = async () => {
    try {
      const res = await api.get("/scheduled-carts");
      setCarts(res.data.carts || []);
    } catch {
      setError("Not authenticated");
    } finally {
      setLoading(false);
    }
  };

  const pauseCart = async (id) => {
    await api.patch(`/scheduled-carts/${id}/pause`);
    fetchScheduledCarts();
  };

  const resumeCart = async (id) => {
    await api.patch(`/scheduled-carts/${id}/resume`);
    fetchScheduledCarts();
  };

  if (loading) {
    return <p className="loading">Loading scheduled carts...</p>;
  }

  return (
    <div className="scheduled-page">
      <h2>Scheduled Carts</h2>

      {error && <p className="error">{error}</p>}
      {carts.length === 0 && <p>No scheduled carts</p>}

      <div className="scheduled-list">
        {carts.map((cart) => {
          // ✅ FILTER OUT BROKEN ITEMS (product === null)
          const validItems = cart.items.filter(
            (item) => item.product
          );

          // ✅ TOTAL ONLY FROM VALID ITEMS
          const total = validItems.reduce(
            (sum, item) => sum + item.priceAtAdd * item.quantity,
            0
          );

          return (
            <div key={cart._id} className="scheduled-card">
              {/* HEADER */}
              <div className="card-header">
                <div>
                  <h4>
                    Schedule: {cart.schedule.frequency.toUpperCase()}
                  </h4>
                  <small>
                    Next run:{" "}
                    {cart.schedule.nextRunAt
                      ? new Date(
                          cart.schedule.nextRunAt
                        ).toLocaleString()
                      : "—"}
                  </small>
                </div>

                <span
                  className={`status ${
                    cart.schedule.isPaused ? "paused" : "active"
                  }`}
                >
                  {cart.schedule.isPaused ? "Paused" : "Active"}
                </span>
              </div>

              {/* ITEMS */}
              <div className="items">
                {validItems.length === 0 ? (
                  <p className="muted-text">
                    All products in this schedule are unavailable
                  </p>
                ) : (
                  validItems.map((item) => (
                    <div
                      key={item.product._id}
                      className="item-row"
                    >
                      <span>
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="price">
                        ₹{item.priceAtAdd * item.quantity}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* FOOTER */}
              <div className="card-footer">
                <div className="total-amount">
                  Total: ₹{total}
                </div>

                {cart.schedule.isPaused ? (
                  <button
                    className="btn resume"
                    onClick={() => resumeCart(cart._id)}
                  >
                    ▶ Resume
                  </button>
                ) : (
                  <button
                    className="btn pause"
                    onClick={() => pauseCart(cart._id)}
                  >
                    ⏸ Pause
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
