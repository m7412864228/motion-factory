import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {EASE} from '../theme';

// Virtual camera: one slow push-in (or pan) per scene, with an optional roll.
export const Camera: React.FC<{
  frames: number;
  from?: number;
  to?: number;
  panX?: number;
  panY?: number;
  roll?: number;
  children: React.ReactNode;
}> = ({frames, from = 1, to = 1.06, panX = 0, panY = 0, roll = 0, children}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, frames], [0, 1], {extrapolateRight: 'clamp', easing: EASE.inOut});
  const scale = interpolate(p, [0, 1], [from, to]);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${panX * p}px, ${panY * p}px) scale(${scale}) rotate(${roll * p}deg)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
