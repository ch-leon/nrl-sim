// Pin and identify every transformed site; never load this in a normal build.
function once(src,from,to) {
  if (src.split(from).length!==2) throw new Error('Expected exactly one #900 transform anchor');
  return src.replace(from,to);
}
export function overlayLevelThree(code) {
  code = "import { markLevelThreeOverlayInstalled, maybeBankLevelThree } from '../qa/personas/levelThreeExperiment';\nmarkLevelThreeOverlayInstalled();\n"+code;
  code = once(code,
    "  if (card.kind === 'decree' || (!held && existing && existing.kind !== 'cash')) return applyCard({ ...state, cardWeek: spent }, card, level);",
    "  if (card.kind === 'decree' || (!held && existing && existing.kind !== 'cash')) return maybeBankLevelThree(state,spent,card.cardId,level,applyCard({ ...state, cardWeek: spent }, card, level));");
  code = once(code,
    "  return {\n    state: { ...state, cardWeek: { ...spent, hand } }, money: [],\n    news: [{ kind: 'success', text: held ? `${def.title} upgraded to Level ${ROMAN[level]} in your hand.` : `${def.title} added to your hand.` }],\n  };",
    "  return maybeBankLevelThree(state,spent,card.cardId,level,{\n    state: { ...state, cardWeek: { ...spent, hand } }, money: [],\n    news: [{ kind: 'success', text: held ? `${def.title} upgraded to Level ${ROMAN[level]} in your hand.` : `${def.title} added to your hand.` }],\n  });");
  return once(code,
    "  return applyCard({ ...state, cardWeek: { ...spent, hand: cw.hand.filter(h => h !== held) } }, held?.offered ?? card, level, targetId);",
    "  return maybeBankLevelThree(state,spent,card.cardId,level,applyCard({ ...state, cardWeek: { ...spent, hand: cw.hand.filter(h => h !== held) } }, held?.offered ?? card, level, targetId));");
}
