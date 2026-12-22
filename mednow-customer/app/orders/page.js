"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../lib/AuthContext";
import { api } from "../../lib/api";
import BottomNav from "../../components/BottomNav";

const STATUS_CONFIG = {
  placed: { label: "Dispensary Matched", class: "pill-warning", icon: "⚡" },
  accepted: { label: "Dispensary Preparing", class: "pill-warning", icon: "📦" },
  packed: { label: "Packed in Insulated Bag", class: "pill-accent", icon: "❄️" },
  picked_up: { label: "Out For Delivery", class: "pill-accent", icon: "🛵" },
  delivered: { label: "Delivered", class: "pill", icon: "✓" },
  rejected: { label: "Declined", class: "pill-danger", icon: "✕" },
  cancelled: { label: "Cancelled", class: "pill-danger", icon: "✕" },
};

export default function OrdersPage() {
  const router = useRouter();
  const { ready, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  useEffect(() => {
    if (!token) return;
    api
      .myOrders()
      .then((data) => setOrders(data.orders || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <>
      <div className="topbar">
        <div className="topbar-brand">
          <div className="topbar-logo-icon">📦</div>
          <div>
            <h1 className="topbar-title">Order History</h1>
            <p className="muted" style={{ fontSize: 11, margin: 0 }}>
              Live telemetry & fulfillment tracking
            </p>
          </div>
        </div>
      </div>

      <div className="page" style={{ paddingBottom: 24 }}>
        {loading && (
          <div style={{ textAlign: "center", padding: "50px 0" }}>
            <span className="live-pulse-dot" style={{ margin: "0 auto 10px", width: 14, height: 14 }} />
            <p className="muted">Fetching your active dispatches...</p>
          </div>
        )}

        {error && <p className="error-text">{error}</p>}

        {!loading && orders.length === 0 && (
          <div className="empty-state">
            <span style={{ fontSize: 40, display: "block", marginBottom: 10 }}>📦</span>
            <h3>No past orders</h3>
            <p style={{ maxWidth: 260, margin: "0 auto 16px" }}>
              You haven't requested any medicine deliveries yet.
            </p>
            <Link href="/browse" className="btn-primary" style={{ display: "inline-flex", width: "auto", padding: "10px 22px" }}>
              Explore Medicines &rarr;
            </Link>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {orders.map((order) => {
            const config = STATUS_CONFIG[order.status] || { label: order.status, class: "pill", icon: "•" };
            return (
              <div
                key={order._id}
                className="card"
                style={{ cursor: "pointer", transition: "transform 0.2s ease" }}
                onClick={() => router.push(`/orders/${order._id}`)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8", letterSpacing: "0.05em" }}>
                      ORDER #{order._id.slice(-6).toUpperCase()}
                    </span>
                    <p style={{ fontSize: 15, fontWeight: 700, margin: "2px 0 0", color: "#fff" }}>
                      {order.pharmacy?.name || "Verified Dispensary"}
                    </p>
                  </div>

                  <span className={`pill ${config.class}`} style={{ fontSize: 11, padding: "3px 9px" }}>
                    <span>{config.icon}</span>
                    <span>{config.label}</span>
                  </span>
                </div>

                <p className="muted" style={{ fontSize: 12, margin: "4px 0 10px" }}>
                  {order.items?.map((i) => `${i.name} (${i.qty})`).join(", ")}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                    paddingTop: 10,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#34d399" }}>
                    ₹{order.grandTotal}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#38bdf8", display: "flex", alignItems: "center", gap: 4 }}>
                    Live Status &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </>
  );
}
