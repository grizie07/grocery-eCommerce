// import React, { useEffect, useState } from "react";
// import api from "../api/axios";
// import "./SellerDashboard.css";

// export default function SellerDashboard() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   /* ---------- FORM STATE ---------- */
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     stock: "",
//     category: "Vegetables",
//     image: "",
//     description: "",
//   });

//   /* ---------- FETCH SELLER PRODUCTS ---------- */
//   const fetchProducts = async () => {
//     try {
//       const res = await api.get("/products");
//       setProducts(res.data.products || []);
//     } catch {
//       alert("Failed to load products");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   /* ---------- CREATE PRODUCT ---------- */
//   const createProduct = async (e) => {
//     e.preventDefault();

//     try {
//       await api.post("/products", {
//         ...form,
//         price: Number(form.price),
//         stock: Number(form.stock),
//       });

//       alert("Product created successfully");
//       setForm({
//         name: "",
//         price: "",
//         stock: "",
//         category: "Vegetables",
//         image: "",
//         description: "",
//       });

//       fetchProducts();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to create product");
//     }
//   };

//   if (loading) return <p>Loading seller dashboard...</p>;

//   return (
//     <div className="seller-dashboard">
//       <h2>Seller Dashboard</h2>

//       {/* ========== CREATE PRODUCT ========== */}
//       <section className="seller-section">
//         <h3>Add New Product</h3>

//         <form className="product-form" onSubmit={createProduct}>
//           <input
//             placeholder="Product name"
//             value={form.name}
//             onChange={(e) =>
//               setForm({ ...form, name: e.target.value })
//             }
//             required
//           />

//           <input
//             type="number"
//             placeholder="Price"
//             value={form.price}
//             onChange={(e) =>
//               setForm({ ...form, price: e.target.value })
//             }
//             required
//           />

//           <input
//             type="number"
//             placeholder="Stock"
//             value={form.stock}
//             onChange={(e) =>
//               setForm({ ...form, stock: e.target.value })
//             }
//             required
//           />

//           <select
//             value={form.category}
//             onChange={(e) =>
//               setForm({ ...form, category: e.target.value })
//             }
//           >
//             <option>Vegetables</option>
//             <option>Fruits</option>
//             <option>Dairy</option>
//             <option>Snacks</option>
//             <option>Beverages</option>
//             <option>Household</option>
//           </select>

//           <input
//             placeholder="Image URL"
//             value={form.image}
//             onChange={(e) =>
//               setForm({ ...form, image: e.target.value })
//             }
//             required
//           />

//           <textarea
//             placeholder="Description (optional)"
//             value={form.description}
//             onChange={(e) =>
//               setForm({ ...form, description: e.target.value })
//             }
//           />

//           <button type="submit">Create Product</button>
//         </form>
//       </section>

//       {/* ========== MY PRODUCTS ========== */}
//       <section className="seller-section">
//         <h3>My Products</h3>

//         {products.length === 0 ? (
//           <p>No products yet</p>
//         ) : (
//           <div className="seller-products-grid">
//             {products.map((p) => (
//               <div key={p._id} className="seller-product-card">
//                 <img src={p.image} alt={p.name} />
//                 <h4>{p.name}</h4>
//                 <p>₹{p.price}</p>
//                 <p>Stock: {p.stock}</p>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "./SellerProducts.css";

export default function SellerProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => {
      setProducts(res.data.products || []);
    });
  }, []);

  return (
    <div className="seller-products">
      <h2>My Products</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <img
  src={p.image || "https://via.placeholder.com/300x200?text=No+Image"}
  alt={p.name}
/>

            <h4>{p.name}</h4>
            <p className="price">₹{p.price}</p>
            <p className="stock">Stock: {p.stock}</p>

            <span className={p.stock > 0 ? "in" : "out"}>
              {p.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
