import type { Config } from './config';
import type { Cls, Detection } from './detection';
import type { Ms } from './frame';
import type { RoadContext } from './road';
import type { VehicleState } from './vehicle';
import type { VisibilityResult } from './visibility';

export type Severity = 'none' | 'info' | 'caution' | 'critical';

export interface TrackedObject {
  id: number;
  cls: Cls;
  box: Detection['box'];
  distM: number | null;
  closingMps: number | null;
  ttcS: number | null;
  inPath: boolean;
  stopped: boolean;
  approaching?: boolean;
}

export interface RiskAssessment {
  t: Ms;
  severity: Severity;
  reason:
    | 'speed_vs_visibility'
    | 'hazard_ahead'
    | 'stopped_object'
    | 'bend_ahead'
    | 'sensor_failure'
    | 'nominal';
  stoppingDistM: number;
  visibleDistM: number;
  suggestedSpeedKmh?: number;
  hazards: TrackedObject[];
}

export interface RiskEngine {
  assess(input: {
    objects: TrackedObject[];
    vis: VisibilityResult;
    vehicle: VehicleState;
    road: RoadContext;
    cfg: Config;
    now: Ms;
    lastDetectionTime: Ms;
  }): RiskAssessment;
}