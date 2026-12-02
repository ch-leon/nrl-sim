import { readFileSync, readdirSync } from 'node:fs';
import { sep } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

// See docs/hub/marketing.md and docs/hub/tone.md. Read syntax so comments and
// ordinary footy lines such as “Marquee gamble” do not trip the check.
const rewardFlows = new Set([
  'src/data/cards.ts',
  'src/data/roguelite.ts',
  'src/systems/cardWeek.ts',
  'src/systems/leagueCareerSetup.ts',
  'src/ui/cardWeek.ts',
  'src/ui/screens/rogueliteOpening.ts',
]);

const chanceReward = /\b(?:card packs?|(?:opening|starter|booster|mystery|random) packs?|rerolls?|random rewards?|loot boxes?)\b/;
const paidCurrency = /\b(?:real money|premium currency|paid currency|purchased currency|premium (?:coins|credits|gems|tokens)|(?:buy|purchase) club cash)\b/;
const storePrice = /\b(?:aud|usd|gbp|eur)\b|[$€£]\s*\d+[.,]\d{2}\b/;
const storeApi = /\b(?:store price|web price|purchase package|purchase product|request purchase|in app purchase|checkout)\b/;
const gamblingName = /\b(?:wagers?|wagering|betting|sportsbook|pokies?|casino|roulette|slot machines?|free spins?|spin wheel|prize wheel|gambling minigame|(?:place|confirm|submit) bet|bet slip|bet (?:on|amount|stake)|tab (?:betting|odds|screen))\b/;
const gamblingActions = [
  /\bplace (?:a |your )?(?:bet|wager)\b|\b(?:bet|wager|punt) (?:on\b|[$€£\d])/,
  /\bput .{1,40} on (?:the |this )?(?:game|match|result)\b/,
  /\bspin (?:the |a )?wheel\b|\bspin for (?:a |the )?(?:prize|reward)\b/,
  /\b(?:play|open|visit|go to|hit) (?:the |a )?(?:pokies|casino|sportsbook|slots)\b/,
  /^(?:bet|wager|spin) (?:now|again)\b/,
];
const gamblingLabel = /^(?:bet|wager|spin|pokies|casino|sportsbook|roulette|slot machines?|betting|odds screen)[!:.\s]*$/;

function wordsIn(value: string): string {
  return value.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim().toLowerCase();
}

function hasPaidRewardPrice(item: ts.ObjectLiteralExpression): boolean {
  const fields = item.properties.filter(ts.isPropertyAssignment);
  const literals = fields.map(field => field.initializer).filter(ts.isStringLiteralLike).map(value => wordsIn(value.text));
  return literals.some(value => chanceReward.test(value)) && fields.some(({ name, initializer }) => {
    if (!ts.isIdentifier(name) && !ts.isStringLiteralLike(name)) return false;
    if (name.text !== 'currency' || !ts.isStringLiteralLike(initializer)) return false;
    const currency = wordsIn(initializer.text);
    return paidCurrency.test(currency) || storePrice.test(currency) || /^(?:premium|coins|credits|gems|tokens)$/.test(currency);
  });
}

function checkSource(path: string, code: string) {
  const source = ts.createSourceFile(path, code, ts.ScriptTarget.Latest, true);
  const commercial = path.startsWith('src/commercial/') || path === 'src/ui/screens/paywall.ts';
  const rewardFlow = rewardFlows.has(path);
  const paidChance: string[] = [];
  const gambling: string[] = [];

  function findingAt(node: ts.Node, value: string): string {
    const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
    return `${path}:${line} (${JSON.stringify(value.slice(0, 100))})`;
  }

  function visit(node: ts.Node): void {
    if (ts.isObjectLiteralExpression(node) && hasPaidRewardPrice(node)) {
      paidChance.push(findingAt(node, 'chance reward priced in store or premium currency'));
    }
    if (ts.isCallExpression(node)) {
      const method = ts.isPropertyAccessExpression(node.expression) ? node.expression.name : node.expression;
      const item = node.arguments[0];
      if (ts.isIdentifier(method) && /^(?:purchase|purchasePackage|purchaseProduct|requestPurchase)$/.test(method.text)
        && item && ts.isStringLiteralLike(item) && chanceReward.test(wordsIn(item.text))) {
        paidChance.push(findingAt(item, item.text));
      }
    }
    if (ts.isIdentifier(node) || ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      const value = node.text;
      const words = wordsIn(value);
      const reward = chanceReward.test(words);

      // The store sells full-game access. Existing draws use the club economy.
      if (/\b(?:loot boxes?|gacha)\b/.test(words)
        || (commercial && reward)
        || ((rewardFlow || reward) && (paidCurrency.test(words) || storePrice.test(words) || storeApi.test(words)))
        || /\bpaid (?:packs?|card packs?|rerolls?|random rewards?)\b/.test(words)
        || (rewardFlow && /(?:\/commercial\/|revenuecat|cordova-plugin-purchase|^purchase$)/i.test(value))) {
        paidChance.push(findingAt(node, value));
      }

      // Catch gameplay names, routes and actions. Let incidental prose stay flavour.
      const featureName = ts.isIdentifier(node) || /^[\w]+(?:[/:._-][\w]+)*$/.test(value);
      const actionText = !ts.isIdentifier(node) && (gamblingActions.some(action => action.test(words)) || gamblingLabel.test(words)
        || /^(?:(?:Open|Visit|Go to|Hit) (?:the )?)?TAB[!:.\s]*$/.test(value.trim()));
      if ((featureName && gamblingName.test(words.replace(/[/:.]/g, ' '))) || actionText) {
        gambling.push(findingAt(node, value));
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  return { paidChance, gambling };
}

describe('ratings guardrail', () => {
  // Skip the vendored engine and the real-world town list (which includes Casino, NSW).
  const findings = readdirSync('src', { encoding: 'utf8', recursive: true })
    .map(path => path.split(sep).join('/'))
    .filter(path => /\.(?:[cm]?[jt]sx?|json)$/.test(path) && !path.startsWith('vendor/') && path !== 'data/towns.json')
    .sort()
    .map(path => checkSource(`src/${path}`, readFileSync(`src/${path}`, 'utf8')));

  it('keeps paid chance out of the store and reward flows', () => {
    expect(findings.flatMap(result => result.paidChance)).toEqual([]);
  });

  it('keeps betting and gambling minigames out of gameplay', () => {
    expect(findings.flatMap(result => result.gambling)).toEqual([]);
  });
});
