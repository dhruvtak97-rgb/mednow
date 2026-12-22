"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    if (e) e.preventDefault();
    if (!email || !password || loading) return;

    setError("");
    setLoading(true);

    try {
      const data = await api.login({ email: email.trim(), password });
      login(data.token, data.user);
      if (data.user?.role === "pharmacy_owner") {
        router.push("/pharmacy");
      } else {
        router.push("/browse");
      }
    } catch (err) {
      setError(err.message || "Invalid credentials. Please verify your email and password.");
    } finally {
      setLoading(false);
    }
  }

  function handleAutoFill(targetRole) {
    setRole(targetRole);
    setError("");
    if (targetRole === "owner") {
      setEmail("owner@test.com");
      setPassword("password123");
    } else {
      setEmail("customer@test.com");
      setPassword("password123");
    }
  }

  return (
    <div className="soothing-viewport">
      {/* Calm Botanical & Ambient Background */}
      <div className="calm-canvas" aria-hidden="true">
        <div className="subtle-dot-grid" />
        <div className="soothing-orb orb-sage" />
        <div className="soothing-orb orb-sand" />
        <div className="soothing-orb orb-mint" />
      </div>

      {/* Top Clinical Ribbon */}
      <header className="soothing-top-ribbon">
        <div className="ribbon-inner">
          <div className="ribbon-brand">
            <div className="ribbon-logo">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 4V20M4 12H20" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <span className="brand-text">
              Med<span className="brand-dark">Now</span>
            </span>
          </div>

          <div className="ribbon-stats">
            <span className="calm-pulse-dot" />
            <span>VERIFIED DISPENSARY NETWORK • 2,840+ COURIERS ONLINE • 11 MIN 42 SEC AVG TRANSIT</span>
          </div>

          <Link href="/register" className="ribbon-link">
            Create Account &rarr;
          </Link>
        </div>
      </header>

      {/* Main Two-Column Layout */}
      <main className="soothing-container">
        <div className="content-grid">
          {/* Left Column: Reassuring Healthcare Showcase */}
          <section className="showcase-col">
            <div className="minimal-badge">
              <span className="badge-symbol">🌿</span>
              <span className="badge-title">CERTIFIED 20-MINUTE DISPENSARY GRID</span>
            </div>

            <h1 className="soothing-heading">
              Fast relief, <br />
              <span className="botanical-text">calm recovery.</span>
            </h1>

            <p className="soothing-desc">
              Hospital-grade pharmaceuticals, urgent prescriptions, and health essentials 
              delivered safely to your doorstep with certified temperature-controlled transit.
            </p>

            {/* Calm Medical Telemetry Card Graphic */}
            <div className="calm-graphic-card">
              <div className="graphic-top">
                <div className="shield-icon-badge">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#2c5c44" />
                    <path d="M12 8v8M8 12h8" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="graphic-title">Active Cold-Chain Dispatch</h3>
                  <p className="graphic-subtitle">Continuous CDSCO temperature verification</p>
                </div>
                <span className="live-chip">Live GPS</span>
              </div>

              <div className="graphic-metrics">
                <div className="metric-pill">
                  <span className="pill-label">Transit Temp</span>
                  <span className="pill-value text-green">2.8°C Nominal</span>
                </div>
                <div className="metric-pill">
                  <span className="pill-label">Estimated Arrival</span>
                  <span className="pill-value">~11 Mins</span>
                </div>
                <div className="metric-pill">
                  <span className="pill-label">Prescription Check</span>
                  <span className="pill-value text-green">Verified Rx</span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="trust-row">
              <div className="trust-card">
                <span className="trust-val">12 Mins</span>
                <span className="trust-lbl">Express Dispatch SLA</span>
              </div>
              <div className="trust-card">
                <span className="trust-val">4.99 ★</span>
                <span className="trust-lbl">98,000+ Verified Patients</span>
              </div>
              <div className="trust-card">
                <span className="trust-val">100% CDSCO</span>
                <span className="trust-lbl">Genuine Batch Guarantee</span>
              </div>
            </div>
          </section>

          {/* Right Column: Serene Sign-In Card */}
          <section className="form-col">
            <div className="soothing-glass-card">
              <div className="card-top">
                <div className="calm-halo-avatar">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4V20M4 12H20" stroke="#2c5c44" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>
                <h2 className="card-title">Welcome to MedNow</h2>
                <p className="card-sub">
                  Sign in to manage your health essentials and rapid orders
                </p>
              </div>

              {/* Serene Role Switcher */}
              <div className="role-switcher">
                <button
                  type="button"
                  onClick={() => { setRole("customer"); setError(""); }}
                  className={`role-tab ${role === "customer" ? "role-tab-active" : ""}`}
                >
                  <span>👤 Patient Account</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setRole("owner"); setError(""); }}
                  className={`role-tab ${role === "owner" ? "role-tab-active" : ""}`}
                >
                  <span>🏥 Pharmacy Partner</span>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="calm-form" noValidate>
                <div className="field-group">
                  <label className="field-label">Email Address or Medical ID</label>
                  <div className="input-wrap">
                    <span className="input-icon">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === "owner" ? "owner@test.com" : "patient@mail.com"}
                      required
                      className="calm-input"
                    />
                  </div>
                </div>

                <div className="field-group">
                  <div className="field-split">
                    <label className="field-label">Password</label>
                    <span className="forgot-prompt">Forgot password?</span>
                  </div>
                  <div className="input-wrap">
                    <span className="input-icon">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter confidential password"
                      required
                      className="calm-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="eye-btn"
                      aria-label="Toggle password"
                    >
                      {showPassword ? (
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      ) : (
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="calm-error-alert" role="alert">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" className="soothing-submit-btn" disabled={loading}>
                  {loading ? (
                    <span className="btn-flex">
                      <svg className="calm-spin" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      Authorizing...
                    </span>
                  ) : (
                    <span className="btn-flex">
                      <span>Sign In to MedNow</span>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  )}
                </button>
              </form>

              {/* Rapid Auto-Fill Demo */}
              <div className="demo-bar">
                <span className="demo-tag">Quick Demo:</span>
                <div className="demo-chips">
                  <button
                    type="button"
                    onClick={() => handleAutoFill("customer")}
                    className={`chip-btn ${role === "customer" ? "chip-btn-active" : ""}`}
                  >
                    Patient
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAutoFill("owner")}
                    className={`chip-btn ${role === "owner" ? "chip-btn-active" : ""}`}
                  >
                    Pharmacy Owner
                  </button>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="card-footer">
                <div className="footer-line">
                  <span>New patient or physician?</span>{" "}
                  <Link href="/register" className="green-link">
                    Create an account &rarr;
                  </Link>
                </div>
                <div className="footer-line">
                  <span>Own a licensed store?</span>{" "}
                  <Link href="/pharmacy" className="green-link">
                    Register Dispensary Store &rarr;
                  </Link>
                </div>
              </div>

              <div className="security-note">
                <span>🛡️ CDSCO APPROVED • HIPAA COMPLIANT • 256-BIT ENCRYPTED</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <style jsx>{`
        /* Full-Width Viewport Breakout */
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
          z-index: 9999;
          display: flex;
          flex-direction: column;
        }

        /* Ambient Botanical Background */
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
          opacity: 0.55;
          animation: floatOrb 20s infinite alternate ease-in-out;
        }
        .orb-sage {
          width: 550px;
          height: 550px;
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
          animation-delay: -7s;
        }
        .orb-mint {
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, #e2f4ea 0%, rgba(226, 244, 234, 0) 70%);
          top: 35%;
          left: 45%;
          opacity: 0.35;
          animation-delay: -14s;
        }
        @keyframes floatOrb {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(25px, -20px) scale(1.05); }
          100% { transform: translate(-20px, 15px) scale(0.95); }
        }

        /* Top Ribbon */
        .soothing-top-ribbon {
          position: relative;
          z-index: 20;
          width: 100%;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid #e2ece5;
          padding: 12px 28px;
        }
        .ribbon-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .ribbon-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ribbon-logo {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: #27523b;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .brand-text {
          font-size: 19px;
          font-weight: 800;
          color: #27523b;
          letter-spacing: -0.02em;
        }
        .brand-dark {
          color: #1a2f24;
        }
        .ribbon-stats {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #557262;
        }
        .calm-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2c5c44;
          box-shadow: 0 0 0 3px rgba(44, 92, 68, 0.2);
        }
        .ribbon-link {
          font-size: 12.5px;
          font-weight: 600;
          color: #27523b;
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 8px;
          background: #edf5f0;
          border: 1px solid #d4e5da;
          transition: all 0.2s;
        }
        .ribbon-link:hover {
          background: #27523b;
          color: #ffffff;
        }

        /* Main Container */
        .soothing-container {
          position: relative;
          z-index: 10;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
        }
        .content-grid {
          width: 100%;
          max-width: 1200px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }

        /* Showcase Column */
        .showcase-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .minimal-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          background: #eaf3ed;
          border: 1px solid #d0e4d7;
          border-radius: 999px;
          width: fit-content;
        }
        .badge-symbol { font-size: 13px; }
        .badge-title {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: #27523b;
        }
        .soothing-heading {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin: 0;
          color: #162d22;
        }
        .botanical-text {
          color: #27523b;
        }
        .soothing-desc {
          font-size: 16px;
          color: #557262;
          line-height: 1.6;
          margin: 0;
          max-width: 500px;
        }

        /* Calm Graphic Card */
        .calm-graphic-card {
          background: #ffffff;
          border: 1px solid #e0ece3;
          border-radius: 20px;
          padding: 22px 24px;
          box-shadow: 0 12px 32px -8px rgba(22, 45, 34, 0.06);
          max-width: 500px;
        }
        .graphic-top {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .shield-icon-badge {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #edf5f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .graphic-title {
          font-size: 15px;
          font-weight: 700;
          color: #162d22;
          margin: 0 0 2px;
        }
        .graphic-subtitle {
          font-size: 12px;
          color: #6a8877;
          margin: 0;
        }
        .live-chip {
          margin-left: auto;
          font-size: 11px;
          font-weight: 700;
          color: #27523b;
          background: #eaf3ed;
          padding: 4px 10px;
          border-radius: 999px;
        }
        .graphic-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .metric-pill {
          background: #f7faf8;
          border: 1px solid #e8f0eb;
          border-radius: 12px;
          padding: 10px 12px;
        }
        .pill-label {
          display: block;
          font-size: 10px;
          color: #7a9888;
          font-weight: 600;
          text-transform: uppercase;
        }
        .pill-value {
          display: block;
          font-size: 13.5px;
          font-weight: 700;
          color: #162d22;
          margin-top: 2px;
        }
        .text-green { color: #27523b; }

        /* Trust Stats */
        .trust-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          max-width: 500px;
        }
        .trust-card {
          background: #ffffff;
          border: 1px solid #e0ece3;
          border-radius: 14px;
          padding: 14px 16px;
          box-shadow: 0 4px 14px rgba(22, 45, 34, 0.04);
        }
        .trust-val {
          display: block;
          font-size: 19px;
          font-weight: 800;
          color: #162d22;
        }
        .trust-lbl {
          display: block;
          font-size: 11px;
          color: #6a8877;
          margin-top: 3px;
        }

        /* Form Column */
        .form-col {
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
        }
        .soothing-glass-card {
          background: #ffffff;
          border: 1px solid #dce8e0;
          border-radius: 28px;
          padding: 36px 32px;
          box-shadow: 0 20px 48px -12px rgba(22, 45, 34, 0.08);
        }
        .card-top {
          text-align: center;
          margin-bottom: 22px;
        }
        .calm-halo-avatar {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: #edf5f0;
          border: 1px solid #d4e5da;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .card-title {
          font-size: 24px;
          font-weight: 800;
          color: #162d22;
          margin: 0 0 6px;
          letter-spacing: -0.02em;
        }
        .card-sub {
          font-size: 13px;
          color: #6a8877;
          margin: 0;
          line-height: 1.45;
        }

        /* Role Switcher */
        .role-switcher {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          background: #f0f6f2;
          padding: 4px;
          border-radius: 12px;
          margin-bottom: 22px;
        }
        .role-tab {
          padding: 9px 10px;
          border-radius: 9px;
          border: none;
          background: transparent;
          color: #6a8877;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .role-tab-active {
          background: #ffffff;
          color: #162d22;
          font-weight: 700;
          box-shadow: 0 2px 8px rgba(22, 45, 34, 0.08);
        }

        /* Form */
        .calm-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .field-split {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .field-label {
          font-size: 12px;
          font-weight: 700;
          color: #274737;
        }
        .forgot-prompt {
          font-size: 11.5px;
          color: #27523b;
          cursor: pointer;
        }
        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-icon {
          position: absolute;
          left: 14px;
          color: #8da698;
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .input-wrap:focus-within .input-icon {
          color: #27523b;
        }
        .calm-input {
          width: 100%;
          padding: 13px 42px;
          background: #f9fbf9;
          border: 1.5px solid #dce8e0;
          border-radius: 12px;
          font-size: 13.5px;
          color: #162d22;
          outline: none;
          transition: all 0.2s;
          box-sizing: border-box;
        }
        .calm-input:focus {
          border-color: #27523b;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(39, 82, 59, 0.12);
        }
        .calm-input::placeholder {
          color: #9ab2a4;
        }
        .eye-btn {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          padding: 6px;
          color: #8da698;
          cursor: pointer;
          display: flex;
          align-items: center;
        }
        .eye-btn:hover { color: #27523b; }

        .calm-error-alert {
          display: flex;
          align-items: center;
          gap: 9px;
          background: #fdf2f2;
          border: 1px solid #f9d2d2;
          color: #c53030;
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 12.5px;
        }

        .soothing-submit-btn {
          width: 100%;
          padding: 14px 20px;
          margin-top: 4px;
          border: none;
          border-radius: 12px;
          background: #27523b;
          color: #ffffff;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(39, 82, 59, 0.2);
          transition: all 0.2s;
        }
        .soothing-submit-btn:hover:not(:disabled) {
          background: #1e422f;
          transform: translateY(-1px);
          box-shadow: 0 8px 22px rgba(39, 82, 59, 0.28);
        }
        .soothing-submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .btn-flex {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .calm-spin {
          animation: spin360 0.8s linear infinite;
        }
        @keyframes spin360 {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .demo-bar {
          margin-top: 18px;
          padding-top: 14px;
          border-top: 1px dashed #e2ece5;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .demo-tag {
          font-size: 11.5px;
          color: #6a8877;
          font-weight: 600;
        }
        .demo-chips {
          display: flex;
          gap: 6px;
        }
        .chip-btn {
          background: #edf5f0;
          border: 1px solid #d4e5da;
          color: #27523b;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 10px;
          border-radius: 999px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .chip-btn:hover, .chip-btn-active {
          background: #27523b;
          color: #ffffff;
          border-color: #27523b;
        }

        .card-footer {
          margin-top: 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: center;
        }
        .footer-line {
          font-size: 12.5px;
          color: #6a8877;
        }
        .green-link {
          color: #27523b;
          font-weight: 700;
          text-decoration: none;
        }
        .green-link:hover {
          text-decoration: underline;
        }

        .security-note {
          margin-top: 18px;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: #8da698;
          text-align: center;
        }

        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 480px;
          }
          .showcase-col {
            text-align: center;
            align-items: center;
          }
          .soothing-heading {
            font-size: 38px;
          }
          .trust-row, .calm-graphic-card {
            width: 100%;
          }
          .ribbon-stats {
            display: none;
          }
        }

        @media (max-width: 520px) {
          .soothing-container {
            padding: 20px 14px;
          }
          .soothing-glass-card {
            padding: 24px 18px;
          }
          .trust-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}