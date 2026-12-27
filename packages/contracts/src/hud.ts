import type { Alert } from './alert';
import type { TrackedObject } from './risk';
import type { VisBand } from './visibility';

export interface Hud {
  render(snapshot: {
    frame?: ImageBitmap;
    objects: TrackedObject[];
    vis: VisBand;
    speedKmh: number | null;
    alert: Alert | null;
  }): void;
}