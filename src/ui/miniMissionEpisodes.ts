// A filmed vote reads the same in the mission, History and on the player's page.
import type { MiniMissionEpisode } from '../data/miniMissions';
import { episodeText } from '../systems/miniMissions/television';
import { el } from './dom';

export function episodeCards(episodes: readonly MiniMissionEpisode[]) {
  return episodes.map(e => {
    const {title,game,play} = episodeText(e);
    return el('article',{class:'nrl-mini-episode',attrs:{'data-mini-episode':e.player.id}},
      el('strong',{text:title}),el('p',{text:game}),el('p',{text:play}));
  });
}
