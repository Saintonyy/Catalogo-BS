export function TypographicSystem() {
  const weights = [
    { w: 900, label: 'Black', tracking: '-0.04em', sample: 'BOLD STAR' },
    { w: 700, label: 'Bold', tracking: '-0.02em', sample: 'BOLD STAR' },
    { w: 600, label: 'SemiBold', tracking: '0em', sample: 'BOLD STAR' },
    { w: 400, label: 'Regular', tracking: '0.08em', sample: 'BOLD STAR' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#ECEFF3', minHeight: '100vh', padding: '48px' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>

        {/* Board label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
          <span style={{ background: '#0B0F14', color: '#E9FF60', padding: '4px 10px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', borderRadius: '4px' }}>VAR B</span>
          <span style={{ color: '#8A939E', fontSize: '11px', letterSpacing: '0.1em' }}>// TYPOGRAPHIC SYSTEM — hypothesis: type discipline IS the logo</span>
        </div>

        {/* Primary treatment */}
        <div style={{ marginBottom: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {/* Horizontal */}
          <div style={{ borderRadius: '20px', background: '#0B0F14', padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px', position: 'relative' }}>
            <div style={{ fontSize: '9px', color: '#293340', letterSpacing: '0.15em', fontWeight: 600 }}>01 · HORIZONTAL · PRIMARY</div>
            <div>
              <div style={{ fontSize: '9px', color: '#5D6B78', letterSpacing: '0.1em', marginBottom: '6px', fontFamily: 'monospace' }}>12.03.26</div>
              <div style={{ fontSize: '60px', fontWeight: 900, color: '#ECEFF3', letterSpacing: '-0.04em', lineHeight: 0.9, textTransform: 'uppercase' }}>
                BOLD STAR<span style={{ fontSize: '0.3em', color: '#8A939E', verticalAlign: 'super' }}>®</span>
              </div>
              <div style={{ fontSize: '11px', color: '#5D6B78', letterSpacing: '0.12em', marginTop: '8px', fontFamily: 'monospace' }}>
                [SZN] SS-26 // SG-01 //
              </div>
            </div>
          </div>

          {/* Stacked */}
          <div style={{ borderRadius: '20px', background: '#ECEFF3', padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px', position: 'relative', boxShadow: '8px 8px 20px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)' }}>
            <div style={{ fontSize: '9px', color: '#BCC5CE', letterSpacing: '0.15em', fontWeight: 600 }}>01 · STACKED · SECONDARY</div>
            <div>
              <div style={{ fontSize: '56px', fontWeight: 900, color: '#0B0F14', letterSpacing: '-0.04em', lineHeight: 0.88, textTransform: 'uppercase' }}>
                BOLD<br />STAR<span style={{ fontSize: '0.3em', color: '#8A939E', verticalAlign: 'super' }}>®</span>
              </div>
              <div style={{ fontSize: '10px', color: '#8A939E', letterSpacing: '0.15em', marginTop: '10px', fontFamily: 'monospace' }}>
                © 2026 // MX
              </div>
            </div>
          </div>
        </div>

        {/* Type weight specimens */}
        <div style={{ borderRadius: '16px', background: '#F7F8FA', border: '1px solid #DCE1E7', padding: '28px 32px', marginBottom: '24px' }}>
          <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.15em', marginBottom: '20px', fontWeight: 600 }}>02 · TYPE WEIGHT SCALE — each weight has a role</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {weights.map((w, i) => (
              <div key={w.w} style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '14px 0', borderBottom: i < weights.length - 1 ? '1px solid #DCE1E7' : 'none' }}>
                <div style={{ width: '90px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#0B0F14' }}>{w.label}</div>
                  <div style={{ fontSize: '10px', color: '#8A939E', fontFamily: 'monospace' }}>{w.w}</div>
                </div>
                <div style={{ flex: 1, fontSize: '28px', fontWeight: w.w, color: '#0B0F14', letterSpacing: w.tracking, lineHeight: 1, textTransform: 'uppercase' }}>
                  {w.sample}
                </div>
                <div style={{ fontSize: '9px', color: '#BCC5CE', fontFamily: 'monospace', letterSpacing: '0.06em' }}>{w.tracking || '0em'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Type as identity — compositions */}
        <div style={{ borderRadius: '16px', background: '#F7F8FA', border: '1px solid #DCE1E7', padding: '28px 32px' }}>
          <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.15em', marginBottom: '20px', fontWeight: 600 }}>03 · TYPOGRAPHIC COMPOSITIONS — notation as identity mark</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {[
              { label: 'EDITORIAL', content: () => (
                <div>
                  <div style={{ fontSize: '9px', fontFamily: 'monospace', color: '#8A939E', letterSpacing: '0.1em' }}>DROP 04 // SS-26</div>
                  <div style={{ fontSize: '32px', fontWeight: 900, color: '#0B0F14', letterSpacing: '-0.04em', lineHeight: 0.9, textTransform: 'uppercase' }}>BOLD<br/>STAR®</div>
                </div>
              )},
              { label: 'CONDENSED', content: () => (
                <div>
                  <div style={{ fontSize: '42px', fontWeight: 900, color: '#0B0F14', letterSpacing: '0.04em', lineHeight: 1, textTransform: 'uppercase' }}>B★S</div>
                  <div style={{ fontSize: '9px', fontFamily: 'monospace', color: '#8A939E', letterSpacing: '0.12em', marginTop: '4px' }}>BOLD STAR // v1</div>
                </div>
              )},
              { label: 'SYSTEM TAG', content: () => (
                <div>
                  <div style={{ display: 'inline-block', padding: '4px 10px', background: '#0B0F14', borderRadius: '4px', marginBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#E9FF60', letterSpacing: '0.12em' }}>BS / 04 / SS26</span>
                  </div>
                  <div style={{ fontSize: '11px', fontFamily: 'monospace', color: '#8A939E', letterSpacing: '0.08em' }}>BOLD STAR SYSTEM</div>
                </div>
              )},
            ].map(({ label, content: Content }) => (
              <div key={label} style={{ borderRadius: '12px', background: '#ECEFF3', padding: '20px 24px', boxShadow: '4px 4px 12px rgba(0,0,0,0.08), -3px -3px 8px rgba(255,255,255,0.9)' }}>
                <div style={{ fontSize: '8px', color: '#BCC5CE', letterSpacing: '0.15em', marginBottom: '14px', fontWeight: 600 }}>{label}</div>
                <Content />
              </div>
            ))}
          </div>
          <div style={{ marginTop: '14px', padding: '12px 16px', background: '#ECEFF3', borderRadius: '8px', border: '1px solid #DCE1E7' }}>
            <div style={{ fontSize: '10px', color: '#5D6B78', lineHeight: 1.6 }}>
              <strong style={{ color: '#0B0F14' }}>Hypothesis trade-off:</strong> When type is the logo, the brand communicates through discipline alone — weight, tracking, proportion. Extremely scalable and versatile. The risk: no distinctive mark means lower recognizability at a glance. Best for editorial and print contexts.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
