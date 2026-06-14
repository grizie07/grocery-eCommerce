

// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import api from "../api/axios";
// // import "./Checkout.css";

// // export default function Checkout() {
// //   const navigate = useNavigate();

// //   const [addresses, setAddresses] = useState([]);
// //   const [selectedAddress, setSelectedAddress] = useState("");
// //   const [editingId, setEditingId] = useState(null);
// //   const [editData, setEditData] = useState({
// //     fullAddress: "",
// //     city: "",
// //     pincode: "",
// //     phone: "",
// //   });

// //   const [deliverySlot, setDeliverySlot] = useState("morning");
// //   const [paymentMethod, setPaymentMethod] = useState("COD");
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     fetchAddresses();
// //   }, []);

// //   const fetchAddresses = async () => {
// //     const res = await api.get("/users/addresses");
// //     setAddresses(res.data.addresses || []);
// //   };

// //   const startEdit = (addr) => {
// //     setEditingId(addr._id);
// //     setEditData(addr);
// //   };

// //   const saveEdit = async () => {
// //     await api.put(`/users/addresses/${editingId}`, editData);
// //     setEditingId(null);
// //     fetchAddresses();
// //   };

// //   const deleteAddress = async (id) => {
// //     if (!window.confirm("Delete this address?")) return;
// //     await api.delete(`/users/addresses/${id}`);
// //     fetchAddresses();
// //     if (selectedAddress === id) setSelectedAddress("");
// //   };

// //   const placeOrder = async () => {
// //     if (!selectedAddress) {
// //       setError("Please select a delivery address");
// //       return;
// //     }

// //     await api.post("/orders/checkout", {
// //       addressId: selectedAddress,
// //       deliverySlot,
// //       paymentMethod,
// //     });

// //     navigate("/orders");
// //   };

// //   return (
// //     <div className="checkout-page">
// //       <h2>Checkout</h2>

// //       {error && <p className="error">{error}</p>}

// //       {/* ADDRESS */}
// //       <div className="checkout-card">
// //         <h3>📍 Delivery Address</h3>

// //         <div className="address-grid">
// //           {addresses.map((addr) => (
// //             <div
// //               key={addr._id}
// //               className={`address-card ${
// //                 selectedAddress === addr._id ? "active" : ""
// //               }`}
// //             >
// //               {editingId === addr._id ? (
// //                 <>
// //                   <input
// //                     value={editData.fullAddress}
// //                     onChange={(e) =>
// //                       setEditData({ ...editData, fullAddress: e.target.value })
// //                     }
// //                   />
// //                   <input
// //                     value={editData.city}
// //                     onChange={(e) =>
// //                       setEditData({ ...editData, city: e.target.value })
// //                     }
// //                   />
// //                   <input
// //                     value={editData.pincode}
// //                     onChange={(e) =>
// //                       setEditData({ ...editData, pincode: e.target.value })
// //                     }
// //                   />
// //                   <input
// //                     value={editData.phone}
// //                     onChange={(e) =>
// //                       setEditData({ ...editData, phone: e.target.value })
// //                     }
// //                   />

// //                   <button onClick={saveEdit}>Save</button>
// //                 </>
// //               ) : (
// //                 <>
// //                   <div onClick={() => setSelectedAddress(addr._id)}>
// //                     <h4>{addr.fullAddress}</h4>
// //                     <p>{addr.city} - {addr.pincode}</p>
// //                     <p>📞 {addr.phone}</p>
// //                   </div>

// //                   <div className="address-actions">
// //                     <button onClick={() => startEdit(addr)}>✏️</button>
// //                     <button onClick={() => deleteAddress(addr._id)}>🗑️</button>
// //                   </div>
// //                 </>
// //               )}
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* DELIVERY SLOT */}
// //       <div className="checkout-card">
// //         <h3>⏰ Delivery Slot</h3>
// //         <div className="slot-grid">
// //           {[
// //             { id: "morning", label: "9:00 AM - 12:00 PM" },
// //             { id: "afternoon", label: "12:00 PM - 3:00 PM" },
// //             { id: "evening", label: "3:00 PM - 6:00 PM" },
// //           ].map((slot) => (
// //             <button
// //               key={slot.id}
// //               className={`slot-btn ${
// //                 deliverySlot === slot.id ? "active" : ""
// //               }`}
// //               onClick={() => setDeliverySlot(slot.id)}
// //             >
// //               {slot.label}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       {/* PAYMENT */}
// //       <div className="checkout-card">
// //         <h3>💳 Payment Method</h3>
// //         <div className="payment-options">
// //           {["COD", "ONLINE"].map((m) => (
// //             <div
// //               key={m}
// //               className={`payment-card ${
// //                 paymentMethod === m ? "active" : ""
// //               }`}
// //               onClick={() => setPaymentMethod(m)}
// //             >
// //               {m === "COD" ? "Cash on Delivery" : "Online Payment"}
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       <button className="place-order-btn" onClick={placeOrder}>
// //         Place Order
// //       </button>
// //     </div>
// //   );
// // }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import "./Checkout.css";

// export default function Checkout() {
//   const navigate = useNavigate();

//   const [addresses, setAddresses] = useState([]);
//   const [selectedAddress, setSelectedAddress] = useState("");
//   const [deliverySlot, setDeliverySlot] = useState("morning");
//   const [paymentMethod, setPaymentMethod] = useState("COD");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchAddresses();
//   }, []);

//   const fetchAddresses = async () => {
//     try {
//       const res = await api.get("/users/addresses");
//       setAddresses(res.data.addresses || []);
//     } catch {
//       setError("Failed to load addresses");
//     }
//   };

//   const placeOrder = async () => {
//     if (!selectedAddress) {
//       setError("Please select a delivery address");
//       return;
//     }

//     try {
//       await api.post("/orders/checkout", {
//         addressId: selectedAddress,
//         deliverySlot,
//         paymentMethod,
//       });
//       navigate("/orders");
//     } catch {
//       setError("Checkout failed");
//     }
//   };

//   return (
//     <div className="checkout-page">
//       <h2>Checkout</h2>

//       {error && <p className="error">{error}</p>}

//       {/* DELIVERY ADDRESS */}
//       <div className="checkout-card">
//         <div className="section-header">
//           <div className="section-title">
//             <span className="icon">📍</span>
//             <h3>Delivery Address</h3>
//           </div>

//           <button
//             className="add-address-btn"
//             onClick={() => navigate("/addresses")}
//           >
//             + Manage Addresses
//           </button>
//         </div>

//         <div className="address-grid">
//           {addresses.length === 0 && (
//             <p className="muted-text">No saved addresses</p>
//           )}

//           {addresses.map((addr) => (
//             <div
//               key={addr._id}
//               className={`address-card ${
//                 selectedAddress === addr._id ? "active" : ""
//               }`}
//               onClick={() => setSelectedAddress(addr._id)}
//             >
//               <h4>{addr.fullAddress}</h4>
//               <p>
//                 {addr.city} - {addr.pincode}
//               </p>
//               <p className="phone">📞 {addr.phone}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* DELIVERY SLOT */}
//       <div className="checkout-card">
//         <div className="section-title">
//           <span className="icon">⏰</span>
//           <h3>Delivery Slot</h3>
//         </div>

//         <div className="slot-grid">
//           {[
//             { id: "morning", label: "9:00 AM - 12:00 PM" },
//             { id: "afternoon", label: "12:00 PM - 3:00 PM" },
//             { id: "evening", label: "3:00 PM - 6:00 PM" },
//           ].map((slot) => (
//             <button
//               key={slot.id}
//               className={`slot-btn ${
//                 deliverySlot === slot.id ? "active" : ""
//               }`}
//               onClick={() => setDeliverySlot(slot.id)}
//             >
//               {slot.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* PAYMENT */}
//       <div className="checkout-card">
//         <div className="section-title">
//           <span className="icon">💳</span>
//           <h3>Payment Method</h3>
//         </div>

//         <div className="payment-options">
//           <div
//             className={`payment-card ${
//               paymentMethod === "COD" ? "active" : ""
//             }`}
//             onClick={() => setPaymentMethod("COD")}
//           >
//             Cash on Delivery
//           </div>

//           <div
//             className={`payment-card ${
//               paymentMethod === "ONLINE" ? "active" : ""
//             }`}
//             onClick={() => setPaymentMethod("ONLINE")}
//           >
//             Online Payment (Simulated)
//           </div>
//         </div>
//       </div>

//       <button className="place-order-btn" onClick={placeOrder}>
//         Place Order
//       </button>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import {
  FiMapPin,
  FiClock,
  FiCreditCard,
  FiPlus,
  FiPhone,
} from "react-icons/fi";
import "./Checkout.css";

export default function Checkout() {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("morning");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await api.get("/users/addresses");
      setAddresses(res.data.addresses || []);
    } catch {
      setError("Failed to load addresses");
    }
  };

  const placeOrder = async () => {
    if (!selectedAddress) {
      setError("Please select a delivery address");
      return;
    }

    await api.post("/orders/checkout", {
      addressId: selectedAddress,
      deliverySlot,
      paymentMethod,
    });

    navigate("/orders");
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      {error && <p className="error">{error}</p>}

      {/* DELIVERY ADDRESS */}
      <div className="checkout-card">
        <div className="section-header">
          <div className="section-title">
            <FiMapPin className="section-icon" />
            <h3>Delivery Address</h3>
          </div>

          <button
            className="add-address-btn"
            onClick={() => navigate("/addresses")}
          >
            <FiPlus className="section-icon" /> Add Address
          </button>
        </div>

        <div className="address-grid">
          {addresses.map((addr) => (
            <div
              key={addr._id}
              className={`address-card ${
                selectedAddress === addr._id ? "active" : ""
              }`}
              onClick={() => setSelectedAddress(addr._id)}
            >
              <h4>{addr.fullAddress}</h4>
              <p>
                {addr.city} - {addr.pincode}
              </p>
              <p className="phone">
                <FiPhone className="section-icon" /> {addr.phone}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* DELIVERY SLOT */}
      <div className="checkout-card">
        <div className="section-header">
          <div className="section-title">
            <FiClock className="section-icon" />
            <h3>Delivery Slot</h3>
          </div>
        </div>

        <div className="slot-grid">
          {[
            { id: "morning", label: "9:00 AM - 12:00 PM" },
            { id: "afternoon", label: "12:00 PM - 3:00 PM" },
            { id: "evening", label: "3:00 PM - 6:00 PM" },
          ].map((slot) => (
            <button
              key={slot.id}
              className={`slot-btn ${
                deliverySlot === slot.id ? "active" : ""
              }`}
              onClick={() => setDeliverySlot(slot.id)}
            >
              {slot.label}
            </button>
          ))}
        </div>
      </div>

      {/* PAYMENT */}
      <div className="checkout-card">
        <div className="section-header">
          <div className="section-title">
            <FiCreditCard className="section-icon" />
            <h3>Payment Method</h3>
          </div>
        </div>

        <div className="payment-options">
          <div
            className={`payment-card ${
              paymentMethod === "COD" ? "active" : ""
            }`}
            onClick={() => setPaymentMethod("COD")}
          >
            Cash on Delivery
          </div>

          <div
            className={`payment-card ${
              paymentMethod === "ONLINE" ? "active" : ""
            }`}
            onClick={() => setPaymentMethod("ONLINE")}
          >
            Online Payment (Simulated)
          </div>
        </div>
      </div>

      <button className="place-order-btn" onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}
