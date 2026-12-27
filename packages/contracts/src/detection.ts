import type { FrameMeta, Ms } from './frame';

/** Road-user classes understood by the tracker, risk engine, and alert messages. */
export type Cls =
  | 'car'
  | 'truck'
  | 'bus'
  | 'two_wheeler'
  | 'person'
  | 'animal'
  | 'auto_rickshaw';

export interface Detection {
  cls: Cls;
  /** Normalized bounding box [x, y, w, h] in 0..1 relative to original frame. */
  box: [x: number, y: number, w: number, h: number];
  conf: number;
  isRoadHazard?: boolean;
}

export interface DetectionResult {
  frameId: number;
  t: Ms;
  detections: Detection[];
  inferMs: number;
}

export interface Detector {
  init(model: string): Promise<void>;
  detect(frame: ImageBitmap, meta: FrameMeta): Promise<DetectionResult>;
}