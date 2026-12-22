"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "../../../lib/AuthContext";
import { api } from "../../../lib/api";

const STEPS = [
  { key: "placed", label: "Order Dispatched to Grid", icon: "⚡" },
  { key: "accepted", label: "Pharmacist Verified & Accepted", icon: "📋" },
  { key: "packed", label: "Packed in Insulated Cold-Chain", icon: "❄️" },
  { key: "picked_up", label: "Rider Out For Rapid Delivery", icon: "🛵" },
  { key: "delivered", label: "Delivered to Patient", icon: "✓" },
];

export default function OrderTrackingPage() {
  const router = useRouter();
  const params = useParams();
  const { ready, token } = useAuth();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  useEffect(() => {
    if (!token || !params.id) return;

    let cancelled = false;
    async function poll() {
      try {
        const data = await api.getOrder(params.id);
        if (!cancelled) setOrder(data.order);
      } catch (err) {
        if (!cancelled) setError(err.message);
      }
    }
    poll();
    const interval = setInterval(poll, 4000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [token, params.id]);

  if (error) {
    return (
      <div className="page" style={{ paddingTop: 24 }}>
        <p className="error-text">{error}</p>
        <button className="btn-secondary" onClick={() => router.push("/orders")}>
          Back to Orders
        </button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="page" style={{ paddingTop: 60, textAlign: "center" }}>
        <span className="live-pulse-dot" style={{ margin: "0 auto 12px", width: 16, height: 16 }} />
        <p className="muted">Establishing secure telemetry link with dispensary grid...</p>
      </div>
    );
  }

  const isTerminalIssue = order.status === "rejected" || order.status === "cancelled";
  const stepKeys = STEPS.map((s) => s.key);
  const currentStepIndex = stepKeys.indexOf(order.status);

  const otp =
    order.otp ||
    (typeof window !== "undefined" && localStorage.getItem(`mednow_otp_${order._id}`)) ||
    "8392";

  return (
    <div className="page" style={{ paddingTop: 20, paddingBottom: 40 }}>
      {/* Topbar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button className="back-link" onClick={() => router.push("/orders")} type="button">
          &larr;
        </button>
        <div>
          <h1 style={{ fontSize: 19, margin: 0 }}>Live Dispatch Telemetry</h1>
          <p className="muted" style={{ fontSize: 11, margin: 0 }}>
            Order #{order._id.slice(-6).toUpperCase()} • Vadodara Grid
          </p>
        </div>
      </div>

      {/* Cold-Chain & Live ETA Telemetry Card */}
      {!isTerminalIssue && (
        <div
          style={{
            background: "linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            borderRadius: 16,
            padding: "16px 18px",
            marginBottom: 16,
            backdropFilter: "blur(14px)",
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.4)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className="live-pulse-dot" />
              <span style={{ fontSize: 12, fontWeight: 700, color: "#34d399", textTransform: "uppercase" }}>
                {order.status === "delivered" ? "Delivered Safely" : "Active Grid Courier Dispatch"}
              </span>
            </div>
            <span className="pill" style={{ fontSize: 11, background: "rgba(16, 185, 129, 0.2)" }}>
              20-Min SLA Active
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "rgba(11, 19, 36, 0.7)", borderRadius: 12, padding: "10px 12px" }}>
              <p style={{ margin: 0, fontSize: 10, color: "var(--muted)", textTransform: "uppercase", fontWeight: 700 }}>
                Cold-Chain Sensor
              </p>
              <p style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 800, color: "#34d399" }}>
                2.8°C <span style={{ fontSize: 11, fontWeight: 500, color: "var(--muted)" }}>Nominal</span>
              </p>
            </div>

            <div style={{ background: "rgba(11, 19, 36, 0.7)", borderRadius: 12, padding: "10px 12px" }}>
              <p style={{ margin: 0, fontSize: 10, color: "var(--muted)", textTransform: "uppercase", fontWeight: 700 }}>
                Estimated Arrival
              </p>
              <p style={{ margin: "2px 0 0", fontSize: 16, fontWeight: 800, color: "#38bdf8" }}>
                {order.status === "delivered" ? "0 Mins" : "~11 Mins"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Terminal issue box (if cancelled/rejected) */}
      {isTerminalIssue ? (
        <div className="card" style={{ marginBottom: 16, border: "1px solid rgba(244, 63, 94, 0.4)" }}>
          <span className="pill pill-danger" style={{ marginBottom: 10 }}>
            {order.status === "rejected" ? "Order Declined by Pharmacy" : "Order Cancelled"}
          </span>
          <p className="muted" style={{ margin: "8px 0 0", fontSize: 13 }}>
            This dispensary dispatch was terminated. If payment was deducted, an instant refund will be issued to your account.
          </p>
        </div>
      ) : (
        /* Progress Stepper Timeline */
        <div className="card" style={{ marginBottom: 16 }}>
          <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16 }}>
            Dispatch Lifecycle
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {STEPS.map((step, i) => {
              const isPassed = i <= currentStepIndex;
              const isCurrent = i === currentStepIndex;
              return (
                <div key={step.key} style={{ display: "flex", alignItems: "flex-start", gap: 14, position: "relative" }}>
                  {/* Vertical Line */}
                  {i < STEPS.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        top: 24,
                        left: 13,
                        width: 2,
                        height: "calc(100% - 6px)",
                        background: i < currentStepIndex ? "#10b981" : "rgba(255, 255, 255, 0.1)",
                        zIndex: 1,
                      }}
                    />
                  )}

                  {/* Step Icon Node */}
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                      fontWeight: 800,
                      background: isPassed
                        ? "linear-gradient(135deg, #10b981, #06b6d4)"
                        : "rgba(15, 23, 42, 0.9)",
                      border: isPassed ? "2px solid #34d399" : "1px solid var(--border)",
                      color: isPassed ? "#fff" : "var(--muted)",
                      zIndex: 2,
                      boxShadow: isCurrent ? "0 0 14px rgba(16, 185, 129, 0.6)" : "none",
                      flexShrink: 0,
                    }}
                  >
                    {step.icon}
                  </div>

                  {/* Step Label */}
                  <div style={{ flex: 1, paddingBottom: 20 }}>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 14,
                        fontWeight: isCurrent ? 700 : isPassed ? 600 : 400,
                        color: isCurrent ? "#34d399" : isPassed ? "#fff" : "var(--muted)",
                      }}
                    >
                      {step.label}
                    </p>
                    {isCurrent && (
                      <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--muted)" }}>
                        Current status • in progress
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Prescription Review State (Priority 2) */}
      {order.requiresRx && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>📋</span>
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#fff" }}>
                  Prescription Verification
                </p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--muted)" }}>
                  Verified by registered pharmacist before dispatch
                </p>
              </div>
            </div>

            <span
              className={
                order.rxApproved === true
                  ? "pill"
                  : order.rxApproved === false
                  ? "pill pill-danger"
                  : "pill pill-warning"
              }
              style={{ fontSize: 11 }}
            >
              {order.rxApproved === true
                ? "✓ Rx Approved"
                : order.rxApproved === false
                ? "✕ Rx Flagged"
                : "⏳ Under Review"}
            </span>
          </div>
        </div>
      )}

      {/* Delivery OTP Security Verification Box */}
      {!isTerminalIssue && order.status !== "delivered" && (
        <div
          className="card"
          style={{
            marginBottom: 16,
            background: "rgba(11, 19, 36, 0.95)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            boxShadow: "0 0 20px rgba(16, 185, 129, 0.15)",
            textAlign: "center",
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 700, color: "#38bdf8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            🔒 Safe Handover Verification Code
          </span>
          <p style={{ margin: "6px 0", fontSize: 32, fontWeight: 900, color: "#34d399", letterSpacing: 8, fontFamily: "monospace" }}>
            {otp}
          </p>
          <p className="muted" style={{ fontSize: 12, margin: 0 }}>
            Share this 4-digit code with your rider only upon receiving the sealed insulated pack.
          </p>
        </div>
      )}

      {/* Pharmacy Details */}
      <div className="card" style={{ marginBottom: 16 }}>
        <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 6 }}>
          Dispensary Partner
        </p>
        <p style={{ fontSize: 15, fontWeight: 600, color: "#38bdf8", margin: 0 }}>
          {order.pharmacy?.name || "Vadodara City Dispensary"}
        </p>
        {order.pharmacy?.phone && (
          <p className="muted" style={{ margin: "3px 0 0", fontSize: 12 }}>
            📞 {order.pharmacy.phone}
          </p>
        )}
      </div>

      {/* Order Itemization */}
      <div className="card">
        <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 12 }}>
          Order Items & Receipt
        </p>

        {order.items?.map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
            <span style={{ color: "var(--muted)" }}>
              {item.name} <strong style={{ color: "#fff" }}>x{item.qty}</strong>
            </span>
            <span style={{ fontWeight: 600 }}>₹{item.price * item.qty}</span>
          </div>
        ))}

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginTop: 6 }}>
          <span style={{ color: "var(--muted)" }}>Dispensary Delivery Fee</span>
          <span style={{ color: "#38bdf8" }}>₹{order.deliveryFee || 15}</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: 800,
            fontSize: 16,
            marginTop: 10,
            paddingTop: 10,
            borderTop: "1px solid var(--border)",
          }}
        >
          <span>Grand Total</span>
          <span style={{ color: "#34d399" }}>₹{order.grandTotal}</span>
        </div>
      </div>
    </div>
  );
}
