/** Millisecond timestamp (use one consistent clock per pipeline). */
export type Ms = number;

export interface FrameMeta {
  id: number;
  t: Ms;
  w: number;
  h: number;
}

export interface FrameSource {
  start(cb: (frame: ImageBitmap, meta: FrameMeta) => void): Promise<void>;
  stop(): void;
}

export interface Dehazer {
  enhance(frame: ImageBitmap): Promise<ImageBitmap>;
}