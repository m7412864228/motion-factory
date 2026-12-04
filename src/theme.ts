import {Easing} from 'remotion';

// Every colour, font, curve, spring and duration for the inflation explainer lives here.
// Scenes import from this file; no magic numbers inside a scene.

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90 * 30,
  safeWidth: 1500,
} as const;

export const COLORS = {
  bg: '#0A0B10',
  surface: '#151826',
  gold: '#F2C14E',
  warn: '#FF5A3C',
  text: '#EDEAE3',
  muted: '#7B8094',
} as const;

export const FONTS = {
  family: 'Cairo',
  weights: ['400', '700', '900'] as const,
  sizes: {hero: 132, headline: 110, sub: 56, body: 42, label: 32, number: 168},
} as const;

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  in: Easing.bezier(0.6, 0, 0.9, 0.35),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  overshoot: Easing.bezier(0.55, 0, 0.2, 1.12),
} as const;

// Three named presets, per the brief.
export const SPRING = {
  snappy: {damping: 14, stiffness: 120, mass: 0.8},
  smooth: {damping: 200},
  heavy: {damping: 22, stiffness: 90, mass: 1.2},
} as const;

// Depth layers: background shapes, mid content, foreground text.
export const PARALLAX = {back: 0.3, mid: 1, front: 1.4} as const;

export const MOTION = {
  stagger: 5, // frames between sibling words
  enterFrom: 0.85,
  enterPeak: 1.06,
  exitTo: 0.95,
  exitFrames: 8,
  floatPx: 10, // idle sine float amplitude
  zoom: {from: 1.0, to: 1.04},
} as const;

export const STROKE = {min: 6, max: 10} as const;

// Scene windows in seconds. Sum must be 90.
export const SCENE_TIMES = {
  hook: {from: 0, to: 8},
  what: {from: 8, to: 22},
  measured: {from: 22, to: 34},
  causes: {from: 34, to: 48},
  people: {from: 48, to: 62},
  // scenes 6-8 land with their specs
} as const;

export const f = (seconds: number) => Math.round(seconds * VIDEO.fps);
