"use client";

import { useState } from "react";
import { useCart } from "../lib/CartContext";

export default function ProductCard({ result, icon }) {
  const cart = useCart();
  const { medicine, availableAt, cheapestOption } = result;
  
  // Manage image fallback if the provided URL fails or is empty
  const [imgError, setImgError] = useState(false);

  const inCart = cart.items.find((i) => i.medicineId === medicine._id);

  function handleAdd() {
    if (!cheapestOption) return;
    cart.addItem({
      medicineId: medicine._id,
      name: medicine.name,
      price: cheapestOption.price,
      requiresRx: medicine.requiresRx || false,
      unit: medicine.unit || "unit",
    });
  }

  // A soothing, high-quality fallback image of a medicine strip
  const fallbackImage = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=300&h=200";
  
  const displayImage = !imgError && medicine.imageUrl ? medicine.imageUrl : fallbackImage;

  return (
    <div className="product-card">
      <div style={{ position: "relative" }}>
        {/* Enhanced thumbnail to display image instead of just an icon */}
        <div 
          className="product-thumb" 
          style={{ 
            overflow: "hidden", 
            padding: 0,
            background: "#fff",
            height: 120 // Slightly taller to make the image look good
          }}
        >
          <img 
            src={displayImage} 
            alt={medicine.name}
            onError={() => setImgError(true)}
            style={{ 
              width: "100%", 
              height: "100%", 
              objectFit: "cover" 
            }}
          />
        </div>

        {/* Rx Badge */}
        {medicine.requiresRx && (
          <span
            className="pill pill-warning"
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              fontSize: 10,
              padding: "2px 7px",
              fontWeight: 700,
              backdropFilter: "blur(8px)",
              background: "rgba(254, 247, 237, 0.92)",
              boxShadow: "0 2px 8px rgba(194, 120, 3, 0.15)"
            }}
          >
            Rx
          </span>
        )}
      </div>

      <p className="product-name">{medicine.name}</p>
      
      {/* Brand */}
      {medicine.brand && (
        <p className="product-brand" style={{ marginBottom: 6 }}>{medicine.brand}</p>
      )}
      
      {/* Ingredients Highlight Box */}
      {medicine.genericName && (
        <div style={{ 
          marginBottom: 12, 
          background: "var(--surface-sunken)", 
          padding: "8px 10px", 
          borderRadius: 8,
          border: "1px solid var(--border)"
        }}>
          <p style={{ fontSize: 10, fontWeight: 800, color: "var(--primary)", margin: "0 0 3px", textTransform: "uppercase", letterSpacing: "0.02em" }}>
            Contains:
          </p>
          <p style={{ fontSize: 11, color: "var(--ink)", margin: 0, lineHeight: 1.3, fontWeight: 500 }}>
            {medicine.genericName}
          </p>
        </div>
      )}

      {cheapestOption ? (
        <div className="product-price-row">
          <span className="product-price">₹{cheapestOption.price}</span>
          {cheapestOption.mrp > cheapestOption.price && (
            <span className="product-mrp">₹{cheapestOption.mrp}</span>
          )}
        </div>
      ) : (
        <p className="muted" style={{ fontSize: 12, marginTop: "auto", marginBottom: 10, color: "var(--danger)" }}>
          Out of stock nearby
        </p>
      )}

      {availableAt > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 12 }}>
          <span className="live-pulse-dot" style={{ width: 5, height: 5 }} />
          <span className="muted" style={{ fontSize: 11 }}>
            {availableAt} {availableAt === 1 ? "dispensary" : "dispensaries"} nearby
          </span>
        </div>
      )}

      {inCart ? (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            className="btn-secondary"
            style={{ padding: "6px 12px", minWidth: 32, height: 36, fontSize: 16 }}
            onClick={() => cart.updateQty(medicine._id, inCart.qty - 1)}
          >
            -
          </button>
          <span style={{ flex: 1, textAlign: "center", fontWeight: 700, fontSize: 14, color: "var(--primary)" }}>
            {inCart.qty}
          </span>
          <button
            className="btn-secondary"
            style={{ padding: "6px 12px", minWidth: 32, height: 36, fontSize: 16 }}
            onClick={() => cart.updateQty(medicine._id, inCart.qty + 1)}
          >
            +
          </button>
        </div>
      ) : (
        <button
          className="product-add-btn"
          onClick={handleAdd}
          disabled={!cheapestOption}
        >
          {cheapestOption ? "+ Add to cart" : "Unavailable"}
        </button>
      )}
    </div>
  );
}