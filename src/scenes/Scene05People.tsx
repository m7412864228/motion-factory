import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {Backdrop} from '../components/Backdrop';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS, EASE, FONTS} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 300;
const BAR_X = 360;
const BAR_W = 1200;
const BAR_Y = 470;
const BAR_H = 96;

const COINS = [
  {x: 300, delay: 0, speed: 0.9},
  {x: 470, delay: 18, speed: 1.2},
  {x: 640, delay: 34, speed: 1.0},
  {x: 810, delay: 8, speed: 1.35},
  {x: 980, delay: 44, speed: 0.95},
  {x: 1150, delay: 26, speed: 1.15},
  {x: 1320, delay: 12, speed: 1.05},
  {x: 1490, delay: 38, speed: 1.25},
];

export const Scene05People: React.FC = () => {
  const frame = useCurrentFrame();

  const drain = interpolate(frame, [20, 210], [1, 0.62], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});
  const warm = interpolate(frame, [40, 240], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const warmColor = interpolateColors(warm, [0, 1], ['rgba(255,90,60,0)', 'rgba(255,90,60,0.20)']);
  const wipe = interpolate(frame, [150, 205], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.out});

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Camera frames={FRAMES} from={1.02} to={1.08}>
        <Backdrop seed="inflation-people" />
        <AbsoluteFill style={{backgroundColor: warmColor}} />

        <div style={{position: 'absolute', top: 110, left: 0, right: 0}}>
          <WordReveal text="فلوسك بتشتري أقل" starts={[6, 12, 18]} fontSize={84} weight={900} color={COLORS.text} />
        </div>
        <div style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: FONTS.sizes.label, color: COLORS.muted, letterSpacing: 2}}>
          القوة الشرائية
        </div>

        {/* the bar that drains */}
        <div style={{position: 'absolute', left: BAR_X, top: BAR_Y, width: BAR_W, height: BAR_H, borderRadius: BAR_H / 2, border: `3px solid ${COLORS.muted}44`, overflow: 'hidden'}}>
          <div
            style={{
              width: `${drain * 100}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.warn})`,
              borderRadius: BAR_H / 2,
            }}
          />
        </div>
        <div style={{position: 'absolute', left: BAR_X - 20, top: BAR_Y + BAR_H + 22, fontFamily, fontWeight: 900, fontSize: 64, color: COLORS.warn}}>
          {Math.round(drain * 100)}%
        </div>

        {/* coins slipping away */}
        {COINS.map((c, i) => {
          const t = (frame - c.delay) * c.speed;
          if (t < 0) return null;
          const travel = (t * 9) % 620;
          const cy = BAR_Y + BAR_H + 40 + travel;
          const op = interpolate(travel, [0, 80, 560, 620], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: c.x,
                top: cy,
                width: 34,
                height: 34,
                borderRadius: 17,
                border: `4px solid ${COLORS.gold}`,
                opacity: op * 0.85,
              }}
            />
          );
        })}

        {/* mask-wipe line */}
        <div style={{position: 'absolute', top: 800, left: 260, width: 1400, height: 120, overflow: 'hidden'}}>
          <div
            style={{
              transform: `translateX(${(1 - wipe) * 100}%)`,
              textAlign: 'center',
              fontFamily,
              fontWeight: 700,
              fontSize: 52,
              color: COLORS.text,
              lineHeight: '120px',
              whiteSpace: 'nowrap',
            }}
          >
            نفس الفلوس… بس اللي بتجيبه منها أقل
          </div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
