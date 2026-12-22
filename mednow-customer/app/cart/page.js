"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../lib/AuthContext";
import { useCart } from "../../lib/CartContext";
import BottomNav from "../../components/BottomNav";

export default function CartPage() {
  const router = useRouter();
  const { ready, token } = useAuth();
  const cart = useCart();

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  const hasRx = cart.items.some((i) => i.requiresRx);

  return (
    <>
      <div className="topbar">
        <div className="topbar-brand">
          <div className="topbar-logo-icon">🛒</div>
          <div>
            <h1 className="topbar-title">Order Cart</h1>
            <p className="muted" style={{ fontSize: 11, margin: 0 }}>
              {cart.totalQty} {cart.totalQty === 1 ? "item" : "items"} selected
            </p>
          </div>
        </div>

        {cart.items.length > 0 && (
          <button
            onClick={() => cart.clearCart()}
            className="btn-secondary"
            style={{ width: "auto", padding: "6px 12px", fontSize: 12 }}
          >
            Clear
          </button>
        )}
      </div>

      <div className="page">
        {cart.items.length === 0 ? (
          <div className="empty-state">
            <span style={{ fontSize: 40, display: "block", marginBottom: 12 }}>💊</span>
            <h3>Your cart is empty</h3>
            <p style={{ maxWidth: 260, margin: "0 auto 18px" }}>
              Search for prescription drugs, first-aid, or wellness supplies to order in under 20 minutes.
            </p>
            <Link href="/browse" className="btn-primary" style={{ display: "inline-flex", width: "auto", padding: "10px 22px" }}>
              Explore Dispensary Grid &rarr;
            </Link>
          </div>
        ) : (
          <>
            {hasRx && (
              <div
                style={{
                  background: "rgba(245, 158, 11, 0.12)",
                  border: "1px solid rgba(245, 158, 11, 0.3)",
                  borderRadius: 14,
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <span style={{ fontSize: 20 }}>📋</span>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#fbbf24" }}>
                    Prescription Required
                  </p>
                  <p style={{ margin: 0, fontSize: 11, color: "var(--muted)" }}>
                    One or more items require a doctor's Rx. You will be prompted to attach it at checkout.
                  </p>
                </div>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {cart.items.map((item) => (
                <div
                  key={item.medicineId}
                  className="card"
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px" }}
                >
                  <div style={{ flex: 1, paddingRight: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <p style={{ fontWeight: 600, fontSize: 15, margin: 0, color: "#fff" }}>{item.name}</p>
                      {item.requiresRx && (
                        <span className="pill pill-warning" style={{ fontSize: 9, padding: "1px 5px" }}>
                          Rx
                        </span>
                      )}
                    </div>
                    <p className="muted" style={{ margin: "3px 0 0", fontSize: 13 }}>
                      ₹{item.price} {item.unit ? `· per ${item.unit}` : ""}
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button
                      className="btn-secondary"
                      style={{ width: 34, height: 34, padding: 0, fontSize: 16 }}
                      onClick={() => cart.updateQty(item.medicineId, item.qty - 1)}
                    >
                      -
                    </button>
                    <span style={{ minWidth: 20, textAlign: "center", fontWeight: 700, fontSize: 15, color: "#34d399" }}>
                      {item.qty}
                    </span>
                    <button
                      className="btn-secondary"
                      style={{ width: 34, height: 34, padding: 0, fontSize: 16 }}
                      onClick={() => cart.updateQty(item.medicineId, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bill Summary */}
            <div className="card" style={{ marginTop: 20 }}>
              <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, color: "#fff" }}>
                Bill Breakdown
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                <span className="muted">Item Total</span>
                <span>₹{cart.totalPrice}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                <span className="muted">Cold-Chain Insulated Box</span>
                <span style={{ color: "#34d399", fontWeight: 600 }}>FREE</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 13 }}>
                <span className="muted">Dispensary Courier SLA</span>
                <span style={{ color: "#38bdf8" }}>~12 mins</span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: 16,
                  paddingTop: 12,
                  borderTop: "1px solid var(--border)",
                  marginBottom: 16,
                }}
              >
                <span>To Pay</span>
                <span style={{ color: "#34d399" }}>₹{cart.totalPrice}</span>
              </div>

              <button className="btn-primary" onClick={() => router.push("/checkout")}>
                <span>Proceed to Checkout</span>
                <span>&rarr;</span>
              </button>
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </>
  );
}
