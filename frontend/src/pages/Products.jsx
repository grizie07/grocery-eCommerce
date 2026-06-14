

// // // import React, { useEffect, useState } from "react";
// // // import { useAuth } from "../context/AuthContext";
// // // import { useNavigate } from "react-router-dom";
// // // import ProductCard from "../components/ProductCard";
// // // import api from "../api/axios";

// // // const CATEGORIES = [
// // //   "All",
// // //   "Fruits",
// // //   "Vegetables",
// // //   "Dairy",
// // //   "Snacks",
// // //   "Beverages",
// // //   "Household",
// // // ];

// // // export default function Products() {
// // //   const { user } = useAuth();
// // //   const navigate = useNavigate();

// // //   const [products, setProducts] = useState([]);
// // //   const [category, setCategory] = useState("All");
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     const fetchProducts = async () => {
// // //       try {
// // //         const res = await api.get("/products");
// // //         setProducts(res.data.products || []);
// // //       } catch (err) {
// // //         console.error("Failed to fetch products", err);
// // //         setError("Failed to load products");
// // //       }
// // //     };

// // //     fetchProducts();
// // //   }, []);

// // //   const filtered =
// // //     category === "All"
// // //       ? products
// // //       : products.filter((p) => p.category === category);

// // //   return (
// // //     <div className="products-page">
// // //       <div className="page-header">
// // //         <h2>{user.role === "seller" ? "My Products" : "Products"}</h2>

// // //         {user.role === "buyer" && (
// // //           <button className="go-cart" onClick={() => navigate("/cart")}>
// // //             🛒 Go to Cart
// // //           </button>
// // //         )}
// // //       </div>

// // //       {error && <p className="error">{error}</p>}

// // //       <div className="category-filters">
// // //         {CATEGORIES.map((c) => (
// // //           <button
// // //             key={c}
// // //             className={category === c ? "filter-pill active" : "filter-pill"}
// // //             onClick={() => setCategory(c)}
// // //           >
// // //             {c}
// // //           </button>
// // //         ))}
// // //       </div>

// // //       <div className="products-grid">
// // //         {filtered.map((p) => (
// // //           <ProductCard
// // //             key={p._id}
// // //             product={p}
// // //             isSeller={user.role === "seller"}
// // //           />
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }
//  import React, { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import ProductCard from "../components/ProductCard";
// import api from "../api/axios";

// const CATEGORIES = [
//   "All",
//   "Fruits",
//   "Vegetables",
//   "Dairy",
//   "Snacks",
//   "Beverages",
//   "Household",
// ];

// export default function Products() {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();

//   const [products, setProducts] = useState([]);
//   const [category, setCategory] = useState("All");
//   const [error, setError] = useState("");
//   const [toast, setToast] = useState(null); // ✅ toast state

//   useEffect(() => {
//     if (loading || !user) return;
//     fetchProducts();
//   }, [loading, user]);

//   const fetchProducts = async () => {
//     try {
//       const res = await api.get("/products");
//       setProducts(res.data.products || []);
//     } catch {
//       setError("Failed to load products");
//     }
//   };

//   const handleAddToCart = async (product, qty) => {
//     try {
//       await api.post("/cart/add", {
//         productId: product._id,
//         quantity: qty,
//       });

//       setToast({ text: "Added to cart 🛒", type: "success" });
//       setTimeout(() => setToast(null), 2000);
//     } catch {
//       setToast({ text: "Failed to add to cart", type: "error" });
//       setTimeout(() => setToast(null), 2000);
//     }
//   };

//   const filteredProducts =
//     category === "All"
//       ? products
//       : products.filter((p) => p.category === category);

//   if (loading) return <p className="loading">Loading...</p>;
//   if (!user) return null;

//   return (
//     <div className="products-page">
//       {/* ✅ TOAST */}
//       {toast && (
//         <div className={`toast ${toast.type}`}>
//           {toast.text}
//         </div>
//       )}

//       <div className="page-header">
//         <h2>{user.role === "seller" ? "My Products" : "Products"}</h2>

//         {user.role === "buyer" && (
//           <button className="go-cart" onClick={() => navigate("/cart")}>
//             🛒 Go to Cart
//           </button>
//         )}
//       </div>

//       <div className="category-filters">
//         {CATEGORIES.map((c) => (
//           <button
//             key={c}
//             className={`filter-pill ${category === c ? "active" : ""}`}
//             onClick={() => setCategory(c)}
//           >
//             {c}
//           </button>
//         ))}
//       </div>

//       {error && <p className="error">{error}</p>}

//       <div className="products-grid">
//         {filteredProducts.length === 0 ? (
//           <p>No products found</p>
//         ) : (
//           filteredProducts.map((product) => (
//             <ProductCard
//               key={product._id}
//               product={product}
//               isSeller={user.role === "seller"}
//               onAddToCart={handleAddToCart}
//             />
//           ))
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import api from "../api/axios";
import "./Products.css";

const CATEGORIES = [
  "All",
  "Fruits",
  "Vegetables",
  "Dairy",
  "Snacks",
  "Beverages",
  "Household",
];

export default function Products() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (loading || !user) return;
    fetchProducts();
  }, [loading, user]);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.products || []);
    } catch {
      setError("Failed to load products");
    }
  };

  const handleAddToCart = async (product, qty) => {
    try {
      await api.post("/cart/add", {
        productId: product._id,
        quantity: qty,
      });

      setToast({ text: "Added to cart 🛒", type: "success" });
      setTimeout(() => setToast(null), 2000);
    } catch {
      setToast({ text: "Failed to add to cart", type: "error" });
      setTimeout(() => setToast(null), 2000);
    }
  };

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  if (loading) return <p className="loading">Loading...</p>;
  if (!user) return null;

  return (
    <div className="products-page">
      {/* TOAST */}
      {toast && <div className={`toast ${toast.type}`}>{toast.text}</div>}

      {/* HEADER */}
      <div className="page-header">
        <h2>Products</h2>

        {user.role === "buyer" && (
          <button className="go-cart" onClick={() => navigate("/cart")}>
            🛒 Go to Cart
          </button>
        )}
      </div>

  
        <div className="category-filters">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`filter-pill ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
  

      {error && <p className="error">{error}</p>}

      {/* PRODUCTS GRID */}
      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              isSeller={user.role === "seller"}
              onAddToCart={handleAddToCart}
            />
          ))
        )}
      </div>
    </div>
  );
}
