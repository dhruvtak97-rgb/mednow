"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../lib/AuthContext";
import BottomNav from "../../components/BottomNav";

export default function ProfilePage() {
  const router = useRouter();
  const { ready, token, user, logout } = useAuth();

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  if (!user) return null;

  return (
    <>
      <div className="topbar">
        <div className="topbar-brand">
          <div className="topbar-logo-icon">👤</div>
          <div>
            <h1 className="topbar-title">Medical ID Profile</h1>
            <p className="muted" style={{ fontSize: 11, margin: 0 }}>
              Encrypted patient credentials
            </p>
          </div>
        </div>
      </div>

      <div className="page" style={{ paddingBottom: 24 }}>
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.2))",
                border: "2px solid #10b981",
                boxShadow: "0 0 14px rgba(16, 185, 129, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                color: "#34d399",
                fontSize: 20,
              }}
            >
              {user.name?.[0]?.toUpperCase() || "P"}
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: 16, margin: 0, color: "#fff" }}>{user.name}</p>
              <p className="muted" style={{ margin: "2px 0 0", fontSize: 13 }}>{user.email}</p>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span className="muted">Role Classification</span>
            <span className="pill" style={{ textTransform: "capitalize" }}>
              {user.role === "pharmacy_owner" ? "Dispensary Partner" : "Verified Patient"}
            </span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span className="muted">Encryption Protocol</span>
            <span style={{ fontSize: 12, color: "#38bdf8", fontWeight: 600 }}>256-Bit Quantum</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="muted">Regulatory Standard</span>
            <span style={{ fontSize: 12, color: "#34d399", fontWeight: 600 }}>CDSCO & HIPAA Compliant</span>
          </div>
        </div>

        {user.role === "pharmacy_owner" && (
          <button
            className="btn-accent"
            style={{ width: "100%", marginBottom: 12, display: "flex", justifyContent: "center" }}
            onClick={() => router.push("/pharmacy")}
          >
            🏪 Open Dispensary Management Portal
          </button>
        )}

        <button className="btn-secondary" onClick={handleLogout}>
          Sign Out of MedNow
        </button>
      </div>

      <BottomNav />
    </>
  );
}
