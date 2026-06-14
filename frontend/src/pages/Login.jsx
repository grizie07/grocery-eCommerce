// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Login() {
//   const navigate = useNavigate();
//   const { setUser } = useAuth();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setError(data.message || "Login failed");
//         return;
//       }

//       localStorage.setItem("token", data.token);
//       setUser(data.user);

//       if (data.user.role === "seller") {
//         navigate("/seller", { replace: true });
//       } else {
//         navigate("/products", { replace: true });
//       }
//     } catch {
//       setError("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         {/* ICON */}
//         <div style={{ fontSize: "36px", marginBottom: "8px" }}>🛒</div>

//         {/* TITLE */}
//         <h2>Sign in to GroceryShop</h2>

//         {error && <p className="error">{error}</p>}

//         {/* EMAIL */}
//         <label>Email address</label>
//         <input
//           type="email"
//           placeholder="you@example.com"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         {/* PASSWORD */}
//         <label>Password</label>
//         <input
//           type="password"
//           placeholder="••••••••"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         {/* BUTTON */}
//         <button type="submit" disabled={loading}>
//           {loading ? "Signing in..." : "Sign in"}
//         </button>

//         {/* FOOTER */}
//         <div className="auth-footer">
//           Don’t have an account?{" "}
//           <span onClick={() => navigate("/register")}>Register</span>
//         </div>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaShoppingCart } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ VERY IMPORTANT
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // ✅ REQUIRED
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // ✅ Store token (if backend sends it)
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // ✅ Update auth context
      setUser(data.user);

      // ✅ Role-based redirect
      if (data.user.role === "seller") {
        navigate("/seller", { replace: true });
      } else {
        navigate("/products", { replace: true });
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <FaShoppingCart className="auth-icon" />
        <h1 className="auth-title">Sign in to GroceryShop</h1>

        <form className="auth-card" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="auth-footer">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
}

