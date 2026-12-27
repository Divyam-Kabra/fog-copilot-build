import type { DetectionResult } from './detection';
import type { TrackedObject } from './risk';
import type { VehicleState } from './vehicle';

export interface Tracker {
  update(res: DetectionResult, vehicle: VehicleState | null): TrackedObject[];
  /** Read synchronously by the 10 Hz risk loop. */
  latest(): TrackedObject[];
  reset(): void;
}