"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../lib/api";
import { useAuth } from "../../lib/AuthContext";
import ProductCard from "../../components/ProductCard";
import BottomNav from "../../components/BottomNav";

const FALLBACK_LOCATION = { lat: 22.31, lng: 73.19 };

const CATEGORY_ICONS = {
  "Pain Relief": "💊",
  Allergy: "🤧",
  Wellness: "✨",
  "Digestive Health": "🌿",
  Antibiotics: "💉",
  "Cold & Cough": "🤒",
};

export default function BrowsePage() {
  const router = useRouter();
  const { ready, token, user } = useAuth();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [location, setLocation] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation(FALLBACK_LOCATION);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLocation(FALLBACK_LOCATION),
      { timeout: 4000 }
    );
  }, []);

  const runSearch = useCallback(
    async (q) => {
      if (!location) return;
      setLoading(true);
      setError("");
      try {
        const data = await api.searchMedicines(q, location.lat, location.lng);
        setResults(data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [location]
  );

  useEffect(() => {
    if (location) runSearch(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  function handleSubmit(e) {
    e.preventDefault();
    runSearch(query);
  }

  const categories = useMemo(() => {
    const set = new Set(results.map((r) => r.medicine.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [results]);

  const visibleResults = useMemo(() => {
    if (activeCategory === "All") return results;
    return results.filter((r) => r.medicine.category === activeCategory);
  }, [results, activeCategory]);

  return (
    <>
      <div className="topbar">
        <div className="topbar-brand">
          <div className="topbar-logo-icon">⚡</div>
          <div>
            <h1 className="topbar-title">MedNow Grid</h1>
            <div className="topbar-status">
              <span className="live-pulse-dot" />
              <span>Vadodara Dispensary Grid</span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="pill" style={{ fontSize: 11, padding: "3px 9px" }}>
            <span>⚡ 12m Fleet</span>
          </div>
        </div>
      </div>

      <div className="page" style={{ paddingBottom: 16 }}>
        {/* Futuristic Grid Broadcast Banner */}
        <div
          style={{
            background: "linear-gradient(90deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.12) 100%)",
            border: "1px solid rgba(56, 189, 248, 0.2)",
            borderRadius: 14,
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
            backdropFilter: "blur(12px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16 }}>❄️</span>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: "#34d399", margin: 0, textTransform: "uppercase" }}>
                Cold-Chain Verified (2.8°C)
              </p>
              <p style={{ fontSize: 11, color: "var(--muted)", margin: 0 }}>
                Hospital-grade dispatch to your doorstep
              </p>
            </div>
          </div>
          <span style={{ fontSize: 12, fontWeight: 800, color: "#38bdf8" }}>99.9% CDSCO</span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <div style={{ position: "relative", flex: 1 }}>
            <span
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--muted)",
                fontSize: 15,
                pointerEvents: "none",
              }}
            >
              🔍
            </span>
            <input
              className="input"
              style={{ marginBottom: 0, paddingLeft: 40 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicines, salts, brands..."
            />
          </div>
          <button className="btn-accent" type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {/* Categories Chips */}
        {categories.length > 1 && (
          <div className="chip-row">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`chip ${activeCategory === cat ? "chip-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat !== "All" && <span style={{ marginRight: 6 }}>{CATEGORY_ICONS[cat] || "💊"}</span>}
                {cat}
              </button>
            ))}
          </div>
        )}

        {!location && (
          <p className="muted" style={{ display: "flex", alignItems: "center", gap: 6, margin: "8px 0" }}>
            <span className="live-pulse-dot" style={{ background: "#38bdf8" }} />
            Synchronizing GPS dispensary coordinates...
          </p>
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div className="live-pulse-dot" style={{ margin: "0 auto 10px", width: 14, height: 14 }} />
            <p className="muted">Scanning nearby pharmacies for real-time stock...</p>
          </div>
        )}

        {error && <p className="error-text">{error}</p>}

        {!loading && location && visibleResults.length === 0 && (
          <div className="empty-state">
            <span style={{ fontSize: 32, display: "block", marginBottom: 10 }}>📦</span>
            <h3>No medicines found</h3>
            <p>Try searching for a different drug name, salt, or generic brand.</p>
          </div>
        )}

        {/* Product Grid */}
        <div className="product-grid">
          {visibleResults.map((r) => (
            <ProductCard
              key={r.medicine._id}
              result={r}
              icon={CATEGORY_ICONS[r.medicine.category] || "💊"}
            />
          ))}
        </div>
      </div>

      <BottomNav />
    </>
  );
}