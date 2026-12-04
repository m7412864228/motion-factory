import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {Backdrop} from '../components/Backdrop';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS, EASE, FONTS, SPRING} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 400;
const CX = 960;
const CY = 470;

const ORBITS = [
  {label: 'أصول', at: 90, x: 1400, y: 420},
  {label: 'مهارات', at: 132, x: 520, y: 420},
  {label: 'عادات صرف', at: 173, x: 960, y: 880},
];

export const Scene06Protect: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = interpolate(frame, [10, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.out});
  const glow = interpolate(frame, [70, 120], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Camera frames={FRAMES} from={1.03} to={1.08}>
        <Backdrop seed="inflation-protect" />

        <div style={{position: 'absolute', top: 92, left: 0, right: 0}}>
          <WordReveal text="الناس بتحمي تعبها" starts={[6, 14, 22]} fontSize={84} weight={900} color={COLORS.text} />
        </div>

        {/* shield */}
        <svg width={520} height={560} style={{position: 'absolute', left: CX - 260, top: CY - 210}}>
          <path
            d="M 260 20 L 470 96 L 470 270 Q 470 400 260 500 Q 50 400 50 270 L 50 96 Z"
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={10}
            strokeLinejoin="round"
            strokeDasharray={2000}
            strokeDashoffset={2000 * (1 - draw)}
            opacity={0.95}
          />
          <path
            d="M 175 265 L 235 325 L 350 205"
            fill="none"
            stroke={COLORS.gold}
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={400}
            strokeDashoffset={400 * (1 - interpolate(frame, [55, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))}
            opacity={glow}
          />
        </svg>
        <div style={{position: 'absolute', left: CX - 220, top: CY - 150, width: 440, height: 400, borderRadius: '50%', background: `radial-gradient(circle, ${COLORS.gold}22 0%, rgba(0,0,0,0) 70%)`, opacity: glow, pointerEvents: 'none'}} />

        {ORBITS.map((o, i) => {
          const s = spring({frame: frame - o.at, fps, config: SPRING.snappy});
          const x = o.x;
          const yy = o.y;
          return (
            <div
              key={o.label}
              style={{
                position: 'absolute',
                left: x - 150,
                top: yy - 40,
                width: 300,
                textAlign: 'center',
                fontFamily,
                fontWeight: 700,
                fontSize: 44,
                color: COLORS.text,
                opacity: interpolate(s, [0, 1], [0, 1]),
                transform: `scale(${interpolate(s, [0, 1], [0.8, 1])})`,
              }}
            >
              <div style={{width: 18, height: 18, borderRadius: 9, background: COLORS.gold, margin: '0 auto 12px'}} />
              {o.label}
            </div>
          );
        })}

        <div
          style={{
            position: 'absolute',
            bottom: 96,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily,
            fontWeight: 400,
            fontSize: FONTS.sizes.body,
            color: COLORS.muted,
            opacity: interpolate(frame, [240, 280], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          معلومات عامة وليست نصيحة استثمارية
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
