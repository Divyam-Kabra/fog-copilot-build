import type { FrameMeta, Ms } from './frame';

/** 'unknown' fails safe (mapped to the same conservative sight distance as 'low'). */
export type VisBand = 'low' | 'medium' | 'high' | 'unknown';

export interface VisibilityResult {
  frameId: number;
  t: Ms;
  band: VisBand;
  confidence: number;
  inferMs: number;
}

export interface VisibilityEstimator {
  estimate(frame: ImageBitmap, meta: FrameMeta): Promise<VisibilityResult>;
}