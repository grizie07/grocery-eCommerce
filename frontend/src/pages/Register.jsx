// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { API_BASE } from "../api";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "buyer",
//   });
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await fetch(`${API_BASE}/api/auth/register`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setError(data.message || "Registration failed");
//         return;
//       }

//       navigate("/login");
//     } catch (err) {
//       setError("Server error");
//     }
//   };

//   return (
//     <div className="auth-page">
//       <form className="auth-card" onSubmit={handleSubmit}>
//         <h2>Register</h2>

//         {error && <p className="error">{error}</p>}

//         <input
//           name="name"
//           placeholder="Name"
//           value={form.name}
//           onChange={handleChange}
//           required
//         />

//         <input
//           name="email"
//           type="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />

//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           required
//         />

//         <select name="role" value={form.role} onChange={handleChange}>
//           <option value="buyer">Buyer</option>
//           <option value="seller">Seller</option>
//         </select>

//         <button type="submit">Register</button>

//         <p className="auth-footer">
//           Already have an account?{" "}
//           <span onClick={() => navigate("/login")}>Login</span>
//         </p>
//       </form>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaShoppingCart } from "react-icons/fa";

// export default function Register() {
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("buyer");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await fetch("http://localhost:5000/api/auth/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, email, password, role }),
//     });

//     navigate("/login");
//   };

//   return (
//     <div className="auth-page">
//       {/* TOP BRAND */}
//       <div className="auth-brand">
//         <FaShoppingCart />
//         <h1>Create your account</h1>
//       </div>

//       <form className="auth-card" onSubmit={handleSubmit}>
//         <label>Full name</label>
//         <input
//           placeholder="John Doe"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         <label>Email address</label>
//         <input
//           placeholder="you@example.com"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <label>Password</label>
//         <input
//           type="password"
//           placeholder="••••••••"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         {/* KEEP DROPDOWN AS IS */}
//         <select value={role} onChange={(e) => setRole(e.target.value)}>
//           <option value="buyer">Buyer</option>
//           <option value="seller">Seller</option>
//         </select>

//         <button type="submit">Register</button>

//         <p className="auth-footer">
//           Already have an account?{" "}
//           <span onClick={() => navigate("/login")}>Sign in</span>
//         </p>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ critical
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      // ✅ Success → go to login
      navigate("/login", { replace: true });
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* ICON */}
        <FaShoppingCart className="auth-icon" />

        {/* TITLE */}
        <h1 className="auth-title">Create your account</h1>

        {/* CARD */}
        <form className="auth-card" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}

          <label>Full name</label>
          <input
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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

          {/* KEEP DROPDOWN AS IS */}
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="auth-footer">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Sign in</span>
          </p>
        </form>
      </div>
    </div>
  );
}
