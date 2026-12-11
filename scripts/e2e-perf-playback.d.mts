export function playbackSample(sample: {
  startSpeed: string; endSpeed: string; startClock: string; endClock: string; elapsedMs: number; peakRunnerSpeed: number; paused: boolean;
}): {
  requestedSpeed: number; startSpeed: number; speed: number; startClock: string; endClock: string;
  clockSeconds: number | null; elapsedMs: number; peakRunnerSpeed: number; paused: boolean; valid: boolean;
};
