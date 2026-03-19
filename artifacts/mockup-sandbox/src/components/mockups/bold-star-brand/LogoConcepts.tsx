export function LogoConcepts() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#ECEFF3", minHeight: "100vh", padding: "48px" }}>
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <span style={{ color: "#E9FF60", background: "#0B0F14", padding: "4px 10px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", borderRadius: "4px" }}>BS / BRAND / 02</span>
            <span style={{ color: "#8A939E", fontSize: "11px", letterSpacing: "0.1em" }}>// LOGO CONCEPTS</span>
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "-0.03em", color: "#0B0F14", margin: 0 }}>LOGO CONCEPTS</h1>
          <p style={{ color: "#8A939E", fontSize: "13px", marginTop: "6px", letterSpacing: "0.05em" }}>[ WORDMARK · ICON+TEXT · ICON ONLY · SYMBOL ]</p>
        </div>

        {/* Logo grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>

          {/* 01 Wordmark — Light bg */}
          <div style={{ borderRadius: "20px", padding: "48px", boxShadow: "10px 10px 22px rgba(0,0,0,0.12), -8px -8px 18px rgba(255,255,255,0.95)", background: "#ECEFF3", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", minHeight: "220px" }}>
            <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.2em", alignSelf: "flex-start", marginBottom: "12px", fontWeight: 600 }}>01 · WORDMARK · LIGHT</div>
            <svg width="280" height="60" viewBox="0 0 280 60" fill="none">
              <text x="0" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-2" fill="#0B0F14">BOLD</text>
              <text x="128" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-2" fill="#0B0F14"> STAR</text>
              <circle cx="262" cy="8" r="5" fill="#E9FF60"/>
            </svg>
            <div style={{ fontSize: "11px", color: "#8A939E", letterSpacing: "0.15em", fontWeight: 600 }}>[ BRAND OPERATING SYSTEM ]</div>
          </div>

          {/* 01 Wordmark — Dark bg */}
          <div style={{ borderRadius: "20px", padding: "48px", boxShadow: "10px 10px 22px rgba(0,0,0,0.25)", background: "#0B0F14", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", minHeight: "220px" }}>
            <div style={{ fontSize: "9px", color: "#5D6B78", letterSpacing: "0.2em", alignSelf: "flex-start", marginBottom: "12px", fontWeight: 600 }}>01 · WORDMARK · DARK</div>
            <svg width="280" height="60" viewBox="0 0 280 60" fill="none">
              <text x="0" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-2" fill="#ECEFF3">BOLD</text>
              <text x="128" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-2" fill="#ECEFF3"> STAR</text>
              <circle cx="262" cy="8" r="5" fill="#E9FF60"/>
            </svg>
            <div style={{ fontSize: "11px", color: "#5D6B78", letterSpacing: "0.15em", fontWeight: 600 }}>[ BRAND OPERATING SYSTEM ]</div>
          </div>

          {/* 02 Icon + Text */}
          <div style={{ borderRadius: "20px", padding: "40px", boxShadow: "10px 10px 22px rgba(0,0,0,0.1), -8px -8px 18px rgba(255,255,255,0.9)", background: "#ECEFF3", minHeight: "200px" }}>
            <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.2em", marginBottom: "24px", fontWeight: 600 }}>02 · ICON + TEXT</div>
            <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
              {/* Large */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#0B0F14"/>
                  <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#E9FF60">*</text>
                </svg>
                <div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: "#0B0F14", letterSpacing: "-0.03em", lineHeight: 1 }}>BOLD STAR</div>
                  <div style={{ fontSize: "10px", color: "#8A939E", letterSpacing: "0.12em", fontWeight: 600, marginTop: "3px" }}>SYSTEM</div>
                </div>
              </div>
              {/* Small */}
              <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#0B0F14"/>
                  <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#E9FF60">*</text>
                </svg>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 800, color: "#0B0F14", letterSpacing: "-0.01em" }}>BOLD STAR</div>
                  <div style={{ fontSize: "8px", color: "#8A939E", letterSpacing: "0.12em", fontWeight: 600 }}>SYSTEM</div>
                </div>
              </div>
              {/* Micro */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="18" height="18" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#0B0F14"/>
                  <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#E9FF60">*</text>
                </svg>
                <div style={{ fontSize: "9px", fontWeight: 800, color: "#0B0F14", letterSpacing: "-0.01em" }}>BOLD STAR</div>
              </div>
            </div>
            <div style={{ marginTop: "28px", display: "flex", gap: "12px" }}>
              {/* Dark bg variant */}
              <div style={{ background: "#0B0F14", borderRadius: "12px", padding: "12px 20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#E9FF60"/>
                  <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#0B0F14">*</text>
                </svg>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#ECEFF3", letterSpacing: "-0.01em" }}>BOLD STAR</div>
              </div>
              <div style={{ background: "#E9FF60", borderRadius: "12px", padding: "12px 20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
                  <rect width="48" height="48" rx="12" fill="#0B0F14"/>
                  <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#E9FF60">*</text>
                </svg>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#0B0F14", letterSpacing: "-0.01em" }}>BOLD STAR</div>
              </div>
            </div>
          </div>

          {/* 03 Icon Only + Symbol */}
          <div style={{ borderRadius: "20px", padding: "40px", boxShadow: "10px 10px 22px rgba(0,0,0,0.1), -8px -8px 18px rgba(255,255,255,0.9)", background: "#ECEFF3", minHeight: "200px" }}>
            <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.2em", marginBottom: "24px", fontWeight: 600 }}>03 · ICON ONLY + SYMBOL VARIANTS</div>
            <div style={{ display: "flex", gap: "20px", alignItems: "flex-end", flexWrap: "wrap" }}>
              {/* Square icons */}
              {[80, 56, 36, 24].map(size => (
                <div key={size} style={{ textAlign: "center" }}>
                  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
                    <rect width="48" height="48" rx={size * 0.25} fill="#0B0F14"/>
                    <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#E9FF60">*</text>
                  </svg>
                  <div style={{ fontSize: "9px", color: "#BCC5CE", marginTop: "6px" }}>{size}px</div>
                </div>
              ))}
              <div style={{ width: "1px", height: "80px", background: "#DCE1E7", margin: "0 8px" }} />
              {/* Round icon */}
              {[80, 56, 36].map(size => (
                <div key={size} style={{ textAlign: "center" }}>
                  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="24" fill="#0B0F14"/>
                    <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#E9FF60">*</text>
                  </svg>
                  <div style={{ fontSize: "9px", color: "#BCC5CE", marginTop: "6px" }}>{size}px</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "24px" }}>
              <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.15em", marginBottom: "12px", fontWeight: 600 }}>04 · SYMBOL GRAMMAR</div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {[
                  { sym: "[ ]", desc: "encuadre" },
                  { sym: "*", desc: "origen" },
                  { sym: "//", desc: "flujo" },
                  { sym: "•", desc: "nodo" },
                  { sym: "<_>", desc: "código" },
                ].map(s => (
                  <div key={s.sym} style={{ padding: "8px 14px", background: "#0B0F14", borderRadius: "8px", textAlign: "center" }}>
                    <div style={{ fontSize: "16px", fontWeight: 700, color: "#E9FF60", fontFamily: "monospace" }}>{s.sym}</div>
                    <div style={{ fontSize: "9px", color: "#5D6B78", marginTop: "3px", letterSpacing: "0.08em" }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Size clearspace */}
        <div style={{ marginTop: "20px", borderRadius: "16px", padding: "24px 32px", boxShadow: "6px 6px 14px rgba(0,0,0,0.09), -4px -4px 10px rgba(255,255,255,0.85)", background: "#ECEFF3", display: "flex", gap: "40px", alignItems: "center" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", fontWeight: 600, whiteSpace: "nowrap" }}>CLEARSPACE RULE</div>
          <div style={{ fontSize: "12px", color: "#5D6B78", lineHeight: 1.6 }}>Maintain minimum clearspace of <strong style={{ color: "#0B0F14" }}>1× icon height</strong> on all sides. Never place the logo over a busy texture or reduce below <strong style={{ color: "#0B0F14" }}>18px</strong> in height. Never alter colors outside of the approved palette — Graphite Black, Cloud Surface, and Signal Lime only.</div>
          <div style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
            <div style={{ padding: "8px 14px", background: "#F7F8FA", borderRadius: "8px", fontSize: "10px", color: "#8A939E", textAlign: "center", border: "1px solid #DCE1E7" }}><div style={{ color: "#0B0F14", fontWeight: 700, marginBottom: "2px" }}>✓ DO</div>Use on brand bg</div>
            <div style={{ padding: "8px 14px", background: "#F7F8FA", borderRadius: "8px", fontSize: "10px", color: "#8A939E", textAlign: "center", border: "1px solid #DCE1E7" }}><div style={{ color: "#BCC5CE", fontWeight: 700, marginBottom: "2px" }}>✗ DON'T</div>Stretch or recolor</div>
          </div>
        </div>
      </div>
    </div>
  );
}
