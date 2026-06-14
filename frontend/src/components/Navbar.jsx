import React from "react";
import { FaCalendarAlt, FaSignOutAlt, FaShoppingCart } from "react-icons/fa";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner" >
        {/* LOGO — LEFT */}
        <Link
  to={user.role === "seller" ? "/seller/products" : "/products"}
  className="logo"
>
  <FaShoppingCart className="logo-icon" />
  GroceryShop
</Link>


        {/* ✅ FLEX SPACER (THIS IS THE KEY FIX) */}
        <div style={{ flex: 1 }} />

        {/* NAV LINKS — RIGHT */}
        <div className="nav-links">
          {user.role === "buyer" && (
            <>
              <NavLink to="/products">Products</NavLink>
              <NavLink to="/cart">Cart</NavLink>
              <NavLink to="/orders">Orders</NavLink>
              <NavLink to="/scheduled">
                <FaCalendarAlt /> Scheduled
              </NavLink>
            </>
          )}

          {user.role === "seller" && (
            <>
              <NavLink to="/seller/products">My Products</NavLink>
              <NavLink to="/seller/dashboard">Dashboard</NavLink>
            </>
          )}

          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
