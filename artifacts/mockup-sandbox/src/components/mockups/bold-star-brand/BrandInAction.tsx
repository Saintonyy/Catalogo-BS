export function BrandInAction() {
  const products = [
    { code: "BS-ARC-041", name: "Operative Hoodie", price: "$195", status: "AVAILABLE", edition: "SS25", tag: "DROP 04" },
    { code: "BS-ARC-039", name: "Signal Cargo", price: "$280", status: "LOW STOCK", edition: "SS25", tag: "DROP 04" },
    { code: "BS-ARC-026", name: "Archive Tee Vol.3", price: "$95", status: "SOLD OUT", edition: "FW24", tag: "DROP 03" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#0B0F14", minHeight: "100vh", overflow: "hidden", position: "relative" }}>
      {/* Top Nav */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", height: "60px", borderBottom: "1px solid rgba(255,255,255,0.06)", position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="10" fill="#E9FF60"/>
            <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#0B0F14">*</text>
          </svg>
          <span style={{ fontSize: "16px", fontWeight: 800, color: "#ECEFF3", letterSpacing: "-0.02em" }}>BOLD STAR</span>
        </div>
        <div style={{ display: "flex", gap: "28px" }}>
          {["HOME", "ARCHIVE", "DROPS", "MANIFESTO"].map(item => (
            <span key={item} style={{ fontSize: "11px", color: "#5D6B78", letterSpacing: "0.12em", fontWeight: 600, cursor: "pointer" }}>{item}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <span style={{ fontSize: "11px", color: "#5D6B78", letterSpacing: "0.1em", cursor: "pointer" }}>[ SAVED ]</span>
          <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ fontSize: "14px", color: "#8A939E" }}>⌀</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ padding: "60px 40px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "10px", color: "#E9FF60", letterSpacing: "0.2em", fontWeight: 700, marginBottom: "20px" }}>* DROP 04 · SS25 · ACTIVE</div>
          <h1 style={{ fontSize: "60px", fontWeight: 800, color: "#ECEFF3", letterSpacing: "-0.04em", lineHeight: 0.95, margin: 0 }}>OPERATIVE<br/>ARCHIVE</h1>
          <div style={{ marginTop: "20px", fontSize: "13px", color: "#5D6B78", lineHeight: 1.7, maxWidth: "380px" }}>A system of garments built for precision and persistence. Every piece is numbered, every edition is final. This is not fashion — this is protocol.</div>
          <div style={{ marginTop: "32px", display: "flex", gap: "12px", alignItems: "center" }}>
            <button style={{ background: "#E9FF60", color: "#0B0F14", border: "none", padding: "14px 32px", borderRadius: "10px", fontSize: "12px", fontWeight: 800, letterSpacing: "0.12em", cursor: "pointer", boxShadow: "0 4px 20px rgba(233,255,96,0.3)" }}>[ ENTER DROP ]</button>
            <button style={{ background: "rgba(255,255,255,0.06)", color: "#8A939E", border: "1px solid rgba(255,255,255,0.08)", padding: "14px 24px", borderRadius: "10px", fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", cursor: "pointer" }}>ARCHIVE →</button>
          </div>
          <div style={{ marginTop: "28px", display: "flex", gap: "24px" }}>
            {[{ v: "3", l: "Active drops" }, { v: "26", l: "Archive refs" }, { v: "SS25", l: "Season" }].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: "22px", fontWeight: 800, color: "#ECEFF3", letterSpacing: "-0.02em" }}>{s.v}</div>
                <div style={{ fontSize: "10px", color: "#5D6B78", letterSpacing: "0.1em", marginTop: "2px" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Hero visual */}
        <div style={{ position: "relative" }}>
          <div style={{ borderRadius: "24px", background: "linear-gradient(135deg, #1a2130 0%, #0f1520 100%)", height: "360px", boxShadow: "0 0 60px rgba(0,0,0,0.5)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "20px", left: "20px", fontSize: "10px", color: "#5D6B78", letterSpacing: "0.1em" }}>BS-ARC-041 · OPERATIVE HOODIE</div>
            <div style={{ position: "absolute", bottom: "20px", right: "20px", background: "#E9FF60", borderRadius: "6px", padding: "6px 12px", fontSize: "10px", fontWeight: 800, color: "#0B0F14", letterSpacing: "0.1em" }}>AVAILABLE</div>
            {/* Placeholder product visual */}
            <svg width="180" height="200" viewBox="0 0 180 200" fill="none">
              <rect x="40" y="10" width="100" height="170" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
              <rect x="10" y="40" width="35" height="80" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
              <rect x="135" y="40" width="35" height="80" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
              <rect x="60" y="30" width="60" height="18" rx="4" fill="rgba(255,255,255,0.06)"/>
              <text x="90" y="125" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="32" fill="rgba(233,255,96,0.15)">*</text>
              <text x="90" y="165" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="9" letterSpacing="3" fill="rgba(255,255,255,0.2)">BOLD STAR</text>
            </svg>
          </div>
        </div>
      </div>

      {/* Product Cards Strip */}
      <div style={{ padding: "0 40px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div style={{ fontSize: "10px", color: "#5D6B78", letterSpacing: "0.15em", fontWeight: 600 }}>[ DROP 04 · ALL PIECES ]</div>
          <div style={{ fontSize: "10px", color: "#E9FF60", letterSpacing: "0.1em", cursor: "pointer" }}>VIEW ALL →</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
          {products.map((p) => (
            <div key={p.code} style={{ borderRadius: "16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", padding: "20px", boxShadow: "inset 2px 2px 6px rgba(0,0,0,0.2), inset -1px -1px 4px rgba(255,255,255,0.02)" }}>
              <div style={{ height: "120px", background: "rgba(255,255,255,0.03)", borderRadius: "10px", marginBottom: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "28px", color: "rgba(233,255,96,0.15)", fontWeight: 900 }}>*</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#ECEFF3" }}>{p.name}</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#ECEFF3" }}>{p.price}</div>
              </div>
              <div style={{ fontSize: "9px", color: "#5D6B78", fontFamily: "monospace", marginBottom: "8px" }}>{p.code} · {p.edition}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.1em", padding: "3px 8px", borderRadius: "4px",
                  background: p.status === "AVAILABLE" ? "rgba(233,255,96,0.12)" : p.status === "LOW STOCK" ? "rgba(255,150,50,0.12)" : "rgba(255,255,255,0.05)",
                  color: p.status === "AVAILABLE" ? "#E9FF60" : p.status === "LOW STOCK" ? "#FFA040" : "#5D6B78"
                }}>{p.status}</span>
                <span style={{ fontSize: "9px", color: "#5D6B78", letterSpacing: "0.08em" }}>{p.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: "10px", color: "#293340", letterSpacing: "0.1em" }}>© BOLD STAR SYSTEM · 2025</div>
        <div style={{ display: "flex", gap: "24px" }}>
          {["ARCHIVE", "DROPS", "MANIFESTO", "ACCOUNT"].map(l => (
            <span key={l} style={{ fontSize: "10px", color: "#293340", letterSpacing: "0.1em", cursor: "pointer" }}>{l}</span>
          ))}
        </div>
        <div style={{ fontSize: "10px", color: "#293340", fontFamily: "monospace" }}>v1.0.0 // SECURE CONNECTION *</div>
      </div>
    </div>
  );
}
