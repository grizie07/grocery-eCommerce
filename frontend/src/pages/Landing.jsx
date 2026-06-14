import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Truck,
  Clock,
  CheckCircle,
} from "lucide-react";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      {/* NAVBAR */}
      <header className="landing-navbar fade-down">
        <div className="logo">
          <ShoppingCart size={26} />
          <span>GroceryShop</span>
        </div>

        <div className="nav-actions">
          <button className="link-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button
            className="primary-btn"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero fade-up">
        <h1>
          Fresh Groceries <span>Delivered</span>
          <br /> to Your Door
        </h1>

        <p>
          Shop from thousands of products and get them delivered within hours.
          Fresh, quality, and affordable groceries at your fingertips.
        </p>

        <div className="hero-actions">
          <button
            className="primary-btn large"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>
          <button
            className="secondary-btn large"
            onClick={() => navigate("/login")}
          >
            Sign In
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card fade-up delay-1">
          <div className="icon">
            <ShoppingCart />
          </div>
          <h3>Wide Selection</h3>
          <p>
            Browse thousands of fresh products from fruits to dairy and more.
          </p>
        </div>

        <div className="feature-card fade-up delay-2">
          <div className="icon">
            <Truck />
          </div>
          <h3>Fast Delivery</h3>
          <p>
            Get your groceries delivered within hours with flexible time slots.
          </p>
        </div>

        <div className="feature-card fade-up delay-3">
          <div className="icon">
            <Clock />
          </div>
          <h3>Scheduled Orders</h3>
          <p>
            Set up recurring orders and never run out of essentials again.
          </p>
        </div>

        <div className="feature-card fade-up delay-4">
          <div className="icon">
            <CheckCircle />
          </div>
          <h3>Quality Guaranteed</h3>
          <p>
            Fresh products handpicked and delivered with care every time.
          </p>
        </div>
      </section>
    </div>
  );
}
