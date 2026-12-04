import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise2D} from '@remotion/noise';
import {COLORS, PARALLAX} from '../theme';

// Three-layer backdrop every scene sits on: radial gradient, drifting noise, grain, vignette.
export const Backdrop: React.FC<{seed?: string; drift?: number}> = ({seed = 'inflation', drift = 0}) => {
  const frame = useCurrentFrame();
  const n = noise2D(seed, frame * 0.004 * PARALLAX.back, drift * 0.01);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 90% at 50% 42%, ${COLORS.surface} 0%, ${COLORS.bg} 68%)`,
          transform: `translate(${n * 18}px, ${n * 12}px) scale(1.04)`,
        }}
      />
      <AbsoluteFill style={{opacity: 0.05, mixBlendMode: 'screen'}}>
        <svg width="100%" height="100%">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(frame / 2) % 100} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: 'radial-gradient(80% 70% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
