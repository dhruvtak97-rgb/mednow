"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/AuthContext";

export default function PharmacyRegisterPage() {
  const router = useRouter();
  const { user, token } = useAuth();

  const [form, setForm] = useState({
    name: "City Pharmacy",
    licenseNumber: "LIC12345",
    phone: "9876543210",
    line1: "MG Road",
    city: "Vadodara",
    pincode: "390001",
    lng: "73.2",
    lat: "22.3",
    deliveryRadiusKm: "3",
  });

  const [error, setError] = useState("");
  const [successData, setSuccessData] = useState(null);
  const [loading, setLoading] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleAutoFill() {
    setForm({
      name: "City Pharmacy",
      licenseNumber: "LIC12345",
      phone: "9876543210",
      line1: "MG Road",
      city: "Vadodara",
      pincode: "390001",
      lng: "73.2",
      lat: "22.3",
      deliveryRadiusKm: "3",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      name: form.name,
      licenseNumber: form.licenseNumber,
      phone: form.phone,
      address: {
        line1: form.line1,
        city: form.city,
        pincode: form.pincode,
      },
      lng: parseFloat(form.lng),
      lat: parseFloat(form.lat),
      deliveryRadiusKm: parseFloat(form.deliveryRadiusKm) || 3,
    };

    try {
      const res = await api.createPharmacy(payload);
      setSuccessData(res.pharmacy || res);
    } catch (err) {
      setError(
        err.message.includes("401") || err.message.includes("token")
          ? "Please sign in as a Pharmacy Partner first (or use the Login tab) before registering a dispensary store."
          : err.message || "Failed to register pharmacy store. Please verify fields."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="hyper-viewport">
      {/* Cosmic Aurora Background */}
      <div className="aurora-canvas">
        <div className="cyber-grid" />
        <div className="aurora-beam beam-emerald" />
        <div className="aurora-beam beam-cyan" />
        <div className="aurora-beam beam-violet" />
        <div className="radial-spotlight" />
      </div>

      {/* Top Ticker */}
      <div className="holo-top-ticker">
        <div className="ticker-track">
          <div className="ticker-item">
            <span className="live-orb"></span>
            <span>PHARMACY ONBOARDING PROTOCOL • CDSCO COMPLIANT VERIFICATION</span>
          </div>
          <span className="ticker-separator">✦</span>
          <div className="ticker-item">
            <span>AUTOMATED DISPATCH: <strong className="glow-accent">ENABLED</strong></span>
          </div>
          <span className="ticker-separator">✦</span>
          <div className="ticker-item">
            <span>COLD-CHAIN FLEET: <strong>READY</strong></span>
          </div>
        </div>
      </div>

      <div className="hyper-container">
        {/* LEFT COLUMN: Partner Showcase */}
        <div className="hyper-showcase">
          <div className="quantum-badge">
            <span className="quantum-icon">🏥</span>
            <span className="quantum-text">LICENSED DISPENSARY PARTNERSHIP GRID</span>
          </div>

          <h1 className="hyper-headline">
            Power Your Pharmacy <br />
            <span className="radiant-gradient">At Hyper Speed</span>
          </h1>

          <p className="hyper-subtext">
            Onboard your physical medical store to MedNow’s 20-minute patient delivery grid. Automate e-prescription orders, manage batch stock, and expand your dispensary revenue.
          </p>

          {/* 3D Holographic Dispensary Graphic */}
          <div className="holo-stage-wrapper">
            <svg
              className="holo-hero-svg"
              viewBox="0 0 460 250"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="storeRoof" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <filter id="megaGlow2" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="12" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Grid Radar Floor */}
              <ellipse cx="230" cy="210" rx="190" ry="34" fill="rgba(16, 185, 129, 0.08)" filter="url(#megaGlow2)" />
              <ellipse cx="230" cy="210" rx="140" ry="24" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.5" strokeDasharray="6 6" />

              {/* Holographic Storefront Hub */}
              <g transform="translate(140, 50)" className="core-levitate">
                {/* Store Base Card */}
                <rect x="0" y="0" width="180" height="135" rx="20" fill="rgba(15, 23, 42, 0.85)" stroke="#10b981" strokeWidth="2" filter="url(#megaGlow2)" />
                {/* Canopy */}
                <path d="M15 40 L28 12 H152 L165 40 Z" fill="url(#storeRoof)" />
                {/* Cross on store */}
                <circle cx="90" cy="72" r="16" fill="rgba(16, 185, 129, 0.2)" />
                <path d="M90 62 V82 M80 72 H100" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" />
                <text x="90" y="112" fill="#38bdf8" fontSize="12" fontWeight="900" textAnchor="middle" letterSpacing="0.08em">CERTIFIED STORE</text>
              </g>

              {/* License Card Badge (Floating Left) */}
              <g transform="translate(30, 75)" className="pill-float-3d">
                <rect x="0" y="0" width="105" height="75" rx="14" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(56, 189, 248, 0.4)" filter="url(#megaGlow2)" />
                <text x="14" y="24" fill="#38bdf8" fontSize="10" fontWeight="bold">DRUG LICENSE</text>
                <text x="14" y="42" fill="#ffffff" fontSize="14" fontWeight="900">CDSCO</text>
                <text x="14" y="58" fill="#10b981" fontSize="9.5" fontWeight="700">✓ VERIFIED SEAL</text>
              </g>

              {/* Active Radar Distance Card (Floating Right) */}
              <g transform="translate(325, 85)" className="widget-float-3d">
                <rect x="0" y="0" width="105" height="75" rx="14" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(16, 185, 129, 0.4)" filter="url(#megaGlow2)" />
                <text x="14" y="24" fill="#94a3b8" fontSize="9.5" fontWeight="bold">SERVICE GRID</text>
                <text x="14" y="44" fill="#34d399" fontSize="16" fontWeight="900">3.0 KM</text>
                <text x="14" y="60" fill="#38bdf8" fontSize="9.5" fontWeight="700">RADAR ACTIVE</text>
              </g>
            </svg>
          </div>

          {/* Stat Cards */}
          <div className="hyper-stats-grid">
            <div className="glass-stat-card">
              <span className="stat-glow-number">3.0x</span>
              <span className="stat-sub-label">Average Order Volume Boost</span>
            </div>
            <div className="glass-stat-card">
              <span className="stat-glow-number">99.4%</span>
              <span className="stat-sub-label">Automated Delivery Fulfillment</span>
            </div>
            <div className="glass-stat-card">
              <span className="stat-glow-number">Instant</span>
              <span className="stat-sub-label">Direct Bank Settlement</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Form Card */}
        <div className="hyper-form-column">
          <div className="luxury-glass-card">
            {/* Header */}
            <div className="card-top-branding">
              <div className="halo-avatar">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="luxury-title">Onboard Store</h2>
              <p className="luxury-subtitle">Register your licensed storefront to join MedNow's dispatch network</p>
            </div>

            {successData ? (
              /* Success confirmation */
              <div style={{ textAlign: "center", padding: "10px 0" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%", background: "rgba(16, 185, 129, 0.2)",
                  border: "2px solid #10b981", display: "inline-flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 30px rgba(16, 185, 129, 0.5)", marginBottom: 14
                }}>
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="3">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 900, color: "#ffffff", margin: "0 0 6px" }}>Store Onboarded!</h3>
                <p style={{ fontSize: 13, color: "#94a3b8", margin: "0 0 20px" }}>
                  <strong>{successData.name}</strong> is registered on the grid.
                </p>

                <div style={{
                  background: "rgba(15, 23, 42, 0.8)", border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 16, padding: "16px", display: "flex", flexDirection: "column", gap: 10,
                  textAlign: "left", fontSize: 12.5, marginBottom: 20
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#94a3b8" }}>License:</span>
                    <strong style={{ color: "#ffffff" }}>{successData.licenseNumber}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#94a3b8" }}>Verification:</span>
                    <span style={{ background: "rgba(251, 191, 36, 0.2)", color: "#fbbf24", padding: "2px 8px", borderRadius: 6, fontWeight: 800 }}>
                      Pending Admin Check
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#94a3b8" }}>Delivery Range:</span>
                    <strong style={{ color: "#34d399" }}>{successData.deliveryRadiusKm || 3} km</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#94a3b8" }}>Store Location:</span>
                    <strong style={{ color: "#ffffff" }}>{form.city} ({form.pincode})</strong>
                  </div>
                </div>

                <Link href="/browse" className="liquid-glow-btn" style={{ display: "block", textDecoration: "none", textAlign: "center" }}>
                  View Live Catalog &rarr;
                </Link>
                <button
                  type="button"
                  onClick={() => setSuccessData(null)}
                  className="golden-chip-btn"
                  style={{ width: "100%", padding: "12px", marginTop: 10 }}
                >
                  Onboard Another Location
                </button>
              </div>
            ) : (
              /* Registration Form */
              <form onSubmit={handleSubmit} className="hyper-form">
                <div className="hyper-field">
                  <label className="field-headline">Store Business Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="e.g. City Pharmacy"
                    required
                    className="hyper-input"
                    style={{ paddingLeft: 16 }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div className="hyper-field">
                    <label className="field-headline">Drug License #</label>
                    <input
                      type="text"
                      value={form.licenseNumber}
                      onChange={(e) => updateField("licenseNumber", e.target.value)}
                      placeholder="LIC12345"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 14 }}
                    />
                  </div>
                  <div className="hyper-field">
                    <label className="field-headline">Contact Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="9876543210"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 14 }}
                    />
                  </div>
                </div>

                <div className="hyper-field">
                  <label className="field-headline">Street Address</label>
                  <input
                    type="text"
                    value={form.line1}
                    onChange={(e) => updateField("line1", e.target.value)}
                    placeholder="e.g. MG Road, Near Civil Hospital"
                    required
                    className="hyper-input"
                    style={{ paddingLeft: 16 }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div className="hyper-field">
                    <label className="field-headline">City</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      placeholder="Vadodara"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 14 }}
                    />
                  </div>
                  <div className="hyper-field">
                    <label className="field-headline">Pincode</label>
                    <input
                      type="text"
                      value={form.pincode}
                      onChange={(e) => updateField("pincode", e.target.value)}
                      placeholder="390001"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 14 }}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  <div className="hyper-field">
                    <label className="field-headline">Latitude</label>
                    <input
                      type="number"
                      step="any"
                      value={form.lat}
                      onChange={(e) => updateField("lat", e.target.value)}
                      placeholder="22.3"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 12 }}
                    />
                  </div>
                  <div className="hyper-field">
                    <label className="field-headline">Longitude</label>
                    <input
                      type="number"
                      step="any"
                      value={form.lng}
                      onChange={(e) => updateField("lng", e.target.value)}
                      placeholder="73.2"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 12 }}
                    />
                  </div>
                  <div className="hyper-field">
                    <label className="field-headline">Radius (km)</label>
                    <input
                      type="number"
                      value={form.deliveryRadiusKm}
                      onChange={(e) => updateField("deliveryRadiusKm", e.target.value)}
                      placeholder="3"
                      min="1"
                      max="20"
                      required
                      className="hyper-input"
                      style={{ paddingLeft: 12 }}
                    />
                  </div>
                </div>

                {error && (
                  <div className="neon-error-banner">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" className="liquid-glow-btn" disabled={loading}>
                  <span className="btn-shimmer-sweep"></span>
                  {loading ? (
                    <span className="btn-text-flex">
                      <svg className="quantum-spin" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      Creating Store Record...
                    </span>
                  ) : (
                    <span className="btn-text-flex">
                      <span>Register Dispensary Store</span>
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  )}
                </button>

                <div className="demo-bar-box">
                  <span className="demo-label-glow">⚡ Demo Testing</span>
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    className="golden-chip-btn"
                  >
                    Auto-fill City Pharmacy
                  </button>
                </div>
              </form>
            )}

            <div className="footer-links-cluster">
              <div className="nav-row">
                <span>Already configured your store?</span>{" "}
                <Link href="/login" className="hyper-anchor">
                  Sign in to Portal &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hyper-viewport {
          position: fixed;
          inset: 0;
          width: 100vw;
          min-height: 100vh;
          overflow-x: hidden;
          overflow-y: auto;
          background: #030712;
          color: #f8fafc;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          box-sizing: border-box;
        }

        .aurora-canvas {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .cyber-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(16, 185, 129, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.04) 1px, transparent 1px);
          background-size: 45px 45px;
          mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
        }
        .radial-spotlight {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 30%, rgba(16, 185, 129, 0.12) 0%, transparent 60%);
        }
        .aurora-beam {
          position: absolute;
          border-radius: 50%;
          filter: blur(140px);
          opacity: 0.55;
          animation: floatBeam 20s infinite alternate ease-in-out;
        }
        .beam-emerald {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, #059669 0%, #064e3b 50%, transparent 80%);
          top: -150px;
          left: -120px;
        }
        .beam-cyan {
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, #0284c7 0%, #0369a1 50%, transparent 80%);
          bottom: -150px;
          right: -100px;
        }
        .beam-violet {
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, #7c3aed 0%, transparent 70%);
          top: 30%;
          left: 35%;
          opacity: 0.25;
        }
        @keyframes floatBeam {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -25px) scale(1.1); }
          100% { transform: translate(-25px, 20px) scale(0.95); }
        }

        .holo-top-ticker {
          position: relative;
          z-index: 10;
          width: 100%;
          background: rgba(8, 15, 28, 0.75);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(56, 189, 248, 0.18);
          padding: 10px 24px;
        }
        .ticker-track {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          font-size: 11px;
          letter-spacing: 0.08em;
          color: #94a3b8;
        }
        .ticker-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .live-orb {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 10px #10b981, 0 0 20px #10b981;
          animation: pulseGlow 1.8s infinite;
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .glow-accent {
          color: #38bdf8;
          text-shadow: 0 0 10px rgba(56, 189, 248, 0.6);
        }
        .ticker-separator { color: #334155; }

        .hyper-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1200px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          align-items: center;
          margin: auto;
          padding: 36px 24px;
        }

        .hyper-showcase {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .quantum-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.35);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.2);
          border-radius: 999px;
          width: fit-content;
        }
        .quantum-icon { color: #fbbf24; }
        .quantum-text {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #34d399;
        }

        .hyper-headline {
          font-size: 50px;
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.04em;
          margin: 0;
          color: #ffffff;
        }
        .radiant-gradient {
          background: linear-gradient(135deg, #34d399 0%, #38bdf8 50%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 30px rgba(56, 189, 248, 0.35));
        }

        .hyper-subtext {
          font-size: 15.5px;
          color: #94a3b8;
          line-height: 1.6;
          margin: 0;
          max-width: 500px;
        }

        .holo-stage-wrapper {
          width: 100%;
          max-width: 500px;
          margin: 8px 0;
        }
        .holo-hero-svg {
          width: 100%;
          height: auto;
        }

        .core-levitate {
          animation: floatCore 4s ease-in-out infinite;
        }
        @keyframes floatCore {
          0%, 100% { transform: translate(140px, 50px) translateY(0); }
          50% { transform: translate(140px, 50px) translateY(-10px); }
        }

        .pill-float-3d {
          animation: floatPill 5s ease-in-out infinite;
        }
        @keyframes floatPill {
          0%, 100% { transform: translate(30px, 75px); }
          50% { transform: translate(30px, 65px); }
        }

        .widget-float-3d {
          animation: floatWidget 4.5s ease-in-out infinite 0.6s;
        }
        @keyframes floatWidget {
          0%, 100% { transform: translate(325px, 85px); }
          50% { transform: translate(325px, 75px); }
        }

        .hyper-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          max-width: 520px;
        }
        .glass-stat-card {
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 16px 18px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .stat-glow-number {
          display: block;
          font-size: 22px;
          font-weight: 900;
          color: #ffffff;
          letter-spacing: -0.02em;
          text-shadow: 0 0 15px rgba(56, 189, 248, 0.4);
        }
        .stat-sub-label {
          display: block;
          font-size: 11px;
          color: #94a3b8;
          margin-top: 4px;
          line-height: 1.35;
          font-weight: 600;
        }

        /* Form Card */
        .hyper-form-column {
          width: 100%;
          max-width: 460px;
          margin: 0 auto;
        }
        .luxury-glass-card {
          background: rgba(11, 20, 34, 0.84);
          backdrop-filter: blur(32px);
          -webkit-backdrop-filter: blur(32px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 30px;
          padding: 34px 30px;
          box-shadow: 
            0 0 50px -10px rgba(16, 185, 129, 0.25),
            0 30px 70px -15px rgba(0, 0, 0, 0.8),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .card-top-branding {
          text-align: center;
          margin-bottom: 22px;
        }
        .halo-avatar {
          width: 56px;
          height: 56px;
          border-radius: 18px;
          background: linear-gradient(135deg, #059669 0%, #0284c7 100%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 25px rgba(16, 185, 129, 0.5);
          margin-bottom: 12px;
        }
        .luxury-title {
          font-size: 24px;
          font-weight: 900;
          color: #ffffff;
          margin: 0 0 6px;
        }
        .luxury-subtitle {
          font-size: 12.5px;
          color: #94a3b8;
          margin: 0;
          line-height: 1.45;
        }

        .hyper-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .hyper-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .field-headline {
          font-size: 11.5px;
          font-weight: 700;
          color: #cbd5e1;
          letter-spacing: 0.02em;
        }
        .hyper-input {
          width: 100%;
          padding: 12px 14px;
          background: rgba(15, 23, 42, 0.85);
          border: 1.5px solid rgba(148, 163, 184, 0.2);
          border-radius: 12px;
          font-size: 13.5px;
          color: #ffffff;
          outline: none;
          transition: all 0.25s ease;
        }
        .hyper-input:focus {
          border-color: #38bdf8;
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.25);
          background: rgba(15, 23, 42, 0.98);
        }

        .neon-error-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(239, 68, 68, 0.18);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 10px 14px;
          border-radius: 12px;
          font-size: 12px;
        }

        .liquid-glow-btn {
          position: relative;
          overflow: hidden;
          width: 100%;
          padding: 15px;
          margin-top: 4px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #3b82f6 100%);
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 0 30px rgba(16, 185, 129, 0.5);
          transition: all 0.25s ease;
        }
        .liquid-glow-btn:hover:not(:disabled) {
          transform: translateY(-2px) scale(1.01);
          box-shadow: 0 0 45px rgba(56, 189, 248, 0.7);
        }
        .btn-shimmer-sweep {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          animation: sweepShimmer 3.5s infinite;
        }
        @keyframes sweepShimmer {
          0% { left: -100%; }
          40% { left: 120%; }
          100% { left: 120%; }
        }
        .btn-text-flex {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
        }
        .quantum-spin {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .demo-bar-box {
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px dashed rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .demo-label-glow {
          font-size: 11px;
          color: #94a3b8;
          font-weight: 600;
        }
        .golden-chip-btn {
          background: rgba(251, 191, 36, 0.12);
          border: 1px solid rgba(251, 191, 36, 0.35);
          color: #fbbf24;
          font-size: 11px;
          font-weight: 800;
          padding: 6px 12px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 0 12px rgba(251, 191, 36, 0.15);
        }
        .golden-chip-btn:hover {
          background: rgba(251, 191, 36, 0.22);
          transform: scale(1.03);
        }

        .footer-links-cluster {
          margin-top: 18px;
          text-align: center;
        }
        .nav-row {
          font-size: 12.5px;
          color: #94a3b8;
        }
        .hyper-anchor {
          color: #34d399;
          font-weight: 800;
          text-decoration: none;
        }

        @media (max-width: 980px) {
          .hyper-container {
            grid-template-columns: 1fr;
            gap: 32px;
            max-width: 480px;
          }
          .hyper-headline { font-size: 36px; }
          .hyper-stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
