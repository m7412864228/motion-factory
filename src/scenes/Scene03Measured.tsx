import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {evolvePath} from '@remotion/paths';
import {Backdrop} from '../components/Backdrop';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS, EASE, FONTS, SPRING, VIDEO} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 510;
const BASE = 800;
const TOP = 330;
const MAXV = 40;

// World Bank, FP.CPI.TOTL.ZG (Egypt, annual CPI inflation %). Last updated 2026-11-11.
const DATA = [
  {year: '2022', v: 13.9, x: 400},
  {year: '2023', v: 33.9, x: 780},
  {year: '2024', v: 28.3, x: 1160},
  {year: '2025', v: 14.1, x: 1540},
];

const y = (v: number) => BASE - (v / MAXV) * (BASE - TOP);

const linePath = (() => {
  const pts = DATA.map((d) => [d.x, y(d.v)] as const);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const mx = (px + cx) / 2;
    d += ` C ${mx} ${py}, ${mx} ${cy}, ${cx} ${cy}`;
  }
  return d;
})();

export const Scene03Measured: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = evolvePath(interpolate(frame, [50, 210], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut}), linePath);

  const peak = DATA[1];
  const callout = spring({frame: frame - 220, fps, config: SPRING.snappy});
  const peakDrop = interpolate(frame, [210, 250], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Camera frames={FRAMES} from={1.03} to={1.08}>
        <Backdrop seed="inflation-measured" />

        <div style={{position: 'absolute', top: 84, left: 0, right: 0}}>
          <WordReveal text="التضخم في مصر" starts={[6, 14, 22]} fontSize={92} weight={900} color={COLORS.text} />
        </div>
        <div style={{position: 'absolute', top: 206, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 400, fontSize: FONTS.sizes.label, color: COLORS.muted}}>
          نسبة التغير السنوي في الأسعار %
        </div>

        {/* grid + scale */}
        <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 10, 20, 30, 40].map((g) => (
            <g key={g}>
              <line x1={300} y1={y(g)} x2={1640} y2={y(g)} stroke={COLORS.muted} strokeWidth={1.5} opacity={g === 0 ? 0.5 : 0.16} />
              <text x={1672} y={y(g) + 10} fill={COLORS.muted} fontFamily={fontFamily} fontSize={26} opacity={0.75}>
                {g}
              </text>
            </g>
          ))}
          <path
            d={linePath}
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={draw.strokeDasharray}
            strokeDashoffset={draw.strokeDashoffset}
          />
        </svg>

        {DATA.map((d, i) => {
          const s = spring({frame: frame - (70 + i * 45), fps, config: SPRING.snappy});
          return (
            <div key={d.year} style={{position: 'absolute', left: d.x - 80, top: y(d.v) - 96, width: 160, textAlign: 'center', opacity: interpolate(s, [0, 1], [0, 1])}}>
              <div style={{fontFamily, fontWeight: 900, fontSize: 46, color: i === 1 ? COLORS.warn : COLORS.text, transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`}}>
                {d.v.toFixed(1)}
              </div>
            </div>
          );
        })}

        {DATA.map((d, i) => {
          const s = spring({frame: frame - (70 + i * 45), fps, config: SPRING.snappy});
          return (
            <div key={`p-${d.year}`} style={{position: 'absolute', left: d.x - 60, top: BASE + 26, width: 120, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 40, color: COLORS.muted, opacity: interpolate(s, [0, 1], [0, 1])}}>
              {d.year}
            </div>
          );
        })}

        {/* peak callout */}
        <div style={{position: 'absolute', left: peak.x - 170, top: y(peak.v) - 120, width: 340, textAlign: 'center', opacity: peakDrop, transform: `translateY(${(1 - callout) * 26}px)`}}>
          <div style={{display: 'inline-block', padding: '6px 18px', borderRadius: 999, border: `3px solid ${COLORS.warn}`, color: COLORS.warn, fontFamily, fontWeight: 700, fontSize: 28}}>
            أعلى رقم في السلسلة
          </div>
        </div>

        <div style={{position: 'absolute', bottom: 62, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 400, fontSize: 26, color: COLORS.muted, opacity: interpolate(frame, [330, 360], [0, 0.9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          المصدر: البنك الدولي — FP.CPI.TOTL.ZG (مصر)
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
