export function playbackSample(sample: {
  startSpeed: string; endSpeed: string; startClock: string; endClock: string; paused: boolean;
}): {
  requestedSpeed: number; startSpeed: number; speed: number; startClock: string; endClock: string;
  clockSeconds: number | null; paused: boolean; valid: boolean;
};
