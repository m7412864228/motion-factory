import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {COLORS, EASE} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

// A counter that settles exactly on its value: each column shows one clean digit, and the
// whole number dips slightly while it is still moving, the way a mechanical counter does.
export const Odometer: React.FC<{
  from: number;
  to: number;
  start: number;
  duration?: number;
  size?: number;
  color?: string;
  places?: number;
}> = ({from, to, start, duration = 25, size = 120, color = COLORS.gold, places}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.out,
  });
  const value = from + (to - from) * p;
  const count = places ?? String(Math.max(Math.round(Math.abs(from)), Math.round(Math.abs(to)))).length;
  const dip = (value - Math.round(value)) * size * 0.55;
  const moving = Math.abs(dip) > 1.5;

  return (
    <div
      dir="ltr"
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `translateY(${dip}px)`,
        filter: moving ? 'blur(1.2px)' : 'none',
      }}
    >
      {Array.from({length: count}, (_, i) => {
        const place = count - 1 - i;
        const digit = Math.floor(Math.abs(value) / Math.pow(10, place)) % 10;
        const live = String(Math.max(1, Math.round(Math.abs(value)))).length;
        if (place >= live && digit === 0) return null;
        return (
          <span
            key={place}
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: size,
              lineHeight: 1.05,
              color,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {digit}
          </span>
        );
      })}
    </div>
  );
};
