import React, { useState, useEffect } from "react";

const NAVY = "#0A1931";
const GOLD = "#FFC300";
const API_BASE = "https://khilane-api.onrender.com";

// AFFILIATE LINKS - BookingS - ALL IN ZAR
const LINKS = {
  travelstart: "https://travelstart.zwjlk6.net/k4Xqbx",
  aviasales: "https://www.aviasales.com/?marker=khilanetravel&currency=ZAR",
  bookingTP: "https://search.hotellook.com/hotels?marker=khilanetravel&currency=ZAR&locale=en",
  discoverCars: "https://www.discovercars.com/?a_aid=khilanetravel&currency=ZAR",
  kiwitaxi: "https://kiwitaxi.com/?marker=khilanetravel&currency=ZAR",
  twelveGo: "https://12go.asia/en?marker=khilanetravel&currency=ZAR",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("flights");
  const [searchFrom, setSearchFrom] = useState("JNB");
  const [searchTo, setSearchTo] = useState("CPT");
  const [departDate, setDepartDate] = useState("2026-10-15");
  const [returnDate, setReturnDate] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined" && !document.getElementById("tailwind-cdn")) {
      const s = document.createElement("script");
      s.id = "tailwind-cdn";
      s.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(s);
    }
  }, []);

  const handleSearch = async () => {
    setIsSearching(true);
    try {
      const res = await fetch(`${API_BASE}/api/${activeTab}/search?from=${searchFrom}&to=${searchTo}&depart=${departDate}&return=${returnDate}&currency=ZAR`);
      if (res.ok) {
        const data = await res.json();
        console.log("Real search results:", data);
      }
    } catch (e) {
      console.log("API search failed:", e);
    }
    setTimeout(() => setIsSearching(false), 800);
  };

  const openAffiliateRealBooking = (type) => {
    let link = LINKS.travelstart;
    if (type === "flights") link = `${LINKS.travelstart}?from=${searchFrom}&to=${searchTo}&depart=${departDate}&currency=ZAR`;
    if (type === "flights-global") link = `${LINKS.aviasales}&origin=${searchFrom}&destination=${searchTo}&depart_date=${departDate}`;
    if (type === "stays") link = `${LINKS.bookingTP}&city=${encodeURIComponent(searchTo || searchFrom)}&checkin=${departDate}&checkout=${returnDate || departDate}`;
    if (type === "cars") link = `${LINKS.discoverCars}&city=${encodeURIComponent(searchFrom)}&currency=ZAR`;
    if (type === "shuttles") link = `${LINKS.kiwitaxi}&from=${encodeURIComponent(searchFrom)}&to=${encodeURIComponent(searchTo)}&currency=ZAR`;
    if (type === "buses") link = `${LINKS.twelveGo}&from=${encodeURIComponent(searchFrom)}&to=${encodeURIComponent(searchTo)}&currency=ZAR`;
    if (type === "trains") link = `${LINKS.twelveGo}&from=${encodeURIComponent(searchFrom)}&to=${encodeURIComponent(searchTo)}&currency=ZAR`;
    console.log("Booking VIA AFFILIATE - Opening:", link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F6F7FB", fontFamily: "Inter, system-ui, sans-serif", color: "#0f172a" }}>
      <div style={{ background: GOLD, color: NAVY, textAlign: "center", padding: "10px", fontSize: 12, fontWeight: 900 }}>
        🇿🇦 PRICES IN ZAR - ALL PRICES IN SOUTH AFRICAN RAND - SOUTH AFRICA'S LOWEST PRICES GUARANTEED 🇿🇦
      </div>

      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1150, margin: "0 auto", padding: "0 20px", height: 64, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: NAVY, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>K</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 18, color: NAVY }}>Khilane Travel ✈️</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Flights • Hotels • Car Hire • Shuttles • Buses • Trains - All prices in ZAR</div>
            </div>
          </div>
          <a href="https://wa.me/27724573419" target="_blank" rel="noopener noreferrer" style={{ padding: "8px 16px", borderRadius: 999, background: "#25D366", color: "white", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>WhatsApp 0724573419</a>
        </div>
      </header>

      <main style={{ maxWidth: 1150, margin: "0 auto", padding: 20 }}>
        <div style={{ background: "white", borderRadius: 24, border: "1px solid #e2e8f0", padding: 24 }}>
          <div style={{ display: "flex", gap: 6, background: "#f8fafc", padding: 4, borderRadius: 999, width: "fit-content", flexWrap: "wrap" }}>
            {[
              { id: "flights", l: "Flights" },
              { id: "stays", l: "Hotels" },
              { id: "cars", l: "Car Hire" },
              { id: "shuttles", l: "Shuttles" },
              { id: "buses", l: "Buses" },
              { id: "trains", l: "Trains" },
            ].map((t) => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ height: 36, padding: "0 18px", borderRadius: 999, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 12, background: activeTab === t.id ? NAVY : "transparent", color: activeTab === t.id ? "white" : "#475569" }}>{t.l}</button>
            ))}
          </div>

          <div style={{ marginTop: 24, display: "grid", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>From / City</label><input value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)} placeholder="JNB, CPT, NBO, DXB..." style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid #e2e8f0", padding: "0 16px", marginTop: 6, fontSize: 14, fontWeight: 600 }} /></div>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>To</label><input value={searchTo} onChange={(e) => setSearchTo(e.target.value)} placeholder="CPT, DUR, NBO, DXB..." style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid #e2e8f0", padding: "0 16px", marginTop: 6, fontSize: 14, fontWeight: 600 }} /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>Depart</label><input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid #e2e8f0", padding: "0 16px", marginTop: 6 }} /></div>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>Return</label><input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} style={{ width: "100%", height: 48, borderRadius: 12, border: "1px solid #e2e8f0", padding: "0 16px", marginTop: 6 }} /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <button onClick={handleSearch} style={{ height: 52, borderRadius: 999, background: NAVY, color: "white", fontWeight: 800, fontSize: 14, border: "none", cursor: "pointer" }}>{isSearching ? "Searching REAL API ZAR..." : `Search ${activeTab} - Prices in ZAR`}</button>
              <button onClick={() => openAffiliateRealBooking(activeTab)} style={{ height: 52, borderRadius: 999, background: GOLD, color: NAVY, fontWeight: 800, fontSize: 12, border: "none", cursor: "pointer" }}>More options - All prices in ZAR</button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
