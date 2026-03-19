export function BrandGuidelines() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#ECEFF3", minHeight: "100vh", padding: "48px" }}>
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "44px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <span style={{ color: "#E9FF60", background: "#0B0F14", padding: "4px 10px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", borderRadius: "4px" }}>BS / BRAND / 04</span>
            <span style={{ color: "#8A939E", fontSize: "11px", letterSpacing: "0.1em" }}>// BRAND GUIDELINES</span>
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "-0.03em", color: "#0B0F14", margin: 0 }}>BRAND GUIDELINES</h1>
          <p style={{ color: "#8A939E", fontSize: "13px", marginTop: "6px", letterSpacing: "0.05em" }}>[ USAGE RULES · VOICE · MOTION · APPLICATIONS ]</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>

          {/* Color rules */}
          <div style={{ borderRadius: "20px", padding: "32px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "20px", fontWeight: 600 }}>COLOR USAGE RULES</div>
            {[
              { rule: "01", title: "Signal Lime is a signal, not paint.", desc: "Reserve #E9FF60 for CTA principal, active states, and key highlights only. Never use it as a general background or decorative fill." },
              { rule: "02", title: "Graphite Black anchors the system.", desc: "Use #0B0F14 for hero panels, top nav, and high-contrast blocks. It grounds the neomorphic surfaces." },
              { rule: "03", title: "Cloud Surface is the default canvas.", desc: "#ECEFF3 is the primary background for all modules, cards, and panels — the base from which neomorphism projects." },
              { rule: "04", title: "Alloy Gray carries metadata.", desc: "#8A939E handles labels, secondary text, codes, and system nomenclature. Never primary actions." },
            ].map(r => (
              <div key={r.rule} style={{ marginBottom: "18px", paddingBottom: "18px", borderBottom: "1px solid #DCE1E7" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#0B0F14", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: "9px", fontWeight: 800, color: "#E9FF60" }}>{r.rule}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#0B0F14", marginBottom: "4px" }}>{r.title}</div>
                    <div style={{ fontSize: "11px", color: "#5D6B78", lineHeight: 1.6 }}>{r.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Symbol rules + motion */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ borderRadius: "20px", padding: "32px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "16px", fontWeight: 600 }}>SYMBOL GRAMMAR RULES</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {[
                  { sym: "[ ]", rule: "Frames cards, chips, titles. Used to contain or label." },
                  { sym: "*", rule: "Marks origin or a key moment. Appears only in important events." },
                  { sym: "//", rule: "Dividers, progression, navigation steps. Never ornamental." },
                  { sym: "•", rule: "Nodes, steps, pagination, activity. Ideal for sequence." },
                  { sym: "<_>", rule: "Tech modules, settings, system areas. Backend language." },
                ].map(s => (
                  <div key={s.sym} style={{ padding: "12px", background: "#F7F8FA", borderRadius: "10px", border: "1px solid #DCE1E7" }}>
                    <div style={{ fontSize: "18px", fontWeight: 800, color: "#0B0F14", fontFamily: "monospace", marginBottom: "6px" }}>{s.sym}</div>
                    <div style={{ fontSize: "10px", color: "#5D6B78", lineHeight: 1.5 }}>{s.rule}</div>
                  </div>
                ))}
                <div style={{ padding: "12px", background: "#0B0F14", borderRadius: "10px" }}>
                  <div style={{ fontSize: "10px", color: "#E9FF60", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "6px" }}>RULE ZERO</div>
                  <div style={{ fontSize: "10px", color: "#5D6B78", lineHeight: 1.5 }}>Every symbol must have a function. No ornament without role.</div>
                </div>
              </div>
            </div>

            <div style={{ borderRadius: "20px", padding: "28px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "16px", fontWeight: 600 }}>MOTION PRINCIPLES</div>
              <div style={{ display: "flex", gap: "10px" }}>
                {[{ v: "120–220ms", l: "Transition duration" }, { v: "ease-out", l: "Easing curve" }, { v: "0px", l: "No spring bounce" }].map(m => (
                  <div key={m.l} style={{ flex: 1, padding: "12px", background: "#F7F8FA", borderRadius: "10px", textAlign: "center", border: "1px solid #DCE1E7" }}>
                    <div style={{ fontSize: "13px", fontWeight: 800, color: "#0B0F14" }}>{m.v}</div>
                    <div style={{ fontSize: "9px", color: "#8A939E", marginTop: "4px", letterSpacing: "0.08em" }}>{m.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "12px", padding: "12px 14px", background: "#F7F8FA", borderRadius: "10px", fontSize: "10px", color: "#5D6B78", lineHeight: 1.5, border: "1px solid #DCE1E7" }}>
                Neomorphic surfaces may accent hover/press states with <strong style={{ color: "#0B0F14" }}>subtle shadow depth increase</strong> to simulate material response. No elastic, no bounce, no cartoon physics.
              </div>
            </div>
          </div>

          {/* Voice & Tone */}
          <div style={{ borderRadius: "20px", padding: "32px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "20px", fontWeight: 600 }}>VOICE & TONE SYSTEM</div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
              {["TECHNICAL", "PRECISE", "MYSTERIOUS", "INDUSTRIAL", "CULTURAL"].map(adj => (
                <span key={adj} style={{ padding: "6px 14px", background: "#0B0F14", borderRadius: "6px", fontSize: "10px", fontWeight: 700, color: "#8A939E", letterSpacing: "0.1em" }}>{adj}</span>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ padding: "16px", background: "#F7F8FA", borderRadius: "12px", border: "1px solid #DCE1E7" }}>
                <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.15em", marginBottom: "10px", fontWeight: 600 }}>✓ USE</div>
                {["[ initializing archive ]", "Drop 04 · SS25 · Active", "BS-ARC-041 // Operative", "ENTER SYSTEM", "material · fit · edition"].map(ex => (
                  <div key={ex} style={{ fontSize: "11px", color: "#0B0F14", fontFamily: "monospace", marginBottom: "6px", padding: "4px 8px", background: "#ECEFF3", borderRadius: "4px" }}>{ex}</div>
                ))}
              </div>
              <div style={{ padding: "16px", background: "#F7F8FA", borderRadius: "12px", border: "1px solid #DCE1E7" }}>
                <div style={{ fontSize: "9px", color: "#BCC5CE", letterSpacing: "0.15em", marginBottom: "10px", fontWeight: 600 }}>✗ AVOID</div>
                {["Shop Now!", "🔥 Hot new drop", "Exclusive collection!", "Limited time offer", "You might also like"].map(ex => (
                  <div key={ex} style={{ fontSize: "11px", color: "#BCC5CE", fontFamily: "monospace", marginBottom: "6px", padding: "4px 8px", background: "#ECEFF3", borderRadius: "4px", textDecoration: "line-through" }}>{ex}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Applications */}
          <div style={{ borderRadius: "20px", padding: "32px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "20px", fontWeight: 600 }}>SAMPLE APPLICATIONS</div>
            {/* Social post mock */}
            <div style={{ marginBottom: "16px" }}>
              <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.1em", marginBottom: "8px" }}>// SOCIAL POST</div>
              <div style={{ borderRadius: "14px", background: "#0B0F14", padding: "20px", display: "flex", gap: "14px", alignItems: "center" }}>
                <div style={{ width: "60px", height: "60px", borderRadius: "12px", background: "rgba(233,255,96,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: "24px", color: "#E9FF60", fontWeight: 900 }}>*</span>
                </div>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 800, color: "#ECEFF3", letterSpacing: "-0.01em" }}>DROP 04 // NOW LIVE</div>
                  <div style={{ fontSize: "11px", color: "#5D6B78", marginTop: "4px" }}>Operative Archive · SS25 · 3 pieces</div>
                  <div style={{ marginTop: "8px", display: "flex", gap: "6px" }}>
                    <span style={{ fontSize: "9px", background: "#E9FF60", color: "#0B0F14", padding: "2px 8px", borderRadius: "4px", fontWeight: 700 }}>[ ENTER SYSTEM ]</span>
                    <span style={{ fontSize: "9px", color: "#5D6B78", padding: "2px 8px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.08)", letterSpacing: "0.08em" }}>BS-D04</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Business card mock */}
            <div>
              <div style={{ fontSize: "9px", color: "#8A939E", letterSpacing: "0.1em", marginBottom: "8px" }}>// BUSINESS CARD</div>
              <div style={{ borderRadius: "14px", background: "#0B0F14", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                    <svg width="20" height="20" viewBox="0 0 48 48" fill="none">
                      <rect width="48" height="48" rx="10" fill="#E9FF60"/>
                      <text x="24" y="33" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="26" fill="#0B0F14">*</text>
                    </svg>
                    <span style={{ fontSize: "12px", fontWeight: 800, color: "#ECEFF3", letterSpacing: "-0.01em" }}>BOLD STAR</span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#ECEFF3", fontWeight: 600 }}>Operative Role</div>
                  <div style={{ fontSize: "10px", color: "#5D6B78", marginTop: "2px" }}>name@boldstar.system</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "9px", color: "#293340", fontFamily: "monospace", letterSpacing: "0.08em" }}>boldstar.system</div>
                  <div style={{ fontSize: "9px", color: "#293340", fontFamily: "monospace", letterSpacing: "0.08em" }}>v1.0.0 *</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Anti-patterns */}
        <div style={{ marginTop: "20px", borderRadius: "16px", padding: "24px 32px", boxShadow: "6px 6px 14px rgba(0,0,0,0.09), -4px -4px 10px rgba(255,255,255,0.85)", background: "#ECEFF3", display: "flex", gap: "40px", alignItems: "flex-start" }}>
          <div style={{ minWidth: "120px" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "4px", fontWeight: 600 }}>ANTI-PATTERNS</div>
            <div style={{ fontSize: "10px", color: "#BCC5CE", letterSpacing: "0.08em" }}>NEVER DO</div>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", flex: 1 }}>
            {["Glow excess / neon effects", "Glassmorphism generic", "Decorative symbols without function", "Elastic / bounce animations", "Signal Lime as background fill", "Comic / casual microcopy"].map(a => (
              <div key={a} style={{ padding: "8px 14px", background: "#F7F8FA", borderRadius: "8px", fontSize: "10px", color: "#BCC5CE", border: "1px solid #DCE1E7", display: "flex", gap: "6px", alignItems: "center" }}>
                <span style={{ color: "#BCC5CE", fontSize: "12px" }}>✗</span>{a}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
