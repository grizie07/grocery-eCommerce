import React, { useState } from "react";

export default function ProductCard({ product, isSeller, onAddToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="product-card">
      <img
        src={product.image || "/loading.png"}
        alt={product.name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/loading.png";
        }}
        className="product-image"
      />

      <div className="product-info">
        <h4 className="product-name">{product.name}</h4>
        <p className="product-category">{product.category}</p>

        {/* ✅ NEW: DESCRIPTION */}
        {product.description && (
          <p className="product-description">
            {product.description}
          </p>
        )}

        <p className="product-price">₹{product.price}</p>

        {/* SELLER VIEW */}
        {isSeller ? (
          <>
            <p className="product-stock">Stock: {product.stock}</p>
            <span
              className={
                product.stock > 0
                  ? "badge in-stock"
                  : "badge out-of-stock"
              }
            >
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </>
        ) : (
          <>
            <span
              className={
                product.inStock
                  ? "badge in-stock"
                  : "badge out-of-stock"
              }
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>

            {/* BUYER ONLY */}
            {product.inStock && onAddToCart && (
              <>
                <div className="qty-controls">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>
                    −
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)}>+</button>
                </div>

                <button
                  className="add-to-cart"
                  onClick={() => onAddToCart(product, qty)}
                >
                  Add to Cart
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
