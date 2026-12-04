import React, {Children} from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {Scene01Hook} from './scenes/Scene01Hook';
import {Scene02What} from './scenes/Scene02What';
import {Scene03Measured} from './scenes/Scene03Measured';
import {Scene04Causes} from './scenes/Scene04Causes';
import {Scene05People} from './scenes/Scene05People';
import {Scene06Protect} from './scenes/Scene06Protect';
import {Scene07Conclusion} from './scenes/Scene07Conclusion';
import {Scene08Outro} from './scenes/Scene08Outro';
import {COLORS} from './theme';

const T = 14; // frames per transition

type P = {children: React.ReactNode; presentationProgress: number};

const over = (children: React.ReactNode, style: React.CSSProperties) => {
  const [out, incoming] = Children.toArray(children);
  return (
    <AbsoluteFill>
      {out}
      <AbsoluteFill style={style}>{incoming}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const slideBlur = (from: 'bottom' | 'right') => {
  const C: React.FC<P> = ({children, presentationProgress: p}) =>
    over(children, {
      transform: from === 'bottom' ? `translateY(${(1 - p) * 100}%)` : `translateX(${(1 - p) * 100}%)`,
      filter: `blur(${(1 - p) * 18}px)`,
      opacity: 0.4 + 0.6 * p,
    });
  return C;
};

const circleMask: React.FC<P> = ({children, presentationProgress: p}) =>
  over(children, {clipPath: `circle(${p * 75}% at 50% 50%)`});

const irisSmall: React.FC<P> = ({children, presentationProgress: p}) =>
  over(children, {clipPath: `circle(${p * 78}% at 50% 46%)`, opacity: 0.6 + 0.4 * p});

const clockSweep: React.FC<P> = ({children, presentationProgress: p}) =>
  over(children, {
    clipPath: `polygon(50% 50%, 50% -20%, ${50 + 140 * p}% -20%, ${50 + 140 * p}% 120%, 50% 120%)`,
  });

const pushLeft: React.FC<P> = ({children, presentationProgress: p}) =>
  over(children, {transform: `translateX(${(1 - p) * 100}%)`, boxShadow: '-60px 0 90px rgba(0,0,0,0.55)'});

const scaleThrough: React.FC<P> = ({children, presentationProgress: p}) =>
  over(children, {transform: `scale(${1.35 - 0.35 * p})`, opacity: Math.min(1, p * 1.6)});

const P_BOTTOM = {component: slideBlur('bottom'), props: {}};
const P_RIGHT = {component: slideBlur('right'), props: {}};
const P_CIRCLE = {component: circleMask, props: {}};
const P_CLOCK = {component: clockSweep, props: {}};
const P_PUSH = {component: pushLeft, props: {}};
const P_SCALE = {component: scaleThrough, props: {}};
const P_IRIS = {component: irisSmall, props: {}};


export const InflationVideo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={240}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene01Hook />
          <Audio src={staticFile('audio/s1.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_BOTTOM} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={430}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene02What />
          <Audio src={staticFile('audio/s2.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_CIRCLE} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={510}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene03Measured />
          <Audio src={staticFile('audio/s3.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_CLOCK} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={300}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene04Causes />
          <Audio src={staticFile('audio/s4.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_PUSH} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={300}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene05People />
          <Audio src={staticFile('audio/s5.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_SCALE} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={400}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene06Protect />
          <Audio src={staticFile('audio/s6.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_RIGHT} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={295}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene07Conclusion />
          <Audio src={staticFile('audio/s7.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={P_IRIS} timing={linearTiming({durationInFrames: T})} />
      <TransitionSeries.Sequence durationInFrames={195}>
        <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
          <Scene08Outro />
          <Audio src={staticFile('audio/s8.wav')} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
