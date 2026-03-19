import React from 'react';
import { cn } from './Button';

type BrandMarkProps = {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'dark' | 'light' | 'lime';
  className?: string;
  showRegistered?: boolean;
};

const sizes = {
  xs: { w: 28, h: 28, stroke: 5, star: 10 },
  sm: { w: 40, h: 40, stroke: 6, star: 14 },
  md: { w: 56, h: 56, stroke: 8, star: 20 },
  lg: { w: 80, h: 80, stroke: 10, star: 28 },
  xl: { w: 120, h: 120, stroke: 14, star: 42 },
};

function StarPath(cx: number, cy: number, r: number) {
  const points = 5;
  const inner = r * 0.42;
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const radius = i % 2 === 0 ? r : inner;
    coords.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
  }
  return `M ${coords.join(' L ')} Z`;
}

export function BrandMark({ size = 'md', variant = 'dark', className, showRegistered = false }: BrandMarkProps) {
  const s = sizes[size];
  const color = variant === 'dark' ? '#0B0F14' : variant === 'lime' ? '#E9FF60' : '#ECEFF3';
  const cx = s.w / 2;
  const cy = s.h / 2;

  return (
    <span className={cn('relative inline-flex items-start', className)}>
      <svg width={s.w} height={s.h} viewBox={`0 0 ${s.w} ${s.h}`} fill="none">
        {/* Left bracket */}
        <path
          d={`M ${s.w * 0.42} ${s.h * 0.12} L ${s.w * 0.22} ${s.h * 0.12} L ${s.w * 0.22} ${s.h * 0.88} L ${s.w * 0.42} ${s.h * 0.88}`}
          stroke={color}
          strokeWidth={s.stroke}
          strokeLinecap="square"
          fill="none"
        />
        {/* Right bracket */}
        <path
          d={`M ${s.w * 0.58} ${s.h * 0.12} L ${s.w * 0.78} ${s.h * 0.12} L ${s.w * 0.78} ${s.h * 0.88} L ${s.w * 0.58} ${s.h * 0.88}`}
          stroke={color}
          strokeWidth={s.stroke}
          strokeLinecap="square"
          fill="none"
        />
        {/* Star */}
        <path d={StarPath(cx, cy, s.star)} fill={color} />
      </svg>
      {showRegistered && (
        <span
          style={{
            fontSize: s.w * 0.18,
            fontWeight: 700,
            color,
            lineHeight: 1,
            marginTop: s.w * 0.06,
            marginLeft: 2,
          }}
        >
          ®
        </span>
      )}
    </span>
  );
}

export function BrandWordmark({
  size = 'md',
  variant = 'dark',
  className,
}: {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const textColor = variant === 'dark' ? '#0B0F14' : '#ECEFF3';
  const metaColor = variant === 'dark' ? '#8A939E' : '#5D6B78';
  const fontSize = size === 'sm' ? 22 : size === 'lg' ? 52 : 36;
  const markSize = size === 'sm' ? 'xs' : size === 'lg' ? 'md' : 'sm';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark size={markSize} variant={variant === 'dark' ? 'dark' : 'light'} />
      <span
        style={{
          fontSize,
          fontWeight: 900,
          letterSpacing: '-0.03em',
          color: textColor,
          lineHeight: 1,
          textTransform: 'uppercase',
        }}
      >
        Bold Star<sup style={{ fontSize: '0.4em', verticalAlign: 'super', color: metaColor }}>®</sup>
      </span>
    </span>
  );
}
