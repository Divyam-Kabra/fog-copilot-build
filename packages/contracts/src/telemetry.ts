import type { Ms } from './frame';

export interface TelemetryEvent {
  t: Ms;
  type: 'alert' | 'perf' | 'error';
  data: Record<string, unknown>;
}

export interface TelemetrySink {
  log(event: TelemetryEvent): void;
  flush(): Promise<void>;
}