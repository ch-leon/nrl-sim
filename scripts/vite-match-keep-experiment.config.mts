// #902 local QA only. Never added to the game/build Vite config.
import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';

const keep = process.env.NRL_QA_MATCH_KEEP;
if (keep !== '1' && keep !== '2') throw new Error('Set NRL_QA_MATCH_KEEP to 1 or 2 for the #902 experiment');
const baseHash = '365161d6c35776df95d145afd2d98e5c20c52448206690d722eda1c3346d10f1';
const original = 'return Math.min(offer.cards.length, CARD_WEEK.PICKS[offer.kind].keep - offer.keptCardIds.length);';
const variant = "return Math.min(offer.cards.length, (offer.kind === 'match' ? 1 : CARD_WEEK.PICKS[offer.kind].keep) - offer.keptCardIds.length);";

export default defineConfig(({ command }) => {
  if (command !== 'serve') throw new Error('The #902 experiment is QA-only; building is refused');
  return {
    define: { __QA_MATCH_KEEP_COUNT__: keep },
    plugins: [{
      name: 'qa-match-keep-experiment',
      enforce: 'pre',
      transform(source, id) {
        if (!id.split('?')[0]?.endsWith('/src/systems/cardWeek.ts')) return;
        if (createHash('sha256').update(source).digest('hex') !== baseHash || source.split(original).length !== 2) {
          throw new Error('The #902 experiment must use the pinned Card Week source');
        }
        if (keep === '1') return { code: source.replace(original, variant), map: null };
      },
    }],
  };
});
