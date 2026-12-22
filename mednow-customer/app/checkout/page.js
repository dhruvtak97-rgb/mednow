"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../lib/AuthContext";
import { useCart } from "../../lib/CartContext";
import { api } from "../../lib/api";

const FALLBACK_LOCATION = { lat: 22.31, lng: 73.19 };

export default function CheckoutPage() {
  const router = useRouter();
  const { ready, token } = useAuth();
  const cart = useCart();

  const [address, setAddress] = useState({
    line1: "Flat 402, Lotus Residency",
    city: "Vadodara",
    pincode: "390001",
  });
  const [gpsLoading, setGpsLoading] = useState(false);

  // Rx Solution Mode: 'upload' | 'teleconsult'
  const [rxMode, setRxMode] = useState("upload");
  const [prescriptionUrl, setPrescriptionUrl] = useState("");
  const [prescriptionName, setPrescriptionName] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const [patientAge, setPatientAge] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  useEffect(() => {
    if (ready && cart.items.length === 0) router.replace("/cart");
  }, [ready, cart.items.length, router]);

  const hasRxItems = cart.items.some((i) => i.requiresRx);

  function handleAutoLocate() {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        setAddress((prev) => ({
          ...prev,
          coords: [pos.coords.longitude, pos.coords.latitude],
        }));
      },
      () => setGpsLoading(false),
      { timeout: 5000 }
    );
  }

  function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setPrescriptionName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPrescriptionUrl(reader.result);
    };
    reader.readAsDataURL(file);
  }

  async function handlePlaceOrder() {
    setError("");

    // Validation for Rx items
    if (hasRxItems) {
      if (rxMode === "upload" && !prescriptionUrl) {
        setError("Please upload your prescription photo or select 'Free Doctor Consultation'.");
        return;
      }
      if (rxMode === "teleconsult" && (!consultPhone || consultPhone.length < 10)) {
        setError("Please provide a valid 10-digit mobile number for the doctor consultation callback.");
        return;
      }
    }

    setPlacing(true);
    try {
      const coords = address.coords
        ? address.coords
        : navigator.geolocation
        ? await new Promise((resolve) => {
            navigator.geolocation.getCurrentPosition(
              (pos) => resolve([pos.coords.longitude, pos.coords.latitude]),
              () => resolve([FALLBACK_LOCATION.lng, FALLBACK_LOCATION.lat]),
              { timeout: 4000 }
            );
          })
        : [FALLBACK_LOCATION.lng, FALLBACK_LOCATION.lat];

      // Final prescription payload: uploaded photo or digital teleconsult reference
      const finalPrescriptionUrl =
        rxMode === "upload"
          ? prescriptionUrl
          : `TELECONSULT_REQUEST:phone=${consultPhone}&age=${patientAge || "28"}`;

      const payload = {
        items: cart.items.map((i) => ({ medicine: i.medicineId, qty: i.qty })),
        deliveryAddress: {
          line1: address.line1,
          city: address.city,
          pincode: address.pincode,
          location: { coordinates: coords },
        },
        prescriptionUrl: hasRxItems ? finalPrescriptionUrl : prescriptionUrl || undefined,
        paymentMethod,
      };

      const data = await api.placeOrder(payload);
      cart.clearCart();

      if (data.order?.otp) {
        localStorage.setItem(`mednow_otp_${data.order._id}`, data.order.otp);
      }
      router.push(`/orders/${data.order._id}`);
    } catch (err) {
      setError(err.message || "Failed to place order.");
    } finally {
      setPlacing(false);
    }
  }

  const deliveryFee = 15;
  const grandTotal = cart.totalPrice + deliveryFee;

  return (
    <div className="page" style={{ paddingTop: 20, paddingBottom: 40 }}>
      {/* Top Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button className="back-link" onClick={() => router.back()} type="button">
          &larr;
        </button>
        <div>
          <h1 style={{ fontSize: 20, margin: 0, fontWeight: 800 }}>Express Checkout</h1>
          <p className="muted" style={{ fontSize: 11, margin: 0 }}>
            Cold-chain insulated dispatch • ~12 min ETA
          </p>
        </div>
      </div>

      {/* PRESCRIPTION (Rx) RESOLUTION BOX */}
      {hasRxItems && (
        <div
          className="card"
          style={{
            marginBottom: 16,
            border: "1.5px solid #dce8e0",
            background: "#ffffff",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20 }}>📋</span>
              <p style={{ fontWeight: 800, fontSize: 15, margin: 0, color: "var(--ink)" }}>
                Doctor's Prescription Required
              </p>
            </div>
            <span className="pill pill-warning" style={{ fontSize: 10 }}>
              Mandatory (Schedule H)
            </span>
          </div>

          <p className="muted" style={{ fontSize: 12, margin: "0 0 14px" }}>
            One or more items in your cart require medical authorization. How would you like to proceed?
          </p>

          {/* Solution Switcher: Upload OR Free Doctor Consultation */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
              background: "#f0f6f2",
              padding: 4,
              borderRadius: 12,
              marginBottom: 14,
            }}
          >
            <button
              type="button"
              onClick={() => setRxMode("upload")}
              style={{
                padding: "9px 10px",
                border: "none",
                borderRadius: 9,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                background: rxMode === "upload" ? "#ffffff" : "transparent",
                color: rxMode === "upload" ? "var(--primary)" : "var(--muted)",
                boxShadow: rxMode === "upload" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
                transition: "all 0.2s",
              }}
            >
              📄 Upload My Rx
            </button>
            <button
              type="button"
              onClick={() => setRxMode("teleconsult")}
              style={{
                padding: "9px 10px",
                border: "none",
                borderRadius: 9,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                background: rxMode === "teleconsult" ? "#ffffff" : "transparent",
                color: rxMode === "teleconsult" ? "var(--primary)" : "var(--muted)",
                boxShadow: rxMode === "teleconsult" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
                transition: "all 0.2s",
              }}
            >
              🩺 Free Doctor Call (No Rx)
            </button>
          </div>

          {/* PATH 1: Upload Existing Prescription */}
          {rxMode === "upload" && (
            <div>
              {prescriptionUrl ? (
                <div
                  style={{
                    background: "#edf5f0",
                    border: "1px solid #d4e5da",
                    borderRadius: 12,
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 22 }}>📄</span>
                    <div>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "var(--primary)" }}>
                        {prescriptionName || "Prescription Attached"}
                      </p>
                      <p style={{ margin: 0, fontSize: 11, color: "var(--muted)" }}>
                        Ready for licensed pharmacist verification
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPrescriptionUrl("");
                      setPrescriptionName("");
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--danger)",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px 16px",
                    border: "1.5px dashed #cde0d3",
                    borderRadius: 12,
                    background: "#f9fbf9",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: 26, marginBottom: 4 }}>📤</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)" }}>
                    Click to Upload Doctor's Slip
                  </span>
                  <span style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>
                    Photos, Gallery or PDF (Max 10MB)
                  </span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileUpload}
                    style={{ display: "none" }}
                  />
                </label>
              )}
            </div>
          )}

          {/* PATH 2: Instant Doctor Callback (Customer has no Rx) */}
          {rxMode === "teleconsult" && (
            <div
              style={{
                background: "#f7faf8",
                border: "1px solid #dce8e0",
                borderRadius: 12,
                padding: "14px",
              }}
            >
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>📞</span>
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>
                    Free 5-Minute Tele-Doctor Call
                  </p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--muted)" }}>
                    Our certified physician will call you shortly to approve your medication dosage and issue a digital Rx.
                  </p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 8 }}>
                <div>
                  <label className="field-label" style={{ fontSize: 11 }}>Callback Phone Number</label>
                  <input
                    className="input"
                    style={{ marginBottom: 0, padding: "10px 12px" }}
                    value={consultPhone}
                    onChange={(e) => setConsultPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    maxLength={10}
                  />
                </div>
                <div>
                  <label className="field-label" style={{ fontSize: 11 }}>Patient Age</label>
                  <input
                    className="input"
                    style={{ marginBottom: 0, padding: "10px 12px" }}
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    placeholder="e.g. 28"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Delivery Address */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <p style={{ fontWeight: 800, fontSize: 15, margin: 0, color: "var(--ink)" }}>
            Delivery Address
          </p>
          <button
            type="button"
            onClick={handleAutoLocate}
            disabled={gpsLoading}
            className="pill pill-accent"
            style={{ cursor: "pointer", border: "none" }}
          >
            {gpsLoading ? "Locating..." : "📍 Auto-Detect GPS"}
          </button>
        </div>

        <label className="field-label">House / Flat / Street</label>
        <input
          className="input"
          value={address.line1}
          onChange={(e) => setAddress((a) => ({ ...a, line1: e.target.value }))}
          placeholder="e.g. Flat 402, Lotus Residency"
          required
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <label className="field-label">City</label>
            <input
              className="input"
              value={address.city}
              onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="field-label">Pincode</label>
            <input
              className="input"
              value={address.pincode}
              onChange={(e) => setAddress((a) => ({ ...a, pincode: e.target.value }))}
              placeholder="e.g. 390001"
              required
            />
          </div>
        </div>
      </div>

      {/* Payment Selection */}
      <div className="card" style={{ marginBottom: 16 }}>
        <p style={{ fontWeight: 800, fontSize: 15, marginBottom: 12, color: "var(--ink)" }}>
          Payment Method
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { id: "upi", label: "Instant UPI (GPay, PhonePe, Paytm)", sub: "Recommended for contact-free drop", icon: "⚡" },
            { id: "cod", label: "Cash on Delivery", sub: "Pay upon insulated pack arrival", icon: "💵" },
          ].map((pm) => (
            <div
              key={pm.id}
              onClick={() => setPaymentMethod(pm.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                borderRadius: 12,
                cursor: "pointer",
                background: paymentMethod === pm.id ? "#edf5f0" : "#fbfdfa",
                border: paymentMethod === pm.id ? "1.5px solid var(--primary)" : "1px solid var(--border)",
              }}
            >
              <span style={{ fontSize: 18 }}>{pm.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>{pm.label}</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "var(--muted)" }}>{pm.sub}</p>
              </div>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === pm.id}
                onChange={() => setPaymentMethod(pm.id)}
                style={{ accentColor: "var(--primary)" }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bill Summary */}
      <div className="card" style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 800, fontSize: 15, marginBottom: 12, color: "var(--ink)" }}>
          Order Summary
        </p>

        {cart.items.map((item) => (
          <div key={item.medicineId} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
            <span style={{ color: "var(--muted-dark)" }}>
              {item.name} <strong style={{ color: "var(--ink)" }}>x{item.qty}</strong>
            </span>
            <span style={{ fontWeight: 700 }}>₹{item.price * item.qty}</span>
          </div>
        ))}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13 }}>
          <span style={{ color: "var(--muted)" }}>Dispensary Delivery SLA</span>
          <span style={{ color: "var(--primary)", fontWeight: 700 }}>₹{deliveryFee}</span>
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
          <span style={{ color: "var(--primary)" }}>₹{grandTotal}</span>
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <button
        className="btn-primary"
        onClick={handlePlaceOrder}
        disabled={placing || !address.line1 || !address.pincode}
      >
        {placing ? (
          <>
            <span className="live-pulse-dot" />
            <span>Matching nearest dispensary inventory...</span>
          </>
        ) : (
          <span>Place 20-Min Express Order (₹{grandTotal})</span>
        )}
      </button>
    </div>
  );
}