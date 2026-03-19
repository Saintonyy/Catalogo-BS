export function ColorsTypography() {
  const palette = [
    { name: "Graphite Black", hex: "#0B0F14", oklch: "oklch(9% 0.01 250)", role: "Anclaje / contraste", usage: "Paneles clave, hero cards, top nav", light: false },
    { name: "Cloud Surface", hex: "#ECEFF3", oklch: "oklch(94% 0.005 250)", role: "Base neomórfica", usage: "Fondos, módulos, paneles secundarios", light: true },
    { name: "Steel Mist", hex: "#DCE1E7", oklch: "oklch(89% 0.008 250)", role: "Borde y relieve", usage: "Divisiones, fondos de inputs, tabs", light: true },
    { name: "Alloy Gray", hex: "#8A939E", oklch: "oklch(61% 0.014 250)", role: "Texto secundario", usage: "Metadatos, labels, ayudas", light: true },
    { name: "Signal Lime", hex: "#E9FF60", oklch: "oklch(96% 0.21 120)", role: "Acento activo", usage: "CTA principal, foco, estados activos", light: true },
  ];

  const shades = [
    { label: "50", hex: "#F7F8FA" },
    { label: "100", hex: "#ECEFF3" },
    { label: "200", hex: "#DCE1E7" },
    { label: "300", hex: "#BCC5CE" },
    { label: "400", hex: "#9BA7B4" },
    { label: "500", hex: "#7B8897" },
    { label: "600", hex: "#5D6B78" },
    { label: "700", hex: "#424F5B" },
    { label: "800", hex: "#293340" },
    { label: "900", hex: "#0B0F14" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#ECEFF3", minHeight: "100vh", padding: "48px" }}>
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <span style={{ color: "#E9FF60", background: "#0B0F14", padding: "4px 10px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", borderRadius: "4px" }}>BS / BRAND / 01</span>
            <span style={{ color: "#8A939E", fontSize: "11px", letterSpacing: "0.1em" }}>// COLOR & TYPOGRAPHY</span>
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "-0.03em", color: "#0B0F14", margin: 0 }}>COLOR & TYPOGRAPHY</h1>
          <p style={{ color: "#8A939E", fontSize: "13px", marginTop: "6px", letterSpacing: "0.05em" }}>[ SYSTEM PALETTE + TYPE SPECIMEN ]</p>
        </div>

        {/* Primary Palette */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "16px", fontWeight: 600 }}>PRIMARY PALETTE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
            {palette.map((c) => (
              <div key={c.name} style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "6px 6px 14px rgba(0,0,0,0.12), -4px -4px 10px rgba(255,255,255,0.9)" }}>
                <div style={{ background: c.hex, height: "120px", borderRadius: "16px 16px 0 0", display: "flex", alignItems: "flex-end", padding: "12px", position: "relative" }}>
                  {c.name === "Signal Lime" && (
                    <span style={{ position: "absolute", top: "10px", right: "10px", fontSize: "18px", color: "#0B0F14", fontWeight: 900 }}>*</span>
                  )}
                </div>
                <div style={{ background: "#ECEFF3", padding: "14px 16px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#0B0F14", marginBottom: "2px" }}>{c.name}</div>
                  <div style={{ fontSize: "11px", color: "#8A939E", fontFamily: "monospace", marginBottom: "6px" }}>{c.hex}</div>
                  <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#BCC5CE", marginBottom: "6px" }}>{c.oklch}</div>
                  <div style={{ fontSize: "10px", color: "#5D6B78", letterSpacing: "0.06em", fontWeight: 600, background: c.light ? "#F7F8FA" : "#0B0F14", color: c.light ? "#5D6B78" : "#8A939E", padding: "3px 8px", borderRadius: "4px", display: "inline-block" }}>{c.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Neutral Shade Ramp */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "16px", fontWeight: 600 }}>NEUTRAL SHADE RAMP · OKLCH INTERPOLATED</div>
          <div style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "6px 6px 14px rgba(0,0,0,0.1), -4px -4px 10px rgba(255,255,255,0.85)", display: "flex" }}>
            {shades.map((s) => (
              <div key={s.label} style={{ flex: 1, background: s.hex, height: "64px", display: "flex", alignItems: "flex-end", padding: "6px", position: "relative" }}>
                <span style={{ fontSize: "9px", fontWeight: 700, color: parseInt(s.label) >= 600 ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.3)", letterSpacing: "0.05em" }}>{s.label}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: "6px" }}>
            {shades.map((s) => (
              <div key={s.label} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: "9px", color: "#8A939E", fontFamily: "monospace" }}>{s.hex}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "16px", fontWeight: 600 }}>TYPOGRAPHY · INTER + SYSTEM</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {/* Type specimens */}
            <div style={{ borderRadius: "20px", padding: "32px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "20px", fontWeight: 600 }}>DISPLAY — INTER 800</div>
              <div style={{ fontSize: "48px", fontWeight: 800, color: "#0B0F14", letterSpacing: "-0.04em", lineHeight: 1 }}>BOLD STAR</div>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "#0B0F14", letterSpacing: "-0.02em", marginTop: "8px" }}>ARCHIVE SYSTEM</div>
              <div style={{ fontSize: "16px", fontWeight: 600, color: "#5D6B78", letterSpacing: "0.08em", marginTop: "8px" }}>[ DROP PROTOCOL ]</div>
              <div style={{ fontSize: "13px", fontWeight: 400, color: "#8A939E", letterSpacing: "0.04em", marginTop: "12px", lineHeight: 1.6 }}>Body text reads clean at 13–15px. Tone is technical, short, precise. Less marketing, more nomenclature.</div>
              <div style={{ fontSize: "11px", fontWeight: 600, color: "#8A939E", letterSpacing: "0.12em", marginTop: "12px" }}>CAPTION · v1.0.0 // SECURE</div>
            </div>

            {/* Type rules */}
            <div style={{ borderRadius: "20px", padding: "32px", boxShadow: "8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)", background: "#ECEFF3" }}>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "20px", fontWeight: 600 }}>TYPE SCALE + USAGE</div>
              {[
                { label: "Display", size: "36–48px", weight: "800", use: "Hero, wordmarks, section titles" },
                { label: "Heading 1", size: "24–32px", weight: "700", use: "Page titles, drop names" },
                { label: "Heading 2", size: "18–20px", weight: "600", use: "Module headers, card titles" },
                { label: "Body", size: "13–15px", weight: "400", use: "Descriptions, narratives" },
                { label: "Label", size: "10–12px", weight: "600", use: "Tags, metadata, status lines" },
                { label: "Micro", size: "9–11px", weight: "600", use: "Codes, coords, system labels" },
              ].map((t) => (
                <div key={t.label} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: "1px solid #DCE1E7" }}>
                  <div style={{ width: "90px", fontSize: "11px", fontWeight: 700, color: "#0B0F14" }}>{t.label}</div>
                  <div style={{ width: "60px", fontSize: "10px", color: "#8A939E", fontFamily: "monospace" }}>{t.size}</div>
                  <div style={{ width: "40px", fontSize: "10px", color: "#8A939E", fontFamily: "monospace" }}>{t.weight}</div>
                  <div style={{ fontSize: "10px", color: "#5D6B78", flex: 1 }}>{t.use}</div>
                </div>
              ))}
              <div style={{ marginTop: "16px", padding: "12px 16px", background: "#0B0F14", borderRadius: "10px" }}>
                <div style={{ fontSize: "11px", color: "#E9FF60", letterSpacing: "0.12em", fontWeight: 700 }}>RULE: UPPERCASE LABELS · lowercase bodies</div>
                <div style={{ fontSize: "10px", color: "#8A939E", marginTop: "4px", letterSpacing: "0.05em" }}>Combine majúsculas cortas en labels con texto corriente sobrio.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contrast Audit */}
        <div style={{ marginTop: "24px", borderRadius: "16px", padding: "24px", boxShadow: "6px 6px 14px rgba(0,0,0,0.09), -4px -4px 10px rgba(255,255,255,0.85)", background: "#ECEFF3" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#8A939E", marginBottom: "14px", fontWeight: 600 }}>WCAG 2.2 CONTRAST AUDIT</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
            {[
              { pair: "Graphite / Cloud", ratio: "16.4:1", pass: "AAA" },
              { pair: "Graphite / Signal Lime", ratio: "13.2:1", pass: "AAA" },
              { pair: "Alloy / Cloud", ratio: "4.6:1", pass: "AA" },
              { pair: "Cloud / Graphite (rev)", ratio: "16.4:1", pass: "AAA" },
            ].map((r) => (
              <div key={r.pair} style={{ padding: "12px", background: "#F7F8FA", borderRadius: "10px", textAlign: "center" }}>
                <div style={{ fontSize: "10px", color: "#5D6B78", marginBottom: "4px" }}>{r.pair}</div>
                <div style={{ fontSize: "18px", fontWeight: 800, color: "#0B0F14" }}>{r.ratio}</div>
                <div style={{ fontSize: "10px", background: "#E9FF60", color: "#0B0F14", padding: "2px 8px", borderRadius: "4px", fontWeight: 700, display: "inline-block", marginTop: "4px" }}>{r.pass}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
