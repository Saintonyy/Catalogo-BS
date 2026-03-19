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

function BracketStar({ size, fill = '#0B0F14', stroke = 5 }: { size: number; fill?: string; stroke?: number }) {
  const cx = size / 2, cy = size / 2;
  const r = size * 0.28;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <path d={`M ${size*0.42} ${size*0.1} L ${size*0.2} ${size*0.1} L ${size*0.2} ${size*0.9} L ${size*0.42} ${size*0.9}`} stroke={fill} strokeWidth={stroke} strokeLinecap="square" fill="none"/>
      <path d={`M ${size*0.58} ${size*0.1} L ${size*0.8} ${size*0.1} L ${size*0.8} ${size*0.9} L ${size*0.58} ${size*0.9}`} stroke={fill} strokeWidth={stroke} strokeLinecap="square" fill="none"/>
      <path d={StarPath(cx, cy, r)} fill={fill}/>
    </svg>
  );
}

export function BracketStarMarkFirst() {
  const contexts = [
    { label: 'TOP NAV', bg: '#0B0F14', size: 32, text: 'BOLD STAR', textCol: '#ECEFF3', subCol: '#5D6B78' },
    { label: 'PRODUCT TAG', bg: '#E9FF60', size: 20, text: 'BS®', textCol: '#0B0F14', subCol: '#0B0F14' },
    { label: 'HANG TAG', bg: '#ECEFF3', size: 48, text: 'BOLD STAR', textCol: '#0B0F14', subCol: '#8A939E' },
    { label: 'DARK BADGE', bg: '#1C2530', size: 24, text: 'SYSTEM', textCol: '#E9FF60', subCol: '#5D6B78' },
  ];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#0B0F14', minHeight: '100vh', padding: '48px' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>

        {/* Board label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
          <span style={{ background: '#E9FF60', color: '#0B0F14', padding: '4px 10px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', borderRadius: '4px' }}>VAR A</span>
          <span style={{ color: '#5D6B78', fontSize: '11px', letterSpacing: '0.1em' }}>// [★] MARK-FIRST — hypothesis: the bracket-star IS the brand</span>
        </div>

        {/* Hero mark */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          {/* Hero — dark */}
          <div style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #141920 0%, #0B0F14 100%)', padding: '64px 48px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)', minHeight: '320px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '16px', left: '20px', fontSize: '9px', color: '#293340', letterSpacing: '0.15em', fontWeight: 600 }}>01 · HERO · DARK</div>
            <BracketStar size={140} fill="#ECEFF3" stroke={10} />
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#8A939E', letterSpacing: '0.16em' }}>BOLD STAR<sup style={{ fontSize: '0.6em', verticalAlign: 'super' }}>®</sup></div>
              <div style={{ fontSize: '9px', color: '#293340', letterSpacing: '0.12em', marginTop: '4px' }}>BRAND OPERATING SYSTEM</div>
            </div>
          </div>

          {/* Hero — light */}
          <div style={{ borderRadius: '20px', background: '#ECEFF3', padding: '64px 48px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', position: 'relative', boxShadow: '8px 8px 24px rgba(0,0,0,0.12), -4px -4px 12px rgba(255,255,255,0.8)' }}>
            <div style={{ position: 'absolute', top: '16px', left: '20px', fontSize: '9px', color: '#BCC5CE', letterSpacing: '0.15em', fontWeight: 600 }}>01 · HERO · LIGHT</div>
            <BracketStar size={140} fill="#0B0F14" stroke={10} />
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#5D6B78', letterSpacing: '0.16em' }}>BOLD STAR<sup style={{ fontSize: '0.6em', verticalAlign: 'super' }}>®</sup></div>
              <div style={{ fontSize: '9px', color: '#BCC5CE', letterSpacing: '0.12em', marginTop: '4px' }}>BRAND OPERATING SYSTEM</div>
            </div>
          </div>
        </div>

        {/* Scale system */}
        <div style={{ borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '28px 32px', marginBottom: '24px' }}>
          <div style={{ fontSize: '9px', color: '#5D6B78', letterSpacing: '0.15em', marginBottom: '24px', fontWeight: 600 }}>02 · MARK SCALE SYSTEM — the mark leads at every size</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '32px' }}>
            {[120, 80, 56, 40, 28, 18].map((size) => (
              <div key={size} style={{ textAlign: 'center' }}>
                <BracketStar size={size} fill="#ECEFF3" stroke={size * 0.07} />
                <div style={{ fontSize: '9px', color: '#5D6B78', marginTop: '8px', fontFamily: 'monospace' }}>{size}px</div>
              </div>
            ))}
            <div style={{ borderLeft: '1px solid rgba(255,255,255,0.06)', height: '80px', margin: '0 8px' }} />
            {[56, 40, 28].map((size) => (
              <div key={`lime-${size}`} style={{ textAlign: 'center' }}>
                <BracketStar size={size} fill="#E9FF60" stroke={size * 0.07} />
                <div style={{ fontSize: '9px', color: '#5D6B78', marginTop: '8px', fontFamily: 'monospace' }}>lime</div>
              </div>
            ))}
          </div>
        </div>

        {/* Application contexts */}
        <div style={{ borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '28px 32px' }}>
          <div style={{ fontSize: '9px', color: '#5D6B78', letterSpacing: '0.15em', marginBottom: '20px', fontWeight: 600 }}>03 · MARK IN CONTEXT — mark primary, wordmark supporting</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            {contexts.map((ctx) => (
              <div key={ctx.label} style={{ borderRadius: '12px', background: ctx.bg, padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontSize: '8px', color: ctx.subCol, letterSpacing: '0.12em', fontWeight: 600, opacity: 0.6 }}>{ctx.label}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BracketStar size={ctx.size} fill={ctx.textCol} stroke={ctx.size * 0.08} />
                  <span style={{ fontSize: ctx.size * 0.35, fontWeight: 800, color: ctx.textCol, letterSpacing: '-0.02em', lineHeight: 1 }}>{ctx.text}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '14px', padding: '12px 16px', background: 'rgba(233,255,96,0.06)', borderRadius: '8px', border: '1px solid rgba(233,255,96,0.1)' }}>
            <div style={{ fontSize: '10px', color: '#8A939E', lineHeight: 1.6 }}>
              <strong style={{ color: '#E9FF60' }}>Hypothesis trade-off:</strong> The [★] mark carries the brand in lockup. The wordmark becomes editorial supporting text — useful for brand literacy but not the dominant signal. Works at small sizes where typographic marks fail.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
