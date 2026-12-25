# Win and miss cards

Status: built. The look was approved on 24 December 2026. Raised by a coach on 24 December 2026: they lost
their first Open Cup tie, had forgotten it was a knockout, and nothing but the match
report said they were out or what the prize was.

**The rule.** When the club wins something, or loses its shot at something, one card says
what it was and why. Won is gold and the prizes drop in. Missed is grey: each prize shows
in full colour for a beat, then goes grey and struck through.

## Where it shows

| Moment | Where | Won | Missed |
| --- | --- | --- | --- |
| Open Cup tie | Full-time card and match report | Prize money, supporters, gear or the trophy, and the week of the next tie | "Out of the Open Cup", the score margin, that it's a knockout, and the money, supporters and trophy that went with it. Money already won is named as kept |
| League final lost | Full-time card and match report | As before | That one loss ends the season, the title prize and the title |
| Forfeited cup tie | Card on the grounds | Through, with no prize (a walkover pays none) | Out, and why |
| Mission back | Card on the grounds | What the player brought back, and his line | A player called home gets the toast he always had |
| Mini mission finished (a "goal" on screen) | Card on the grounds | The skill or reward, such as the documentary's fee and supporters | Why it ended, and what was on offer |
| Mick's contests, once the player is home | Card on the grounds | The purse, any gear and his XP | The score, and the purse, gear and title he missed. His camp XP is named as kept |
| Skills Camp | Card on the grounds | XP and stat points | Why he couldn't go, and the XP |
| Supporter milestone | Card on the grounds | The Snags, and the head count that earned them | |
| New gear from a long injury or a League title, or from a sponsor signed over a Long Lunch | Card on the grounds | The item, where it came from and what it does | |
| A star leaves after you turned down a [rival's bid](career-competitions.md#rival-bids-for-your-star) | Card on the grounds, next season | | Where he went, why, and the fee you said no to |
| Sponsor signed at a sit-down | The signing receipt | The same gold card, over the pay and perk lines | |

Gear that comes with a cup tie, a mission, a contest or the minor premiership shows on that
card, not twice. News still records everything.

## Before the match

An Open Cup tie says it's a knockout in four places: Play Week ("Cup knockout · away"),
the next-match preview ("On the line"), the match intro (Mick's line has the prize), and
the first line of the cup's entry terms. The prize quoted is the one the tie pays.

## How it behaves

- Cards on the grounds open once, after the week is saved and before the week's payout.
  Reloading never replays one.
- Test builds can skip several weeks. The skip isn't interrupted, and missions, mini
  missions and forfeited ties from it open together on one card when it stops. A cup tie
  played during the skip isn't on that card. Player builds have no multi-week skip.
- Escape, Android's Back or a tap outside closes the card.
- A finished mini mission shows a prize only when the save records that it was given.
- It waits for a match, another dialog, an open screen or the tutorial to finish.
- Cards from the season's last week wait behind the season review and the league choice, and
  open on the grounds once the next season starts. Opening another career drops them.
- With Reduce Motion the card is still, and says the same things.
- Nothing about prizes, odds or the save changed. The card reads receipts already saved.

## Building on it

`src/systems/rewardMoments.ts` turns saved receipts into a `RewardMoment` (title, reason,
prizes) and has no DOM. `src/ui/rewardMoment.ts` draws it. To add a moment, return it from
`settledMoments`, or put `rewardMomentEl` on a card that's already open.

## Left as toasts

- Boot deal and White Boots money, which can land most weeks.
- A sponsor becoming available, which is a chance and not yet a reward.
