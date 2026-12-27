import type { Ms } from './frame';
import type { RiskAssessment, Severity } from './risk';

export interface Alert {
  id: string;
  severity: Severity;
  messageKey: string;
  params: Record<string, number | string>;
  t: Ms;
  ttlMs: number;
}

export interface AlertArbiter {
  push(assessment: RiskAssessment): Alert | null;
  reset?(): void;
}

export interface AudioEngine {
  unlock(): Promise<void>;
  play(alert: Alert): void;
  stopAll(): void;
}