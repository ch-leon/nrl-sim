# Does one way of spending win? (23 December 2026)

Issue [#1783](https://github.com/ch-leon/nrl-sim/issues/1783), part of #562. **No strategy
dominates on AU Normal, so this run gives no reason to change a price or reward.** Putting
buildings ahead of players is the weakest start, and early cap upgrades did not buy a better side.

Five coaches play the same way and differ only in what they do with cash
([rules](../specs/ai-persona-playtesters.md#spending-strategies-1783)). Each played the same 30
seeds for five seasons, moving up when a league opened: 150 careers, 747 seasons (302 Local,
255 Championship, 190 Premier), no problems reported.

| Mean per career | Wins | Titles | Closing best nine | Closing cash | On players | On buildings | On the cap | Reached Premier | Sacked |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Conservative | 49.6 | 2.2 | 79.4 | $164,900 | $557,300 | $565,800 | $61,000 | 22 of 30 | 0 |
| Recruitment first | 49.1 | 1.9 | 77.7 | $118,400 | $657,800 | $455,100 | $46,000 | 16 | 0 |
| Balanced (control) | 47.7 | 2.1 | 77.8 | $78,700 | $641,600 | $600,100 | $0 | 19 | 1 |
| Cap upgrade first | 46.3 | 2.1 | 76.4 | $146,200 | $580,900 | $208,100 | $318,000 | 21 | 2 |
| Development first | 45.3 | 1.8 | 76.5 | $71,700 | $411,200 | $777,600 | $15,000 | 15 | 1 |

Total spending was close: $1.19m to $1.33m a career.

## Against the balanced control, on the same seeds

| Mean gap [95% range] | Wins over five seasons | Titles | Closing best nine |
| --- | --- | --- | --- |
| Conservative | 1.9 [-0.1, 4.1] | 0.10 [-0.27, 0.47] | **1.6 [0.5, 2.8]** |
| Recruitment first | 1.4 [-0.4, 3.2] | -0.20 [-0.73, 0.37] | -0.1 [-1.8, 1.6] |
| Cap upgrade first | -1.5 [-3.4, 0.4] | -0.07 [-0.40, 0.30] | **-1.3 [-2.1, -0.6]** |
| Development first | **-2.4 [-4.5, -0.3]** | -0.30 [-0.67, 0.10] | -1.3 [-2.8, 0.2] |

Bold ranges leave out zero. With twelve comparisons, one of them could be luck.

## What it says

- **Titles:** no gap is clear of luck.
- **Buildings first** costs about half a win a season. It signs three players in season one
  where the balanced coach signs seven.
- **Cap upgrades first** spends $318,000 on room it does not turn into a stronger side.
- **Waiting is not punished.** Holding $100,000 left a slightly stronger side, and about
  $86,000 more in the bank. The extra wins are not clear of luck.
- **Cash is not the late limit.** By season five the salary cap stops the recruitment-first and
  conservative coaches signing in more weeks than cash does.

## What it does not say

- One pack, one difficulty and five seasons. A building that pays back later is undersold.
- The coaches are simple rules, not people. A person would switch plans mid-career.
- Reserves change timing and mix together. The control separates them only for the conservative coach.
- Card Week and missions were off.
- Whether strong clubs win too easily in Premier is [#832](https://github.com/ch-leon/nrl-sim/issues/832), not measured here.

Evidence: [report and per-career summary](https://github.com/ch-leon/nrl-sim/tree/balance-log/runs/2026-12-23-spending-strategies),
from commit `35915bbb` ([run](https://github.com/ch-leon/nrl-sim/actions/runs/51270166465)). The
four strategies' 120 careers came out identical in an earlier run without the control.
