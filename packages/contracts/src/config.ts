import type { VisBand } from './visibility';

export interface Thresholds {
  reactionTimeS: number; // default 1.5 s
  decelMps2: number; // default 3.5 m/s^2
  visibleDistM: Record<VisBand, number>; // low 40, medium 90, high 150, unknown 40
  cautionRatio: number; // default 0.7
  ttcCriticalS: number; // default 3 s (reserved for full distance tracker)
  bendRadiusM: number; // default 150 m
  bendWarnS: number; // default 8 s
  focalPx: number; // camera focal length (reserved for monocular distance)
}

export interface Config {
  lang: 'en' | 'hi';
  sensitivity: number;
  flags: {
    dehaze: boolean;
    roadContext: boolean;
    telemetry: boolean;
  };
  thresholds: Thresholds;
}