import React, { useState, useEffect } from "react";

const NAVY = "#0A1931";
const GOLD = "#FFC300";

export default function App() {
  const [activeTab, setActiveTab] = useState("flights");
  const [searchFrom, setSearchFrom] = useState("JNB");
  const [searchTo, setSearchTo] = useState("CPT");
  const [departDate, setDepartDate] = useState("2026-12-06");
  const [returnDate, setReturnDate] = useState("");
  const [travellers, setTravellers] = useState(1);
  const [showQuote, setShowQuote] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", notes: "" });
  const [docType, setDocType] = useState("sa");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined" && !document.getElementById("tailwind-cdn")) {
      const s = document.createElement("script");
      s.id = "tailwind-cdn";
      s.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(s);
    }
  }, []);

  const tabLabel = activeTab === "flights" ? "Flight" : activeTab === "stays" ? "Hotel / Stay" : activeTab === "cars" ? "Car Hire" : activeTab === "shuttles" ? "Shuttle" : activeTab === "buses" ? "Bus" : "Train";

  const handleSearch = () => {
    // No fake prices. Search just opens the real quote request.
    setShowQuote(true);
    setSubmitted(false);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const msg =
      `*NEW QUOTE REQUEST - Khilane Travel*%0A%0A` +
      `*Type:* ${tabLabel}%0A` +
      `*From:* ${searchFrom}%0A` +
      `*To:* ${searchTo}%0A` +
      `*Depart:* ${departDate}%0A` +
      `*Return:* ${returnDate || "One way / Not specified"}%0A` +
      `*Travellers:* ${travellers}%0A%0A` +
      `*Name:* ${form.firstName} ${form.lastName}%0A` +
      `*Email:* ${form.email}%0A` +
      `*Phone:* ${form.phone}%0A` +
      `*Notes:* ${form.notes || "-"}%0A%0A` +
      `Please send me a real quote for this trip.`;
    window.open(`https://wa.me/27724573419?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const inputStyle = { width: "100%", height: 48, borderRadius: 12, border: "1px solid #e2e8f0", padding: "0 16px", marginTop: 6, fontSize: 14, fontWeight: 600 };

  return (
    <div style={{ minHeight: "100vh", background: "#F6F7FB", fontFamily: "Inter, system-ui, sans-serif", color: "#0f172a" }}>
      <div style={{ background: GOLD, color: NAVY, textAlign: "center", padding: "10px", fontSize: 12, fontWeight: 900 }}>
        🇿🇦 ALL PRICES IN SOUTH AFRICAN RAND (ZAR) — WE SEND YOU A REAL QUOTE BEFORE YOU PAY 🇿🇦
      </div>

      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1150, margin: "0 auto", padding: "0 20px", height: 64, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: NAVY, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>K</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 18, color: NAVY }}>Khilane Travel ✈️</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Flights • Hotels • Car Hire • Shuttles • Buses • Trains — Real quotes in ZAR</div>
            </div>
          </div>
          <a href="https://wa.me/27724573419" target="_blank" rel="noopener noreferrer" style={{ padding: "8px 16px", borderRadius: 999, background: "#25D366", color: "white", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>WhatsApp 0724573419</a>
        </div>
      </header>

      <main style={{ maxWidth: 1150, margin: "0 auto", padding: 20 }}>
        <div style={{ background: "white", borderRadius: 24, border: "1px solid #e2e8f0", padding: 24 }}>
          <div style={{ display: "flex", gap: 6, background: "#f8fafc", padding: 4, borderRadius: 999, width: "fit-content", flexWrap: "wrap" }}>
            {[{ id: "flights", l: "Flights" }, { id: "stays", l: "Hotels" }, { id: "cars", l: "Car Hire" }, { id: "shuttles", l: "Shuttles" }, { id: "buses", l: "Buses" }, { id: "trains", l: "Trains" }].map((t) => (
              <button key={t.id} onClick={() => { setActiveTab(t.id); setShowQuote(false); setSubmitted(false); }} style={{ height: 36, padding: "0 18px", borderRadius: 999, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 12, background: activeTab === t.id ? NAVY : "transparent", color: activeTab === t.id ? "white" : "#475569" }}>{t.l}</button>
            ))}
          </div>

          <div style={{ marginTop: 24, display: "grid", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>From / City</label><input value={searchFrom} onChange={(e) => setSearchFrom(e.target.value)} placeholder="JNB, CPT, DUR..." style={inputStyle} /></div>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>To</label><input value={searchTo} onChange={(e) => setSearchTo(e.target.value)} placeholder="CPT, DUR, JNB..." style={inputStyle} /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>Depart</label><input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} style={inputStyle} /></div>
              <div><label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>Return (optional)</label><input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} style={inputStyle} /></div>
            </div>
            <div>
              <label style={{ fontSize: 10, fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>Travellers</label>
              <input type="number" min="1" max="20" value={travellers} onChange={(e) => setTravellers(e.target.value)} style={inputStyle} />
            </div>
            <button onClick={handleSearch} style={{ height: 52, borderRadius: 999, background: NAVY, color: "white", fontWeight: 800, fontSize: 14, border: "none", cursor: "pointer" }}>Get a Real Quote — No Payment Yet</button>
            <p style={{ fontSize: 12, color: "#64748b", textAlign: "center", margin: 0 }}>We do not show example prices. Tell us where you want to go and we will check the live price and send you a real quote in ZAR before you pay anything.</p>
          </div>
        </div>

        {showQuote && (
          <div style={{ marginTop: 24, background: "white", borderRadius: 24, border: "1px solid #e2e8f0", padding: 24 }}>
            <h2 style={{ fontWeight: 900, fontSize: 18, color: NAVY, margin: 0 }}>Request a Real Quote — {tabLabel}</h2>
            <p style={{ fontSize: 13, color: "#475569", marginTop: 8 }}>{searchFrom} → {searchTo} • Depart {departDate || "-"} {returnDate ? `• Return ${returnDate}` : "• One way"} • {travellers} traveller(s)</p>
            <p style={{ fontSize: 12, color: "#dc2626", background: "#fef2f2", border: "1px solid #fecaca", padding: 10, borderRadius: 10 }}>This is a quote request only. It is NOT a booking and NOT a payment. We will confirm the real price and availability first.</p>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ fontWeight: 900, fontSize: 20, color: NAVY }}>Quote Request Sent ✓</div>
                <p style={{ fontSize: 13, color: "#475569" }}>Thank you, {form.firstName || "friend"}. We opened WhatsApp with your details.<br />We will reply with a real quote in ZAR. Please do not pay until we confirm the price.</p>
                <a href="https://wa.me/27724573419" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "10px 20px", borderRadius: 999, background: "#25D366", color: "white", fontWeight: 700, textDecoration: "none" }}>Open WhatsApp — 0724573419</a>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} style={{ display: "grid", gap: 12, marginTop: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <input required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First Name *" style={inputStyle} />
                  <input required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last Name *" style={inputStyle} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <button type="button" onClick={() => setDocType("sa")} style={{ height: 48, borderRadius: 12, border: "1px solid #e2e8f0", background: docType === "sa" ? NAVY : "white", color: docType === "sa" ? "white" : "#0f172a", fontWeight: 700, cursor: "pointer" }}>SA ID</button>
                  <button type="button" onClick={() => setDocType("passport")} style={{ height: 48, borderRadius: 12, border: "1px solid #e2e8f0", background: docType === "passport" ? NAVY : "white", color: docType === "passport" ? "white" : "#0f172a", fontWeight: 700, cursor: "pointer" }}>Passport</button>
                </div>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email for your quote *" style={inputStyle} />
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone / WhatsApp *" style={inputStyle} />
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any notes? e.g. preferred time, hotel type, luggage, children..." style={{ ...inputStyle, height: 80, padding: 14, fontFamily: "inherit" }} />
                <button type="submit" style={{ height: 52, borderRadius: 999, background: GOLD, color: NAVY, fontWeight: 800, fontSize: 14, border: "none", cursor: "pointer" }}>Send Quote Request via WhatsApp</button>
                <p style={{ fontSize: 11, color: "#64748b", textAlign: "center", margin: 0 }}>Or email us: info@khilanetravel.co.za • WhatsApp: 0724573419</p>
              </form>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
