"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [accountType, setAccountType] = useState("customer");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api.register({ ...form, role: accountType === "owner" ? "pharmacy_owner" : "customer" });
      login(data.token, data.user);
      if (accountType === "owner") {
        router.push("/pharmacy");
      } else {
        router.push("/browse");
      }
    } catch (err) {
      setError(err.message || "Could not complete registration. Please verify details.");
    } finally {
      setLoading(false);
    }
  }

  function handleAutoFill(type) {
    setAccountType(type);
    if (type === "owner") {
      setForm({
        name: "Test Pharmacy Owner",
        email: "owner@test.com",
        phone: "9876543210",
        password: "password123",
      });
    } else {
      setForm({
        name: "Aarav Patel",
        email: "customer@test.com",
        phone: "9876543211",
        password: "password123",
      });
    }
  }

  return (
    <div className="soothing-viewport">
      {/* Calm Botanical & Ambient Background */}
      <div className="calm-canvas">
        <div className="subtle-dot-grid" />
        <div className="soothing-orb orb-sage" />
        <div className="soothing-orb orb-sand" />
        <div className="soothing-orb orb-mint" />
      </div>

      {/* Top Clinical Ribbon */}
      <div className="soothing-top-ribbon">
        <div className="ribbon-inner">
          <span className="calm-pulse-dot"></span>
          <span className="ribbon-text">VERIFIED HEALTHCARE NETWORK • PATIENT & PHARMACY PARTNER ENROLLMENT</span>
          <svg className="mini-pulse-svg" viewBox="0 0 100 18" fill="none">
            <path d="M0 9 H32 L36 3 L43 15 L48 5 L53 12 L57 9 H100" stroke="#3d6f54" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="soothing-container">
        {/* LEFT COLUMN: Registration Showcase */}
        <div className="soothing-showcase">
          <div className="minimal-badge">
            <span className="badge-symbol">⚕️</span>
            <span className="badge-title">INSTANT MEDICAL REGISTRATION</span>
          </div>

          <h1 className="soothing-heading">
            Join MedNow, <br />
            <span className="botanical-text">start your care journey.</span>
          </h1>

          <p className="soothing-desc">
            Create an account to save prescription profiles, track 20-minute medicine deliveries live on GPS, or onboard your dispensary as a certified partner.
          </p>

          {/* Minimalist Medical Blister & Shield Art */}
          <div className="calm-artwork-box">
            <svg
              className="calm-medical-svg"
              viewBox="0 0 420 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="shieldFill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2c5c44" />
                  <stop offset="100%" stopColor="#437d5e" />
                </linearGradient>
              </defs>

              <rect x="35" y="20" width="350" height="160" rx="20" fill="#ffffff" stroke="#e0ece3" strokeWidth="1.2" />

              {/* Verified Shield Icon */}
              <g transform="translate(75, 45)">
                <rect x="0" y="0" width="70" height="80" rx="16" fill="url(#shieldFill)" />
                <path d="M35 25 V55 M20 40 H50" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                <circle cx="35" cy="40" r="24" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.5" strokeDasharray="4 4" />
              </g>

              {/* Patient Care Perks Card */}
              <g transform="translate(165, 42)">
                <rect x="0" y="0" width="185" height="90" rx="14" fill="#f8faf8" stroke="#dbe7de" strokeWidth="1" />
                <text x="16" y="26" fill="#162a1f" fontSize="11" fontWeight="bold">ENCRYPTED HEALTH ID</text>
                <text x="16" y="42" fill="#587564" fontSize="9.5">Digital Rx Sync • HIPAA Safe</text>

                <line x1="16" y1="52" x2="170" y2="52" stroke="#e5eee7" strokeWidth="1" />

                <text x="16" y="68" fill="#6d8476" fontSize="9">Speed Delivery Tier</text>
                <text x="16" y="82" fill="#254d39" fontSize="12" fontWeight="bold">⚡ 20-Min Priority Fleet</text>
              </g>
            </svg>
          </div>

          {/* Calm Assurances */}
          <div className="calm-assurances">
            <div className="calm-item">
              <span className="calm-item-icon">🔒</span>
              <div>
                <strong>Confidential Records</strong>
                <p>256-bit encrypted health data</p>
              </div>
            </div>
            <div className="calm-item">
              <span className="calm-item-icon">⚡</span>
              <div>
                <strong>Instant Prescription Sync</strong>
                <p>Direct upload to pharmacists</p>
              </div>
            </div>
            <div className="calm-item">
              <span className="calm-item-icon">🌿</span>
              <div>
                <strong>Certified Quality</strong>
                <p>100% genuine batch supply</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: The Registration Card */}
        <div className="soothing-card-column">
          <div className="zen-card">
            <div className="zen-header">
              <div className="zen-icon-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="#254d39" strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="9" cy="7" r="4" stroke="#254d39" strokeWidth="2.2" />
                  <line x1="19" y1="8" x2="19" y2="14" stroke="#254d39" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="22" y1="11" x2="16" y2="11" stroke="#254d39" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 className="zen-title">Create Account</h2>
              <p className="zen-subtitle">Choose your profile to begin ordering or dispensing</p>
            </div>

            {/* Account Type Tabs */}
            <div className="zen-switch-bar">
              <button
                type="button"
                onClick={() => setAccountType("customer")}
                className={`switch-tab ${accountType === "customer" ? "switch-tab-active" : ""}`}
              >
                <span>👤 Patient Account</span>
              </button>
              <button
                type="button"
                onClick={() => setAccountType("owner")}
                className={`switch-tab ${accountType === "owner" ? "switch-tab-active" : ""}`}
              >
                <span>🏥 Pharmacy Partner</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="zen-form">
              <div className="zen-field">
                <label className="field-label-text">Full Legal Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="e.g. Dr. Aarav Patel"
                  required
                  className="zen-input-plain"
                />
              </div>

              <div className="zen-field">
                <label className="field-label-text">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="zen-input-plain"
                />
              </div>

              <div className="zen-field">
                <label className="field-label-text">Contact Mobile Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="10-digit mobile number"
                  required
                  className="zen-input-plain"
                />
              </div>

              <div className="zen-field">
                <label className="field-label-text">Password (min 6 characters)</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="zen-input-plain"
                />
              </div>

              {error && (
                <div className="zen-error">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" className="zen-submit-button" disabled={loading}>
                {loading ? (
                  <span className="zen-btn-content">
                    <svg className="calm-spinner" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Creating Medical Profile...
                  </span>
                ) : (
                  <span className="zen-btn-content">
                    <span>Create {accountType === "owner" ? "Partner" : "Patient"} Account</span>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                )}
              </button>

              {/* Demo Helper */}
              <div className="zen-demo-row">
                <span className="zen-demo-label">Testing registration?</span>
                <button
                  type="button"
                  onClick={() => handleAutoFill(accountType)}
                  className="zen-chip-button"
                >
                  ⚡ Auto-fill demo
                </button>
              </div>
            </form>

            <div className="zen-register-prompt">
              <span>Already have an account?</span>{" "}
              <Link href="/login" className="zen-link">
                Sign in &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .soothing-viewport {
          position: fixed;
          inset: 0;
          width: 100vw;
          min-height: 100vh;
          overflow-x: hidden;
          overflow-y: auto;
          background: #f7faf7;
          color: #1a2f24;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          box-sizing: border-box;
        }

        .calm-canvas {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .subtle-dot-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(45, 90, 67, 0.05) 1px, transparent 1px);
          background-size: 32px 32px;
        }
        .soothing-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.45;
        }
        .orb-sage {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, #dcece1 0%, rgba(220, 236, 225, 0) 70%);
          top: -120px;
          left: -100px;
        }
        .orb-sand {
          width: 480px;
          height: 480px;
          background: radial-gradient(circle, #f3ede2 0%, rgba(243, 237, 226, 0) 70%);
          bottom: -80px;
          right: -80px;
        }
        .orb-mint {
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, #e4f2e9 0%, transparent 70%);
          top: 35%;
          left: 42%;
          opacity: 0.35;
        }

        .soothing-top-ribbon {
          position: relative;
          z-index: 10;
          width: 100%;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #e3ede6;
          padding: 8px 24px;
        }
        .ribbon-inner {
          max-width: 1160px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 11px;
          font-weight: 700;
          color: #2e5942;
          letter-spacing: 0.06em;
        }
        .calm-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #3e7b5a;
          box-shadow: 0 0 6px rgba(62, 123, 90, 0.4);
        }
        .mini-pulse-svg {
          width: 60px;
          height: 14px;
        }

        .soothing-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1160px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          align-items: center;
          margin: auto;
          padding: 36px 24px;
        }

        .soothing-showcase {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .minimal-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: #eaf3ec;
          border: 1px solid #cfe2d5;
          border-radius: 999px;
          width: fit-content;
        }
        .badge-symbol { font-size: 13px; }
        .badge-title {
          font-size: 11px;
          font-weight: 800;
          color: #27523b;
          letter-spacing: 0.08em;
        }

        .soothing-heading {
          font-size: 44px;
          font-weight: 800;
          line-height: 1.14;
          letter-spacing: -0.03em;
          margin: 0;
          color: #162a1f;
        }
        .botanical-text {
          background: linear-gradient(135deg, #27523b 0%, #3e7859 60%, #468664 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .soothing-desc {
          font-size: 15px;
          color: #556c5e;
          line-height: 1.6;
          margin: 0;
          max-width: 490px;
        }

        .calm-artwork-box {
          width: 100%;
          max-width: 480px;
          margin: 4px 0;
        }
        .calm-medical-svg {
          width: 100%;
          height: auto;
        }

        .calm-assurances {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          max-width: 500px;
        }
        .calm-item {
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid #e1ece4;
          border-radius: 14px;
          padding: 12px;
          display: flex;
          align-items: flex-start;
          gap: 9px;
        }
        .calm-item-icon { font-size: 17px; }
        .calm-item strong {
          display: block;
          font-size: 11.5px;
          color: #1a2f24;
          font-weight: 700;
        }
        .calm-item p {
          margin: 2px 0 0;
          font-size: 10px;
          color: #617769;
          line-height: 1.35;
        }

        /* Form Card */
        .soothing-card-column {
          width: 100%;
          max-width: 450px;
          margin: 0 auto;
        }
        .zen-card {
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(20px);
          border: 1px solid #e1ece4;
          border-radius: 26px;
          padding: 30px 28px;
          box-shadow: 0 20px 45px -12px rgba(26, 52, 38, 0.08);
        }

        .zen-header {
          text-align: center;
          margin-bottom: 20px;
        }
        .zen-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: 16px;
          background: #eaf3ec;
          border: 1px solid #cfe2d5;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
        }
        .zen-title {
          font-size: 22px;
          font-weight: 800;
          color: #1a2f24;
          margin: 0 0 5px;
          letter-spacing: -0.02em;
        }
        .zen-subtitle {
          font-size: 12px;
          color: #617769;
          margin: 0;
          line-height: 1.4;
        }

        .zen-switch-bar {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          background: #edf4ef;
          padding: 4px;
          border-radius: 14px;
          margin-bottom: 20px;
        }
        .switch-tab {
          padding: 8px 10px;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: #556c5e;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        .switch-tab-active {
          background: #ffffff;
          color: #1a2f24;
          box-shadow: 0 2px 8px rgba(30, 56, 42, 0.08);
        }

        .zen-form {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }
        .zen-field {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .field-label-text {
          font-size: 11.5px;
          font-weight: 700;
          color: #274534;
        }
        .zen-input-plain {
          width: 100%;
          padding: 11px 12px;
          background: #fbfdfb;
          border: 1.5px solid #dbe7de;
          border-radius: 12px;
          font-size: 13px;
          color: #1a2f24;
          outline: none;
          transition: all 0.2s;
        }
        .zen-input-plain:focus {
          border-color: #3b7454;
          box-shadow: 0 0 0 3px rgba(59, 116, 84, 0.12);
        }

        .zen-error {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #fdf3f2;
          border: 1px solid #f9d2ce;
          color: #bc4236;
          padding: 9px 12px;
          border-radius: 11px;
          font-size: 12px;
        }

        .zen-submit-button {
          width: 100%;
          padding: 13px;
          margin-top: 4px;
          border: none;
          border-radius: 12px;
          background: #27523b;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 20px -4px rgba(39, 82, 59, 0.3);
          transition: all 0.2s ease;
        }
        .zen-submit-button:hover:not(:disabled) {
          background: #204431;
          transform: translateY(-1px);
        }
        .zen-btn-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .calm-spinner {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .zen-demo-row {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px dashed #e1ece4;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .zen-demo-label {
          font-size: 11px;
          color: #718779;
        }
        .zen-chip-button {
          background: #edf5f0;
          border: 1px solid #cce0d3;
          color: #27523b;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 11px;
          border-radius: 999px;
          cursor: pointer;
        }

        .zen-register-prompt {
          text-align: center;
          margin-top: 16px;
          font-size: 12.5px;
          color: #617769;
        }
        .zen-link {
          color: #27523b;
          font-weight: 700;
          text-decoration: none;
        }

        @media (max-width: 980px) {
          .soothing-container {
            grid-template-columns: 1fr;
            gap: 32px;
            max-width: 480px;
          }
          .soothing-heading { font-size: 32px; }
          .calm-assurances { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
