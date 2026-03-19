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

function BracketStar({ size, fill = '#0B0F14', sw = 5 }: { size: number; fill?: string; sw?: number }) {
  const cx = size / 2, cy = size / 2, r = size * 0.28;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <path d={`M ${size*0.42} ${size*0.1} L ${size*0.2} ${size*0.1} L ${size*0.2} ${size*0.9} L ${size*0.42} ${size*0.9}`} stroke={fill} strokeWidth={sw} strokeLinecap="square" fill="none"/>
      <path d={`M ${size*0.58} ${size*0.1} L ${size*0.8} ${size*0.1} L ${size*0.8} ${size*0.9} L ${size*0.58} ${size*0.9}`} stroke={fill} strokeWidth={sw} strokeLinecap="square" fill="none"/>
      <path d={StarPath(cx, cy, r)} fill={fill}/>
    </svg>
  );
}

const stamps = [
  {
    label: 'DROP EDITION', bg: '#0B0F14', fg: '#ECEFF3', accent: '#E9FF60',
    date: '12.03.26', szn: '[SZN] RISE & SHINE', code: 'RS-01', num: 'DROP 04', sub: '12 PIECES // SS-26',
  },
  {
    label: 'ARCHIVE EDITION', bg: '#ECEFF3', fg: '#0B0F14', accent: '#0B0F14',
    date: '07.07.26', szn: 'BOLD STAR ARCHIVE', code: 'BS-ARC', num: '|#041|', sub: 'ARTIFACT // FW24',
  },
  {
    label: 'SEASON SEAL', bg: '#E9FF60', fg: '#0B0F14', accent: '#0B0F14',
    date: '19.03.26', szn: '[SZN] SS-26 OPERATIVE', code: 'SG-01', num: 'SEASON 03', sub: 'BOLD STAR // MX',
  },
  {
    label: 'COLLAB EDITION', bg: '#1C2530', fg: '#ECEFF3', accent: '#E9FF60',
    date: '01.06.26', szn: 'BOLD STAR × SAINTONYY', code: 'XLAB-01', num: 'LTD.', sub: 'MX // 2026',
  },
];

export function LivingStamp() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#0B0F14', minHeight: '100vh', padding: '48px' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>

        {/* Board label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <span style={{ background: '#E9FF60', color: '#0B0F14', padding: '4px 10px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', borderRadius: '4px' }}>VAR C</span>
          <span style={{ color: '#5D6B78', fontSize: '11px', letterSpacing: '0.1em' }}>// LIVING STAMP — hypothesis: the logo changes per drop, identity as data</span>
        </div>
        <p style={{ fontSize: '10px', color: '#5D6B78', letterSpacing: '0.06em', marginBottom: '36px', fontFamily: 'monospace' }}>
          Each release stamps its own version. The date, season code, and drop number are inseparable from the mark.
        </p>

        {/* Stamp grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          {stamps.map((s) => (
            <div key={s.label} style={{ borderRadius: '20px', background: s.bg, padding: '32px 36px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontSize: '8px', color: s.fg, opacity: 0.3, letterSpacing: '0.15em', fontWeight: 600, marginBottom: '20px' }}>{s.label}</div>

              {/* Stamp layout */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ fontSize: '10px', color: s.fg, opacity: 0.4, fontFamily: 'monospace', letterSpacing: '0.08em' }}>{s.date}</div>
                <div style={{ fontSize: '42px', fontWeight: 900, color: s.fg, letterSpacing: '-0.04em', lineHeight: 0.9, textTransform: 'uppercase' }}>
                  BOLD STAR<sup style={{ fontSize: '0.25em', color: s.accent, verticalAlign: 'super' }}>®</sup>
                </div>
                <div style={{ fontSize: '11px', color: s.fg, opacity: 0.6, fontFamily: 'monospace', letterSpacing: '0.08em', marginTop: '2px' }}>
                  {s.szn} // {s.code} //
                </div>
                <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '16px', fontWeight: 900, color: s.accent, letterSpacing: s.num.startsWith('|') ? '0.06em' : '-0.02em' }}>{s.num}</span>
                  <span style={{ width: '1px', height: '16px', background: s.fg, opacity: 0.15 }} />
                  <span style={{ fontSize: '9px', color: s.fg, opacity: 0.35, fontFamily: 'monospace', letterSpacing: '0.12em' }}>{s.sub}</span>
                </div>
              </div>

              {/* Watermark mark */}
              <div style={{ position: 'absolute', right: '-20px', bottom: '-20px', opacity: 0.05 }}>
                <BracketStar size={140} fill={s.fg} sw={10} />
              </div>

              {/* Corner mark */}
              <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
                <BracketStar size={28} fill={s.accent} sw={2.5} />
              </div>
            </div>
          ))}
        </div>

        {/* System rule */}
        <div style={{ borderRadius: '14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', padding: '24px 28px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
          <div style={{ minWidth: '120px' }}>
            <div style={{ fontSize: '9px', color: '#5D6B78', letterSpacing: '0.15em', fontWeight: 600, marginBottom: '4px' }}>STAMP ANATOMY</div>
            <div style={{ fontSize: '9px', color: '#293340', letterSpacing: '0.08em' }}>FIXED + VARIABLE</div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flex: 1, flexWrap: 'wrap' }}>
            {[
              { part: 'DATE', type: 'VARIABLE', ex: '12.03.26', col: '#E9FF60' },
              { part: 'WORDMARK', type: 'FIXED', ex: 'BOLD STAR®', col: '#ECEFF3' },
              { part: 'SZN CODE', type: 'VARIABLE', ex: '[SZN] SS-26', col: '#E9FF60' },
              { part: 'DROP CODE', type: 'VARIABLE', ex: 'RS-01 //', col: '#E9FF60' },
              { part: 'EDITION #', type: 'VARIABLE', ex: 'DROP 04', col: '#E9FF60' },
              { part: '[★] MARK', type: 'FIXED', ex: '', col: '#ECEFF3' },
            ].map((p) => (
              <div key={p.part} style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: '8px', border: `1px solid ${p.type === 'FIXED' ? 'rgba(236,239,243,0.1)' : 'rgba(233,255,96,0.12)'}` }}>
                <div style={{ fontSize: '8px', color: p.col, opacity: p.type === 'FIXED' ? 0.6 : 0.9, fontWeight: 700, letterSpacing: '0.1em' }}>{p.part}</div>
                <div style={{ fontSize: '8px', color: '#5D6B78', letterSpacing: '0.08em', marginTop: '2px' }}>{p.type}</div>
              </div>
            ))}
          </div>
          <div style={{ maxWidth: '260px' }}>
            <div style={{ fontSize: '10px', color: '#8A939E', lineHeight: 1.6 }}>
              <strong style={{ color: '#E9FF60' }}>Trade-off:</strong> Maximum cultural relevance — every drop has its own mark. The brand lives through its output, not a static asset. Risk: weaker brand recall across touchpoints.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
