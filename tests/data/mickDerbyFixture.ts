import type { MickPreset } from '../../src/data/mickDerby';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';

export async function startMickTestCareer(preset?: MickPreset) {
  const state = await prepareLeagueCareer({clubName:'Local',seed:15,roguelite:true,mickPreset:preset});
  state.roguelite!.opening.confirmed = true;
  const preview = previewLeagueEntry(state,'au-local');
  if (!preview.ok) throw Error(preview.message);
  const entry = acceptLeagueEntry(state,{leagueId:'au-local',previewKey:preview.preview.previewKey});
  if (!entry.ok) throw Error(entry.message);
  return entry.state;
}
