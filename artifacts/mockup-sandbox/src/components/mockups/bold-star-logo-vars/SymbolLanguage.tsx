function StarPath(cx: number, cy: number, r: number) {
  const inner = r * 0.42;
  const coords: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const radius = i % 2 === 0 ? r : inner;
    coords.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
  }
  return `M ${coords.join(' L ')} Z`;
}

function Star({ size, fill }: { size: number; fill: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d={StarPath(50, 50, 42)} fill={fill} />
    </svg>
  );
}

const operators = [
  { sym: '[', role: 'OPEN', desc: 'Contains' },
  { sym: '★', role: 'MARK', desc: 'Origin', isIcon: true },
  { sym: ']', role: 'CLOSE', desc: 'Frames' },
  { sym: '//', role: 'SEP', desc: 'Flows' },
  { sym: '•', role: 'NODE', desc: 'States' },
  { sym: '<_>', role: 'SYS', desc: 'System' },
  { sym: '#', role: 'REF', desc: 'Numbers' },
  { sym: '®', role: 'REG', desc: 'Claims' },
];

const compositions = [
  { id: '[★]', elements: '[★]', label: 'MARK', desc: 'Primary identity' },
  { id: '[BS]', elements: '[BS]', label: 'ABBREV', desc: 'Space-constrained' },
  { id: '★ BOLD STAR ★', elements: '★ BOLD STAR ★', label: 'FESTIVE', desc: 'Celebratory' },
  { id: '[★ BOLD STAR ®]', elements: '[★ BOLD STAR ®]', label: 'LEGAL', desc: 'Full brand lock' },
  { id: 'BS // 04', elements: 'BS // 04', label: 'DROP CODE', desc: 'Release notation' },
  { id: '[SZN] ★', elements: '[SZN] ★', label: 'SEASON', desc: 'Seasonal mark' },
  { id: '|#041|', elements: '|#041|', label: 'ARCHIVE', desc: 'Item reference' },
  { id: '★ // ★', elements: '★ // ★', label: 'DIVIDER', desc: 'Editorial split' },
  { id: '<BS_04>', elements: '<BS_04>', label: 'SYSTEM', desc: 'Code context' },
];

export function SymbolLanguage() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#ECEFF3', minHeight: '100vh', padding: '48px' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>

        {/* Board label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <span style={{ background: '#0B0F14', color: '#E9FF60', padding: '4px 10px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', borderRadius: '4px' }}>VAR D</span>
          <span style={{ color: '#8A939E', fontSize: '11px', letterSpacing: '0.1em' }}>// SYMBOL LANGUAGE — hypothesis: the logo is a syntax, not a fixed mark</span>
        </div>
        <p style={{ fontSize: '10px', color: '#8A939E', letterSpacing: '0.06em', marginBottom: '36px', fontFamily: 'monospace' }}>
          Operators combine freely to form any identity expression. The system is the product.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '20px', marginBottom: '20px' }}>
          {/* Operator alphabet */}
          <div style={{ borderRadius: '20px', padding: '28px', boxShadow: '8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)', background: '#ECEFF3' }}>
            <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.15em', marginBottom: '18px', fontWeight: 600 }}>01 · OPERATOR ALPHABET</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {operators.map((op) => (
                <div key={op.sym} style={{ borderRadius: '10px', background: '#0B0F14', padding: '12px 8px', textAlign: 'center' }}>
                  {op.isIcon
                    ? <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4px' }}><Star size={22} fill="#E9FF60" /></div>
                    : <div style={{ fontSize: '18px', fontWeight: 700, color: '#E9FF60', fontFamily: 'monospace', lineHeight: 1, marginBottom: '4px' }}>{op.sym}</div>
                  }
                  <div style={{ fontSize: '7px', color: '#8A939E', letterSpacing: '0.12em', fontWeight: 600 }}>{op.role}</div>
                  <div style={{ fontSize: '7px', color: '#5D6B78', letterSpacing: '0.06em', marginTop: '2px' }}>{op.desc}</div>
                </div>
              ))}
            </div>

            {/* Grammar rules */}
            <div style={{ marginTop: '16px', borderTop: '1px solid #DCE1E7', paddingTop: '16px' }}>
              <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.12em', marginBottom: '12px', fontWeight: 600 }}>GRAMMAR RULES</div>
              {[
                { rule: '[ ] must open and close', ok: true },
                { rule: '★ never floats alone in body text', ok: false },
                { rule: '// requires flanking content', ok: true },
                { rule: '® only on first mention per context', ok: true },
                { rule: 'Never stack > 3 operators in sequence', ok: false },
              ].map((r) => (
                <div key={r.rule} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '10px', color: r.ok ? '#E9FF60' : '#5D6B78', fontWeight: 700 }}>{r.ok ? '✓' : '✗'}</span>
                  <span style={{ fontSize: '10px', color: r.ok ? '#5D6B78' : '#BCC5CE', fontFamily: 'monospace', letterSpacing: '0.04em' }}>{r.rule}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Composition matrix */}
          <div style={{ borderRadius: '20px', padding: '28px', boxShadow: '8px 8px 18px rgba(0,0,0,0.1), -6px -6px 14px rgba(255,255,255,0.9)', background: '#ECEFF3' }}>
            <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.15em', marginBottom: '18px', fontWeight: 600 }}>02 · COMPOSITION MATRIX — valid expressions of the system</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {compositions.map((c) => (
                <div key={c.id} style={{ borderRadius: '10px', background: '#F7F8FA', border: '1px solid #DCE1E7', padding: '14px 12px' }}>
                  <div style={{ fontSize: '8px', color: '#BCC5CE', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '8px' }}>{c.label}</div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#0B0F14', fontFamily: 'monospace', letterSpacing: '-0.01em', lineHeight: 1.2, marginBottom: '6px' }}>
                    {c.elements}
                  </div>
                  <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.06em' }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Usage in context */}
        <div style={{ borderRadius: '16px', padding: '28px', boxShadow: '6px 6px 14px rgba(0,0,0,0.08), -4px -4px 10px rgba(255,255,255,0.85)', background: '#ECEFF3' }}>
          <div style={{ fontSize: '9px', color: '#8A939E', letterSpacing: '0.15em', marginBottom: '18px', fontWeight: 600 }}>03 · SYSTEM IN CONTEXT — same operators, different outputs</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '14px' }}>
            {[
              { ctx: 'NAV HEADER', bg: '#0B0F14', content: '[★] BOLD STAR', fg: '#ECEFF3', sub: '[HOME] [ARC] [DRP]', subFg: '#5D6B78' },
              { ctx: 'PRODUCT CARD', bg: '#ECEFF3', content: '★ CORE 04', fg: '#0B0F14', sub: 'BS-CORE-041 // SS26', subFg: '#8A939E', border: true },
              { ctx: 'DROP BADGE', bg: '#E9FF60', content: '[★ DROP 04]', fg: '#0B0F14', sub: '12 PIECES // ACTIVE', subFg: '#0B0F14' },
              { ctx: 'ARCHIVE TAG', bg: '#ECEFF3', content: 'BS-ARC |#041|', fg: '#0B0F14', sub: '<_> ARCHIVE SYS', subFg: '#8A939E', border: true },
            ].map((c) => (
              <div key={c.ctx} style={{ borderRadius: '12px', background: c.bg, padding: '14px 16px', border: c.border ? '1px solid #DCE1E7' : 'none' }}>
                <div style={{ fontSize: '8px', color: c.subFg, opacity: 0.5, letterSpacing: '0.12em', marginBottom: '8px', fontWeight: 600 }}>{c.ctx}</div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: c.fg, fontFamily: 'monospace', letterSpacing: '0.01em', marginBottom: '4px' }}>{c.content}</div>
                <div style={{ fontSize: '8px', color: c.subFg, fontFamily: 'monospace', letterSpacing: '0.06em', opacity: 0.6 }}>{c.sub}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px 16px', background: '#F7F8FA', borderRadius: '8px', border: '1px solid #DCE1E7' }}>
            <div style={{ fontSize: '10px', color: '#5D6B78', lineHeight: 1.6 }}>
              <strong style={{ color: '#0B0F14' }}>Hypothesis trade-off:</strong> The brand has infinite expressiveness — designers compose from operators rather than copying assets. Extremely coherent across touchpoints when the grammar is understood. Risk: requires high system literacy; breaks down when collaborators don't know the rules.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
