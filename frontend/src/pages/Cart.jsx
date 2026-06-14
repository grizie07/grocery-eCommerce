
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import "./Cart.css";

// export default function Cart() {
//   const navigate = useNavigate();

//   const [cart, setCart] = useState({ items: [] });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const fetchCart = async () => {
//     try {
//       const res = await api.get("/cart");
//       setCart(res.data.cart || { items: [] });
//     } catch {
//       setError("Not authenticated");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateQty = async (productId, action) => {
//     await api.patch(`/cart/quantity/${productId}`, { action });
//     fetchCart();
//   };

//   const toggleSelect = async (productId) => {
//     await api.patch(`/cart/select/${productId}`);
//     fetchCart();
//   };

//   const removeItem = async (productId) => {
//     await api.delete(`/cart/remove/${productId}`);
//     fetchCart();
//   };

//   const selectedItems = cart.items.filter((i) => i.selected);
//   const total = selectedItems.reduce(
//     (sum, i) => sum + i.priceAtAdd * i.quantity,
//     0
//   );

//   if (loading) return <p className="loading">Loading cart…</p>;

//   return (
//     <div className="cart-page">
//       <h2>Shopping Cart</h2>

//       {error && <p className="error">{error}</p>}

//       <div className="cart-layout">
//         {/* LEFT */}
//         <div className="cart-items">
//           {cart.items.length === 0 && <p>Your cart is empty</p>}

//           {cart.items.map((item) => (
//             <div key={item.product._id} className="cart-card">
//               <div className="left-accent" />

//               <button
//                 className={`select-btn ${item.selected ? "active" : ""}`}
//                 onClick={() => toggleSelect(item.product._id)}
//               >
//                 ✓
//               </button>

//               <img
//                 src={item.product.image}
//                 alt={item.product.name}
//                 className="cart-img"
//               />

//               <div className="cart-info">
//                 <h4>{item.product.name}</h4>
//                 <p className="price">₹{item.priceAtAdd}</p>

//                 <div className="qty-controls">
//                   <button onClick={() => updateQty(item.product._id, "dec")}>−</button>
//                   <span>{item.quantity}</span>
//                   <button onClick={() => updateQty(item.product._id, "inc")}>+</button>
//                 </div>
//               </div>

//               <button
//                 className="delete-btn"
//                 onClick={() => removeItem(item.product._id)}
//                 title="Remove item"
//               >
//                 🗑
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT */}
//         <div className="order-summary">
//           <h3>Order Summary</h3>

//           <div className="summary-row">
//             <span>Selected Items</span>
//             <span>{selectedItems.length}</span>
//           </div>

//           <div className="summary-row total">
//             <span>Total</span>
//             <span>₹{total}</span>
//           </div>

//           <button
//             className="checkout-btn"
//             disabled={selectedItems.length === 0}
//             onClick={() => navigate("/checkout")}
//           >
//             Proceed to Checkout
//           </button>

//           <div className="schedule-box">
//             <h4>Scheduled Cart</h4>
//             <label><input type="radio" /> Weekly</label>
//             <label><input type="radio" /> Fortnightly</label>
//             <label><input type="radio" /> Monthly</label>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Cart.css";

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [schedule, setSchedule] = useState(null); // 🔹 deselected initially

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      setCart(res.data.cart || { items: [] });
    } catch {
      setError("Not authenticated");
    } finally {
      setLoading(false);
    }
  };

  const updateQty = async (productId, action) => {
    await api.patch(`/cart/quantity/${productId}`, { action });
    fetchCart();
  };

  const toggleSelect = async (productId) => {
    await api.patch(`/cart/select/${productId}`);
    fetchCart();
  };

  const removeItem = async (productId) => {
    await api.delete(`/cart/remove/${productId}`);
    fetchCart();
  };

  const selectedItems = cart.items.filter((i) => i.selected);

  const total = selectedItems.reduce(
    (sum, i) => sum + i.priceAtAdd * i.quantity,
    0
  );

  if (loading) return <p className="loading">Loading cart…</p>;

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      {error && <p className="error">{error}</p>}

      <div className="cart-layout">
        {/* LEFT */}
        <div className="cart-items">
          {cart.items.length === 0 && <p>Your cart is empty</p>}

          {cart.items.map((item) => (
            <div key={item.product._id} className="cart-card">
              <div className="left-accent" />

              <button
                className={`select-btn ${item.selected ? "active" : ""}`}
                onClick={() => toggleSelect(item.product._id)}
              >
                ✓
              </button>

              <img
                src={item.product.image}
                alt={item.product.name}
                className="cart-img"
              />

              <div className="cart-info">
                <h4>{item.product.name}</h4>
                <p className="price">₹{item.priceAtAdd}</p>

                <div className="qty-controls">
                  <button onClick={() => updateQty(item.product._id, "dec")}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item.product._id, "inc")}>+</button>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => removeItem(item.product._id)}
                title="Remove item"
              >
                🗑
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="order-summary">
          <h3>Order Summary</h3>

          {/* BILL BREAKDOWN */}
          {selectedItems.map((item) => (
            <div key={item.product._id} className="bill-row">
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <span>
                ₹{item.priceAtAdd * item.quantity}
              </span>
            </div>
          ))}

          <div className="summary-divider" />

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button
            className="checkout-btn"
            disabled={selectedItems.length === 0}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

          {/* <div className="schedule-box">
            <h4>Scheduled Cart</h4>

            <label>
              <input
                type="radio"
                checked={schedule === "weekly"}
                onChange={() => setSchedule("weekly")}
              />
              Weekly
            </label>

            <label>
              <input
                type="radio"
                checked={schedule === "fortnightly"}
                onChange={() => setSchedule("fortnightly")}
              />
              Fortnightly
            </label>

            <label>
              <input
                type="radio"
                checked={schedule === "monthly"}
                onChange={() => setSchedule("monthly")}
              />
              Monthly
            </label>
          </div> */}
          <div className="schedule-box">
  <h4>Scheduled Cart</h4>

  <label>
    <input
      type="radio"
      checked={schedule === "weekly"}
      onClick={() =>
        setSchedule((prev) => (prev === "weekly" ? null : "weekly"))
      }
      readOnly
    />
    Weekly
  </label>

  <label>
    <input
      type="radio"
      checked={schedule === "fortnightly"}
      onClick={() =>
        setSchedule((prev) =>
          prev === "fortnightly" ? null : "fortnightly"
        )
      }
      readOnly
    />
    Fortnightly
  </label>

  <label>
    <input
      type="radio"
      checked={schedule === "monthly"}
      onClick={() =>
        setSchedule((prev) => (prev === "monthly" ? null : "monthly"))
      }
      readOnly
    />
    Monthly
  </label>
</div>

        </div>
      </div>
    </div>
  );
}

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import "./Cart.css";

// export default function Cart() {
//   const navigate = useNavigate();

//   const [cart, setCart] = useState({ items: [] });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [schedule, setSchedule] = useState(null); // weekly | fortnightly | monthly | null

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   /* ================= FETCH CART ================= */
//   const fetchCart = async () => {
//     try {
//       const res = await api.get("/cart");
//       setCart(res.data.cart || { items: [] });
//     } catch {
//       setError("Not authenticated");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= CART ACTIONS ================= */
//   const updateQty = async (productId, action) => {
//     await api.patch(`/cart/quantity/${productId}`, { action });
//     fetchCart();
//   };

//   const toggleSelect = async (productId) => {
//     await api.patch(`/cart/select/${productId}`);
//     fetchCart();
//   };

//   const removeItem = async (productId) => {
//     await api.delete(`/cart/remove/${productId}`);
//     fetchCart();
//   };

//   /* ================= SELECTED ITEMS ================= */
//   const selectedItems = cart.items.filter((i) => i.selected);

//   const total = selectedItems.reduce(
//     (sum, i) => sum + i.priceAtAdd * i.quantity,
//     0
//   );

//   /* ================= CREATE SCHEDULED CART ================= */
//   const createScheduledCart = async () => {
//     if (!schedule) return;
//     if (selectedItems.length === 0) return;

//     const items = selectedItems.map((item) => ({
//       productId: item.product._id,
//       quantity: item.quantity,
//     }));

//     await api.post("/scheduled-carts", {
//       items,
//       frequency: schedule,
//     });
//   };

//   if (loading) return <p className="loading">Loading cart…</p>;

//   return (
//     <div className="cart-page">
//       <h2>Shopping Cart</h2>

//       {error && <p className="error">{error}</p>}

//       <div className="cart-layout">
//         {/* LEFT */}
//         <div className="cart-items">
//           {cart.items.length === 0 && <p>Your cart is empty</p>}

//           {cart.items.map((item) => (
//             <div key={item.product._id} className="cart-card">
//               <div className="left-accent" />

//               <button
//                 className={`select-btn ${item.selected ? "active" : ""}`}
//                 onClick={() => toggleSelect(item.product._id)}
//               >
//                 ✓
//               </button>

//               <img
//                 src={item.product.image}
//                 alt={item.product.name}
//                 className="cart-img"
//               />

//               <div className="cart-info">
//                 <h4>{item.product.name}</h4>
//                 <p className="price">₹{item.priceAtAdd}</p>

//                 <div className="qty-controls">
//                   <button onClick={() => updateQty(item.product._id, "dec")}>
//                     −
//                   </button>
//                   <span>{item.quantity}</span>
//                   <button onClick={() => updateQty(item.product._id, "inc")}>
//                     +
//                   </button>
//                 </div>
//               </div>

//               <button
//                 className="delete-btn"
//                 onClick={() => removeItem(item.product._id)}
//                 title="Remove item"
//               >
//                 🗑
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* RIGHT */}
//         <div className="order-summary">
//           <h3>Order Summary</h3>

//           {selectedItems.map((item) => (
//             <div key={item.product._id} className="bill-row">
//               <span>
//                 {item.product.name} × {item.quantity}
//               </span>
//               <span>₹{item.priceAtAdd * item.quantity}</span>
//             </div>
//           ))}

//           <div className="summary-divider" />

//           <div className="summary-row total">
//             <span>Total</span>
//             <span>₹{total}</span>
//           </div>

//           {/* ================= SCHEDULE ================= */}
//           <div className="schedule-box">
//             <h4>Scheduled Cart</h4>

//             <label>
//               <input
//                 type="radio"
//                 checked={schedule === "weekly"}
//                 onClick={() =>
//                   setSchedule((prev) => (prev === "weekly" ? null : "weekly"))
//                 }
//                 readOnly
//               />
//               Weekly
//             </label>

//             <label>
//               <input
//                 type="radio"
//                 checked={schedule === "fortnightly"}
//                 onClick={() =>
//                   setSchedule((prev) =>
//                     prev === "fortnightly" ? null : "fortnightly"
//                   )
//                 }
//                 readOnly
//               />
//               Fortnightly
//             </label>

//             <label>
//               <input
//                 type="radio"
//                 checked={schedule === "monthly"}
//                 onClick={() =>
//                   setSchedule((prev) => (prev === "monthly" ? null : "monthly"))
//                 }
//                 readOnly
//               />
//               Monthly
//             </label>
//           </div>

//           {/* ================= CHECKOUT ================= */}
//           <button
//             className="checkout-btn"
//             disabled={selectedItems.length === 0}
//             onClick={async () => {
//               if (schedule) {
//                 await createScheduledCart();
//               }
//               navigate("/checkout");
//             }}
//           >
//             Proceed to Checkout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
