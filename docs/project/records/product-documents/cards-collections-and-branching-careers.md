# NRL Sim — Cards, collections and branching careers

[Project library](../../README.md) · [Product Documents](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> <b>Decided and filed — </b><b>2026-11-27</b><b>:</b> see <b>section 25</b> for the owner's 34 Card week decisions and the GitHub issues built from them (picks show 5 and keep 2, weekly fatigue, blueprints, card fees). <b>Design background — </b><b>2026-11-26</b><b>:</b> see <b>section 24</b> for a 9 Kings-style "card week" design (pick 1 of 3 after each match, team-sheet combos), built as an off-by-default Labs career option. <b>Latest owner decisions — </b><b>2026-11-23</b><b>:</b> see <b>section 23</b> for the current mixed opening-pack and permanent-collection model, proposed unlock catalogue and playtest plan. A new club has a playable basic squad, and <b>every card player, even grey, improves on the equivalent basic starter</b>. The opening pack is supplemented by multiple album choices; the former one-hero swap proposal is superseded. <b>Career-ending sacking is an open playtest option</b>, not an agreed feature to remove. The page remains <b>In review</b>; all card counts, effects and unlock routes are test proposals.

> <b>Design intent:</b> keep the existing NRL Sim experience—recruit, train, play and build—while making each club career different through exciting card discoveries, selected cards from a permanent collection, meaningful combinations and branching opportunities. A lucky opening can include an already outstanding player. Cards introduce real club assets and possibilities; the rugby simulation remains the game.

> <b>Status: ready for design review, not an approved implementation specification.</b> This page consolidates the conversation through 2026-11-22. It distinguishes owner-confirmed direction, working proposals and unresolved decisions. The latest two-season campaign recommendation has not been approved as a final rule. No feature delivery or balance validation is claimed by this document. ([Discussion 2](#discussion-2))

Project: [NRL Sim](../project-snapshot/nrl-sim.md) · Home: [NRL Sim HQ](../project-snapshot/nrl-sim-hq.md)

Topic: roguelike and roguelite ideas applied to a persistent sports-management career.

> <b>Latest review — </b><b>2026-11-22</b><b>:</b> all 39 Claude review discussions have been read. Section 22 records the reconciliation, source-checked corrections, recommended responses and remaining owner decisions. In particular, the checked League code still permits sacking, and Premier can be unlocked at the end of season two before first being played in season three. Review status remains <b>In review</b>.

<b>Review request for Claude:</b> read this page as a product-design proposal, challenge its assumptions, and leave inline comments on the relevant passages or question IDs. Preserve the owner's intended experience, especially the immediate value of a superstar pull. Identify contradictions, dominant strategies, excessive complexity and the smallest convincing prototype. Put your principal recommendations in a page-level summary comment. Detailed review guidance is in section 20. The owner will bring the review back to ChatGPT for reconciliation.

<table-of-contents />

## 1. The experience we are trying to create

The owner likes the newer leagues and special events and wants more reasons to enjoy a second, third or longer playthrough. The opportunity is to make different things happen to a club, then let the player decide how to use them. The desired variation affects recruitment, tactics, development, buildings, event choices and ambitions.

The central statement from the conversation is:

> “At its core no matter what cards you draw - it’s still the same nrl sim underneath. You recruit, train, play, build etc.”

The excitement includes a strong, immediate lucky reward:

> “I’ve just pulled a shiny winger and so now I get to start my new club with him.”

That winger may already be a superstar. ([Discussion 3](#discussion-3)) He does not have to be an ordinary prospect who becomes good only after several seasons. The player should feel that this opening changes what is worth attempting now.

There are four connected motivations:

- <b>Discover:</b> enjoy a surprising player, coach, building, sponsor, piece of gear, perk or invitation.
- <b>Adapt:</b> change a plan because that discovery combines with something else in the club.
- <b>Achieve:</b> pursue sporting success, a score, a particular goal or an unusual unlock chain.
- <b>Collect:</b> retain discoveries across careers and deliberately bring selected possibilities into another start.

A successful career should produce a story the player can explain: “I pulled an excellent winger, brought an attacking coach from my collection, recruited a half to supply him and ended up chasing a cup and a coastal invitation.” Another opening might support an academy club, an offloading side or a veteran team attempting one last title.

The ordinary opening matters too. A career without a spectacular card still needs enjoyable decisions and achievable ambitions. ([Discussion 4](#discussion-4)) It does not need to be secretly adjusted to have identical strength to a lucky opening.

## 2. Agreement and proposal ledger

### 2.1 Owner-confirmed direction

| ID | Direction to preserve | Meaning for the review |
| --- | --- | --- |
| D01 | Recruit, train, play and build remain the core | Cards support the existing sports-management game. |
| D02 | Career-ending sacking is an open playtest question (updated 23 Nov) | Earlier no-permadeath wording is superseded by the 23 Nov discussion: sacking may create useful FTL-like pressure and remains a playtest option. Do not assume sacking must be removed. Campaign results and club termination remain separate questions. |
| D03 | This is not a card battler | The pack and card presentation does not replace matches with card combat. |
| D04 | Careers should differ meaningfully | Different discoveries and choices should affect how the player manages the club. |
| D05 | Perks and combinations are appealing | The owner endorsed building around interacting opportunities and abilities. |
| D06 | Events can lead to different later opportunities | What the player enters or chooses can influence what becomes available next. |
| D07 | Keep a permanent card collection | Longer careers and further playthroughs should both contribute to collecting. |
| D08 | Random opening plus selected collected cards | 23 Nov clarification: open a mixed random pack, then add multiple previously unlocked cards from the permanent collection. Multiple collected players are allowed. Initial rough ranges are 5–10 pack cards and 3–4 collection picks, not final counts. |
| D09 | Packs continue through the season | Collection should not be confined to the new-game screen. |
| D10 | A shiny player may already be outstanding | Immediate superstar quality is an intended reward, not an accidental balance problem to remove. |
| D11 | Avoid free collection farming through New Game | Repeatedly opening and abandoning starts should not fill the permanent album without meaningful play. |
| D12 | Specific conditional unlock journeys are attractive | The FTL inspiration includes opportunities that cannot be completed in every playthrough. |

### 2.2 Owner ideas and working parameters still under review

The owner raised a main challenge lasting roughly one or two in-game years, or ending when a specific goal is achieved, with optional continued play afterward. This is a promising structural direction; the default duration, endpoint and scoring are unresolved.

| Topic | Current working proposal | What remains unsettled |
| --- | --- | --- |
| Campaign format | Prototype two scored seasons, then offer continued management of the same club | One season, two seasons or a goal-based ending; actual session length |
| Selected starter cards | Add several collected cards after seeing a mixed opening pack; multiple collected heroes are allowed | Test 3 or 4 picks; exact number, booster effects and overall balance open |
| Starter collection gate | Use starting cards immediately; bank new ones after meaningful career progress | First completed league season was an example, not a settled threshold |
| Permanent versus current availability | The album remembers ownership; each career has a subset available to use | Precise entitlement of each card type and when it activates |
| Degree of restriction | Keep club essentials reliable; let cards strongly shape specialist options ([Discussion 5](#discussion-5)) | Which players, buildings, staff and routes belong on each side of that boundary |
| Active perks | A small limited set, with replacement choices | Number of slots, durations, stacking rules and when changes are allowed |
| Rewards | General and themed packs plus specific rewards for specific chains | Frequency, sizes, probabilities, source pools and choice-versus-keep-all formats |
| Duplicates | A duplicate may be useful in another career; unusable repeats need a useful policy | Replacement, protection and the collection-complete experience |
| Scores | Record a result at the campaign boundary; later continuation does not rewrite it | Categories, weights, difficulty treatment and any competitive format |

### 2.3 Interpretations that have been corrected

<b>Rarity is not limited to high potential or situational utility.</b> Those remain possible card designs, but the owner explicitly wants immediately powerful pulls. A rule that every rare player must have a balancing weakness would be too restrictive.

<b>Permanent progression need not be purely cosmetic or equally powerful.</b> Collecting an excellent starter can provide a real advantage in later careers. This creates a balance question; it does not invalidate the idea.

<b>The current anti-farming proposal allows fresh random starts.</b> The proposed gate is on permanent collection, not a settled rule that every restart must show the same remembered pack. A remembered offer is an alternative to assess, not the accepted model.

<b>Two seasons is a recommendation, not an approved default.</b> The owner introduced the bounded-campaign idea; the specific two-season recommendation followed it.

<b>Illustrative names, amounts and effects are not commitments.</b> “Founding Pack,” “The Comet,” perk examples, pack sizes, rarity bands and scenario timing below are working language for review.

## 3. Existing game foundations and evidence boundaries

This proposal builds on the current project direction. The relevant former workspace sources are:

- [Product](../workspace-pages/product.md): approachable club management, readable live Nines, recruitment, training, coaching and club identity.
- [Game Design Bible](../workspace-pages/game-design-bible.md): how the club, preparation, match and season systems connect.
- [Career progression, competitions and rewards](career-progression-competitions-and-rewards.md): selectable leagues, persistent players, optional events, assignments, specific rewards, invitations and continued ambitions.
- [Player progression: stars, potential and XP](player-progression-stars-potential-and-xp.md): readable player ratings, position-relevant attributes, XP and potential ceilings.
- [NRL Sim — Simplified finances and salary-cap progression](simplified-finances-and-salary-cap-progression.md): annual salary-cap commitments separated from club cash, recruitment and investment choices.
- [Big Mick’s Break the Line — rules, coaching and rewards](big-micks-break-the-line-rules-coaching-and-rewards.md): the existing named challenge and its connected Invitational.
- [Shipped (changelog)](../workspace-pages/shipped-changelog.md): dated implementation summaries.

The career source records delivered league choice, persistent players, optional Open Cup entry, Skills Camp, Big Mick’s challenge and event discovery. Its broader design also includes future event families, trait rewards, sponsors and gear. Those future capabilities must not be described as already implemented merely because they appear in an idea table.

Some older overview sections lag their dated release notes. This capture reviewed former workspace context and the conversation; it did not inspect the repository or run the game. ([Discussion 6](#discussion-6)) Existing exact save versions, prices and feature flags should be checked against code before implementation. Nothing here supersedes unrelated finance, save or progression contracts by implication.

## 4. Games and other inspirations

The following comparisons identify specific ideas to borrow. They do not propose copying an entire reference game or imply that one reference already implements this combined design.

### 4.1 Slay the Spire: combinations and changing routes

The official description emphasises selecting cards that work together, interactions with relics, and different routes, enemies and rewards. The NRL Sim interpretation is to discover players, coaches, facilities and perks that change which recruitment decisions and event paths are attractive. ([Discussion 7](#discussion-7)) The interface can celebrate a card reveal while rugby continues to resolve through the existing simulation.

Source: [Slay the Spire — official store description, Features](https://store.steampowered.com/app/646570/Slay_the_Spire/).

### 4.2 Against the Storm: adapting a management plan

The official description combines management with changing conditions, building blueprints, perks and trader offerings, and progress carried between expeditions. The relevant lesson is that familiar management actions can produce different plans when specialist options vary. NRL Sim would preserve the club after its scored period if the player wishes; settlement destruction and forced rebuilding are not part of the intended adaptation.

Source: [Against the Storm — official store description, About This Game](https://store.steampowered.com/app/1336490/Against_the_Storm/).

### 4.3 FTL: specific discoveries and new starting options

The owner recalled ship unlocks requiring particular circumstances and choices, sometimes making an unlock impossible in a particular run. That is the inspiration for rare NRL card chains and new starting possibilities.

There is also a useful historical caution. In their Advanced Edition discussion, FTL’s developers said quest unlocks had become more dependent on random world arrangements than intended and encouraged repeated restarts. They proposed an additional victory-based route alongside the quests. For NRL Sim, the inference is to preserve exceptional conditional discoveries while giving ordinary play dependable collection progress.

Source: [FTL developers — Advanced Edition ship-unlock discussion](https://subsetgames.com/forum/viewtopic.php?t=20034). The original post was by Justin, signed “justin & matt,” in November 2013. The search-indexed post was readable; direct forum access was blocked during research. This is evidence of the historical design discussion, not a verification of every ship’s current unlock requirements.

### 4.4 Polytopia: judging an attempt at a defined endpoint

The official-site-linked community wiki describes Perfection as maximising score within 30 turns. The NRL adaptation is a defined in-game scoring window or goal, followed by a clear result. Continuing the same club afterward is our proposed behaviour; it is not presented as a verified feature of Polytopia’s post-score flow.

Source: [Polytopia — Perfection guide](https://wiki.polytopia.com/wiki/strategiesperfection). The guide is linked through the official site’s wiki, rather than being a developer-authored design statement.

### 4.5 Existing Kairosoft and Retro Bowl influences

The project’s Product page already identifies Kairosoft-style management and Basketball Club Story as references for approachable management and lively matches. The player-progression specification names Retro Bowl’s readable rating, potential and attribute presentation. These remain useful constraints: the new systems should strengthen the playful club story and stay understandable on the player and club screens. ([Discussion 8](#discussion-8))

Sources: [Product](../workspace-pages/product.md) and [Player progression: stars, potential and XP](player-progression-stars-potential-and-xp.md). No claim is made that either reference uses the proposed collection system.

### 4.6 Sports trading cards: anticipation and memory

The owner proposed a sports-card presentation: opening a pack, discovering a shiny player, collecting unusual cards and remembering a particularly lucky reveal. This is a presentation and progression preference from the conversation. ([Discussion 9](#discussion-9)) Foil effects, rarity names and the final art style have not been approved. Earlier conceptual descriptions should not be treated as approved visual assets.

## 5. A clear model for cards, collections and clubs

The review should distinguish the permanent collection from the actual state of each club.

| Term | Proposed meaning |
| --- | --- |
| Card definition | An authored player, speciality, blueprint, staff option, sponsor, gear item, perk or opportunity, with a clear promised entitlement. |
| Permanent collection | The profile’s record of cards it has earned. It survives the end of a scored attempt and starting another career. |
| Career availability | The cards or options this particular club has drawn, selected, earned or otherwise lawfully acquired. |
| Active asset or effect | A real player in the squad, constructed facility, hired coach, accepted sponsor, equipped item or active perk. |
| Selected starter card | A collected card chosen for a new career after seeing its opening pack. |
| Pending founding discovery | A newly revealed starting card usable in that club but not yet banked permanently under the proposed milestone rule. |
| Scored campaign | The opening period or objective against which a result is recorded. Its boundary need not end the club. |
| Continuing career | The same club after the scored checkpoint, retaining its history and unfinished opportunities. |

The important proposed rule is that owning a card in the album does not automatically make it available in every club. ([Discussion 10](#discussion-10)) Selecting it at the start or acquiring it during that career makes it relevant to that club. Otherwise a large collection would eventually remove most variation in access.

Collecting a player should preserve the advertised starting version, including superstar quality where that is the card’s promise. Further training, age, contract history and trophies from one career do not automatically transfer into another. Within a career, the player remains a real individual: selling or retiring him does not create a replacement copy just because his card is in the album.

Open identity question: is a special player card a recurring named character, an archetype that generates a new player, or a fixed starting character with some variation? ([Discussion 11](#discussion-11)) Each can work, but the choice changes collection attachment, replay identity and duplicate handling.

## 6. The opening experience

### 6.1 Proposed sequence

1. Establish the club and its normal starting context.
2. Open the random founding pack.
3. Understand what each card grants now and what still requires a club decision or cost.
4. After revealing the mixed opening pack, choose multiple eligible cards from the permanent collection; the 23 Nov test suggestion is three, with three or four still open. ([Discussion 12](#discussion-12))
5. Confirm the starting squad, cap commitments, available special options and campaign terms.
6. Enter ordinary NRL Sim play, with an early chance to see the discoveries matter.

The pack should not have to supply every ordinary player. A complete, viable starting squad and essential club functions remain dependable; the pack changes the special ingredients. The exact relationship between normal squad generation, guaranteed cards and special draws is open.

Selecting after the reveal matters. A player who draws a superstar winger might bring an attacking coach, a supporting half or a defensive perk. The same collection can support several choices depending on the opening.

### 6.2 Historical one-versus-two proposal (superseded for the current test)

One gives the player a familiar starting point and leaves more room for the random pack to redirect them. Two allows more deliberate combinations and makes the collection feel immediately useful. That was the earlier proposal. On 23 Nov the owner proposed allowing several collection selections (roughly three or four) after a mixed pack; the exact count remains unsettled.

The review should test whether selected cards are additional to a fixed random pack, replace random slots, or occupy category-specific slots. These are alternatives, not cumulative requirements. A first-time player may need a small introductory selection so the start still contains a meaningful choice before a collection has grown.

A fixed number of selection slots would let a larger album expand choice without continually adding more starting assets. However, the selected card can still be stronger than an introductory card. The design does not promise equal starting power across collection sizes.

### 6.3 What each type of card promises

| Card type | Intended opportunity | Rule that needs to be explicit |
| --- | --- | --- |
| Founding player | A usable real squad member, potentially already excellent | Starting contract, salary-cap treatment, registration and player identity ([Discussion 13](#discussion-13)) |
| Later player discovery | A player, recruitment right or specific opportunity | Whether the player joins, becomes available to negotiate with, or requires another step |
| Building | A special blueprint or a clearly specified existing facility | Whether construction is free, discounted or bought normally; space and upgrade rules |
| Staff | A coach or other appointment with a distinctive contribution | Whether the card hires them or unlocks an offer; fees, slots and duration |
| Sponsor | A concrete offer with visible conditions and benefit | Acceptance, requirements, cash timing and expiry; no hidden contract consequences |
| Gear | An item usable by an eligible player | Slot, effect, transfer, duration and stacking; the gear system is a separate design dependency |
| Perk | A club or player effect influencing decisions | Scope, activation, duration, stacking and replacement |
| Invitation or contact | Access to a route or entry opportunity | Calendar, eligibility and qualifications still required in this career |

Card language must distinguish “joins now,” “blueprint unlocked” and “offer received.” A founding superstar presented as joining the club must not turn out to be an unaffordable future possibility.

## 7. Superstar pulls, rarity and the economy

### 7.1 Preserve the immediate payoff

A rare player may have exceptional current ability. Other rare cards might be valuable through potential, a signature ability, an unusual combination or access to a route. Rarity can communicate several kinds of excitement; the exact taxonomy is open. ([Discussion 14](#discussion-14))

The owner’s superstar example permits unequal lucky starts. Do not automatically reduce the rest of the opening squad or silently strengthen opponents solely to cancel the star’s advantage. An ordinary opening still needs a viable club and enjoyable objectives, but it need not have the same expected score as an exceptional pull.

Training remains relevant because the rest of the team develops, prospects can still be rewarding, and one outstanding winger does not fill every position. The design should test that this remains enjoyable inside the proposed campaign length.

### 7.2 Founding terms must be designed deliberately

The finance source separates annual salary commitments from club cash and keeps ordinary recruitment decisions meaningful. A founding player’s availability must be reconciled with that system. The page does not select a hidden cap exemption, free lifetime contract or a particular discount formula.

Review alternatives include a published founding contract, a starting allocation that accommodates the card, or another explicit policy. The player needs to see the actual commitment and future renewal implications. A surprise cost at the first rollover could make an initially exciting reveal feel misleading.

After the opening, normal ownership, recruitment, development and contract rules should continue to apply unless a card expressly defines a different allowed effect. A special opportunity must not duplicate a player already owned by another club or undo a transfer.

### 7.3 Collection strength and dominant selections

Once a superstar is collected, choosing him repeatedly can be a legitimate benefit. ([Discussion 15](#discussion-15)) The concern is whether that choice becomes so dominant that coaches, facilities, invitations and other players stop being interesting selections.

Possible responses to review include more valuable opportunity cards, distinct campaign ambitions, category-specific slots, or restricted starting sets in optional challenge formats. Automatically weakening the advertised superstar is not the default answer. A competitive equal-start mode, if later desired, can have separate rules from personal careers.

## 8. Permanent collection and protection against free restart farming

### 8.1 Current working proposal

New careers can have fresh random openings. Newly revealed founding cards are immediately usable in that club, but become permanently collected only after meaningful career progress. ([Discussion 16](#discussion-16)) Completing the first league season was the initial example. Earned event and milestone packs can grant permanent collection progress when their rewards are earned.

This is intended to stop free album progress from repeatedly pressing New Game. It does not stop someone looking for a preferred starting hand and then actually playing that career. The review must distinguish those behaviours.

The entitlement also needs to be clear when an opening asset changes before banking. If a founding player is sold, released, retires or otherwise leaves the squad, or a founding perk is replaced, does completing the milestone still collect the original discovery? Separating the recorded discovery from current possession could prevent ordinary club decisions from unexpectedly forfeiting a collection reward. This policy remains open; players should not have to guess whether they must retain every opening asset until the checkpoint.

| Behaviour | Intended treatment under this proposal |
| --- | --- |
| Open and immediately abandon many careers | No new permanent founding cards from those abandoned openings |
| Complete the qualifying career milestone | Bank the eligible founding discoveries once |
| Earn a genuine event or milestone pack before that point | Award its stated collection entitlement normally |
| Finish an unsuccessful season | Can still qualify; winning is not inherently required |
| Use auto-sim, auto-coach or fast-forward | A supported way to play; do not require watching animations to make progress count |
| Reload, reimport or reopen an already awarded result | Preserve the same entitlement; do not create a second award |
| Complete a genuine different career | Can earn its own valid rewards under the published rules |

### 8.2 The trade-offs need review

Banking late is harder to farm casually, but delays ownership of a lucky discovery. Banking early feels better, but may make repeated short starts the fastest collection strategy. The initial season-length suggestion is a hypothesis to test against actual playtime.

A remembered opening offer, a separate starter pool or limits on qualifying founding rewards are alternative designs. None should silently replace the current fresh-start proposal. Real-world waiting timers, required accounts or new token currencies are not established requirements.

The system should discourage ordinary reward exploits through clear rules and durable records. It does not need to become a project to prevent every possible offline save edit.

### 8.3 Continuing must compete with restarting

Compare total collection progress, including the founding cards that bank, not just the number of normal packs. If the first season awards a large opening set plus ordinary rewards while later seasons award only a small pack, abandoning clubs could remain the best strategy even after the free-reroll loophole closes.

Long careers can provide deeper events, achievements and appropriate ongoing acquisition. Fresh careers provide different starting combinations and circumstances. The desired result is that both are worthwhile; an exact equal reward rate is a balance hypothesis, not a confirmed numerical rule.

## 9. Packs during play, themed pools and duplicates

### 9.1 Candidate acquisition moments

| Moment | Purpose | Example reward direction |
| --- | --- | --- |
| Founding | Establish surprise and a starting direction | Mixed special ingredients alongside a reliable club baseline |
| Early meaningful milestone | Let the player discover something while it can still influence the season | A small general or relevant pack |
| Midseason achievement | Offer a pivot or strengthen an emerging plan | Staff, player, perk or sponsor possibilities |
| Named event | Connect chosen activities to likely discoveries | A themed reward pool or a specific earned card |
| Season completion | Reward ordinary continued play | Collection progress even without a title |
| Scored campaign checkpoint | Celebrate the attempt and its discoveries | A recorded result and a stated milestone reward |
| Long-term achievement | Give established clubs further ambitions | Deeper routes and significant collection milestones |

These are candidate sources, not seven mandatory pack grants. ([Discussion 17](#discussion-17)) Frequency, pack size and the balance between general and themed rewards are open. Repeated pack screens should not interrupt every ordinary week.

### 9.2 Choosing an event can steer the next discovery

Themed pools could connect a forwards’ challenge to contact-related players, coaching or gear; a youth event to development staff and academy opportunities; a kicking contest to specialist coaching; and a sponsor tournament to club programmes or facilities.

This gives the player influence over randomness. A goal such as finding more development-related options becomes a reason to pursue certain opportunities. The pool should be understandable enough to guide a choice without revealing every surprise. ([Discussion 18](#discussion-18))

A specific conditional unlock chain should normally award its stated card directly on completion. An additional random pack can be a separate reward. Completing a demanding chain only to receive another chance at its advertised discovery needs a strong justification.

### 9.3 Keep-all packs and choice rewards

The owner wants to keep discovered cards. The working suggestion was that most earned packs grant their contents, while occasional clearly labelled reward choices could offer one card from several. ([Discussion 19](#discussion-19)) If a choice interface reveals alternatives, the unselected options should not misleadingly appear collected.

The review should decide when a reward is granted, when its contents are determined and what happens if the game closes during the reveal. Reopening the same earned pack should not generate new contents or another award.

### 9.4 Duplicate cases are different

| Case | Why it matters | Candidate response |
| --- | --- | --- |
| Already in the album, absent from this career | May be a valuable new option for the current club | Allow normal career use without pretending it is a new album entry |
| Already available as a unique option in this career | Could be a useless reward | Replace with another eligible card or a clearly useful stated alternative |
| Same named player already at this club or a rival | Risks duplication or invalid ownership | Apply an explicit unique-player policy; never silently spawn another copy |
| Meaningful collection milestone gives only repeated album entries | Can frustrate collection progress | Consider unowned-card protection within the appropriate eligible pool |
| Collection is complete | Packs may still vary career access and combinations | Continue useful career rewards without requiring an endless card-level system |

No duplicate currency, fusion system, consumable collection card or infinite rarity ladder is approved. ([Discussion 20](#discussion-20)) A finite collection with a satisfying completion point is a working preference to review.

## 10. Perks, specialities and combinations

The owner endorsed perks and the possibility that combinations change a career’s direction. Existing players, staff, buildings, tactics and events provide places for those effects to matter. The aim is a small number of understandable choices rather than an accumulation of minor modifiers. ([Discussion 21](#discussion-21))

All examples in this table are proposed effects, not implemented rules:

| Concept | Illustrative effect | What becomes attractive |
| --- | --- | --- |
| Back the youngsters | A nominated developing player gets a bounded development benefit from real league appearances | Playing a prospect alongside experienced support |
| Second-phase football | Access to a distinctive offload-and-support play | Offloading forwards and players who can support them |
| Impact player | A nominated substitute gets a brief carrying benefit on their first entry | A powerful bench player and a deliberate substitution decision |
| Veteran mentor | An experienced player helps a selected youngster while both remain at the club | Keeping an older player for a contribution beyond current rating |
| Cup preparation | A useful preparation choice tied to a knockout commitment | A cup-focused seasonal plan |

Some effects could belong to a coach, some to a player speciality and some to a club programme. That does not require a separate navigation system or currency for each source. The player should be able to see the small set of currently relevant effects and understand when they apply.

Limited active slots could keep choices meaningful after the album grows. Two club-perk slots was an illustration. Slot count, whether effects replace one another, and how often changes are allowed remain open.

### 10.1 Duration should match the kind of reward

| Duration | Candidate uses |
| --- | --- |
| One event | Experimental coaching, preparation or event-specific combinations |
| One season | Club programmes and temporary staff or sponsor arrangements |
| Player career | A limited speciality and personal honours |
| Club career | Trophies, history, earned access and carefully bounded lasting effects |
| Across new careers | Collection ownership and the option to select a card under the starting rules |

Ending a seasonal training effect should not erase XP already earned. An expired sponsor should not silently rewrite signed contracts. Permanent rewards need coherent stacking rules so long careers remain manageable. These are integration requirements to resolve, not permission to alter the existing finance or progression model without review.

## 11. Branching events, situations and rare unlocks

### 11.1 Three useful kinds of branch

- <b>Choice branch:</b> the player deliberately takes one opportunity over another, perhaps because dates, participants or commitments conflict.
- <b>Achievement branch:</b> a result or milestone earns a new invitation or option.
- <b>Situation branch:</b> the current world, a discovered contact, a player or staff characteristic, and previous choices combine to make something possible.

These can overlap. A card can introduce the beginning of a route while later achievements qualify the club for further stages. Owning an invitation card in the album should not automatically award a later competition victory or bypass every qualification rule in a new career.

The existing Big Mick-to-Invitational sequence is a relevant foundation. The exact rules of that event should remain in its source document; the additional branches below are new proposals.

### 11.2 Illustrative rare chain: an exceptional winger

This is invented content for review, not a committed event family. ([Discussion 22](#discussion-22))

1. This career’s opportunity selection contains a coastal exhibition.
2. Entering it introduces a retired winger with a particular challenge.
3. The club accepts the challenge and completes its stated participant and sporting requirements.
4. That result opens an invitational or final encounter.
5. Completing the final requirement awards a specific exceptional winger card.

The point is a memorable route to a known discovery. It may compete with a league ambition for time or players. Another career may not contain the opening condition at all and may offer a different chain instead.

### 11.3 Rare absence is allowed; hidden impossibility is a review tension

The owner explicitly likes that not every rare unlock is possible in every playthrough. Do not flatten all branches into a checklist that every club can complete in one run.

At the same time, distinguish an absent opportunity, a missed annual window, an unmet eligibility rule, a failed sporting challenge and an opportunity that may return. A collection journal or opportunity description could reveal useful clues once a route is discovered. How much certainty to reveal is open: guaranteeing every started chain can finish would be a new rule, not an agreed constraint. ([Discussion 23](#discussion-23))

Some opportunities might recur in a continuing club. Others might depend on founding circumstances or a world variant and therefore motivate another career. The distribution between those types needs review so long play and fresh starts both have a purpose.

### 11.4 Main goals and side discoveries need different treatment

A randomly absent optional legendary-card chain can be part of replay variety. A selected main campaign objective that was impossible from the beginning is a different problem. Goal-based challenges should have technically achievable required conditions; they can still be difficult and can be lost through actual decisions or sporting results.

Do not rig matches, invent past wins or rewrite a rival’s history to force a story. Branches should respond to the real club state and honest results. Where the game-time calendar creates commitments, show relevant absences, eligibility and deadlines before accepting them.

## 12. A scored campaign or goal, with continued club play

### 12.1 The owner’s proposal

The owner asked whether the main aim could be to play a set amount of time—roughly one or two in-game years—to maximise a score, or to achieve a specific goal, then continue if desired. This would create an intentional endpoint for an attempt without requiring the player to abandon the club.

### 12.2 Current recommendation to test

Prototype two scored seasons, followed by a result and a choice to continue the same club or begin another campaign. Year one establishes a direction; an offseason lets the player respond; year two gives the first year’s discoveries a chance to matter. ([Discussion 24](#discussion-24))

| Format | Benefit | Concern to test |
| --- | --- | --- |
| One scored season | Quicker replay and immediate relevance of the opening pack | May finish before new league access, buildings or players pay off |
| Two scored seasons | Includes an offseason and a second attempt using discoveries | May take too much actual playing time for a satisfying repeatable attempt |
| Specific goal | Clear purpose and distinctive authored challenges | Variable duration, possible conflicts between speed and club development |

Choose based on observed playtime and player behaviour, not the calendar label alone. Watching, simulating and mixing the two can produce very different session lengths. No match-count or real-time duration has been established for this new format.

The opening campaign does not need to contain every league or unlock. If higher competitions normally require more seasons, continuation can be the way to pursue them. Do not silently bypass existing league qualification simply to fit an arbitrary two-year target.

### 12.3 Result and continuation flow

The proposed result screen would record the campaign’s sporting achievements, score, starting cards, major discoveries and memorable players. It would offer two clear choices:

- <b>Continue this club:</b> preserve the same players, contracts, facilities, honours and unfinished opportunities, and continue normal collection progress.
- <b>Start another campaign:</b> retain the existing save and create another scored attempt with a new opening and eligible collection selections. ([Discussion 25](#discussion-25))

Under the working model, the completed score is fixed at its boundary. Later play contributes to club history and ongoing rewards rather than rewriting that result. Starting another club need not delete the old one.

A mediocre campaign can still end with useful discoveries and a meaningful record. The endpoint is not a requirement for permadeath or an automatic sacking. Interactions with any existing board/failure systems need explicit review.

## 13. Scoring, ambitions and fairness

No formula is selected. The starting recommendation is to keep scoring understandable and make actual sporting achievements central. ([Discussion 26](#discussion-26))

| Candidate area | What might count | What needs scrutiny |
| --- | --- | --- |
| League achievement | Results, final placing, titles and the level played | Repeated easy-tier farming, unequal formats and difficulty settings |
| Major events | Significant cup or challenge accomplishments | Making every optional event feel compulsory; rewarding repetition excessively |
| Club progress | A small number of meaningful development or building milestones | Building spam, cash hoarding, reversible purchases and end-window manipulation |
| Specific ambitions | A declared challenge with clear terms | Whether this is part of the standard score or a separate goal-based format |

Do not award points merely for pulling a rare card. Its benefit is the player or option it gives the club. Equally, scoring mainly by improvement from starting ratings could disadvantage a superstar opening because the player has less room to grow.

A rare unlock hunt may be worthwhile even when it reduces the campaign score. The score should not make every other source of enjoyment feel like a mistake. Different routes can yield different personal records and collection outcomes.

Personal careers may embrace unequal luck and collection strength. If competitive rankings are later wanted, consider a separately defined challenge with the same starting conditions, difficulty and available selected cards. A shared world seed alone would not remove differences in permanent collections. No leaderboard is required by the current request.

## 14. Worked career examples

> All names, pack contents, effects, dates and outcomes in these examples are illustrative. They demonstrate intended decisions and review tensions, not approved content, odds or implementation.

### E1. The lucky winger and an immediate title attempt

The random opening reveals “The Comet,” an already excellent winger, a specialist-facility blueprint and a sponsor opportunity. The winger’s current ability is the reward. He joins on visible founding terms that fit the starting club rules; the blueprint clearly explains its construction cost.

After the reveal, the player selects a collected attacking coach. ([Discussion 27](#discussion-27)) They could instead have selected a defensive perk or a promising half, but choose to commit to their winger. They recruit a half who can supply him and improve the forward pack. Ordinary management remains relevant because the star needs a team around him.

A cup opportunity now looks attractive. The player enters, develops a supporting combination and attempts a result they would not have targeted with their previous opening. In a two-season prototype, the second year lets them use the league access and resources they earned.

At the checkpoint, the result records the achievements actually earned. The club can continue. Once the winger card is permanently collected, selecting him in a future career preserves his advertised superstar starting quality; extra progress from this particular club does not automatically transfer.

<b>Review focus:</b> immediate excitement, actual usability, the value of ordinary recruitment, future renewal terms and whether the star becomes the only sensible selected card.

### E2. An ordinary opening becomes an academy story

Another opening offers a dependable prop, a development programme and a useful recovery blueprint. No exceptional player appears. The club still has a legal squad, ordinary recruitment, training and access to competition.

The player chooses an available introductory mentor option or a collected development card. A youth-related opportunity offers immediate money or a longer development route. They choose the route, give a promising half real league minutes and recruit an experienced player to support him.

At the campaign checkpoint, the club may have fewer spectacular results than the lucky winger team but a useful core and new discoveries. The career can be satisfying without being mathematically compensated to achieve an identical score. Continuing is attractive because the player wants to see the young half lead the next season.

<b>Review focus:</b> first-time-player choices, ordinary-pack enjoyment, whether development pays off soon enough, and whether the score overvalues one style of club.

### E3. An unusual prop redirects an initially different plan

The player intends to pursue a young backline. Their opening instead contains an excellent offloading prop and a special contact associated with an individual challenge. They select a supporting-runner or coaching card from the collection and try a more forward-led approach.

The first challenge opens two different opportunities: specialist coaching that strengthens the main team, or another event route. The player chooses the route. Later rewards support a distinctive play, making a fast supporting player more valuable than another generic high-rated signing.

The resulting club identity emerges from several decisions. The initial pack suggests a direction but does not lock the player into it permanently.

<b>Review focus:</b> whether cards change decisions, whether the branch choice has a real cost, and whether the effects are visible in matches rather than only in a statistics screen.

### E4. A rare chain continues after the scored campaign

This career includes an unusual exhibition. It introduces a retired coach whose invitation depends on an eligible participant and a stated achievement. Pursuing it uses players and attention that could have gone into the league campaign.

The first stage earns another invitation, but the scored period ends before the chain is complete. The result is recorded while the invitation and progress remain with the club. The player chooses Continue, completes the final requirement later and collects the specific rare coach card. That later success does not alter the earlier campaign score.

Another career may never have the opening exhibition. It can offer different discoveries. The collection record can give useful clues without promising that every route exists in every club.

<b>Review focus:</b> long-career motivation, unfinished quest continuity, honest availability information and the relationship between score hunting and collection hunting.

### E5. Restarting, duplicates and repeating a favourite

A player repeatedly opens new careers without progressing. Under the current banking proposal, they can see different starting teams but do not permanently collect the new founding cards merely by viewing them. They eventually keep a strong opening and complete the qualifying milestone; its new founding cards bank once.

Reloading a pre-award save or importing a parallel copy should not repeatedly grant the same entitlement. This does not mean that finishing a genuine second career is invalid, or that auto-sim is illegitimate.

There is another case before the founding cards bank: start with a collected superstar, rush an easy early event for its permanent pack, abandon the club and repeat. A milestone that is already satisfied by the opening cards could create an even shorter loop. These are not closed merely by delaying founding-card ownership. Compare their reward rate and entertainment value with continuing the club before deciding whether an additional rule is necessary.

Later, a coach already owned in the album appears in a pack. That is useful because this club does not yet have access to the coach. An exact repeat of a unique card already fully available here needs a different handling rule.

Finally, the player selects the same collected superstar across several starts. That can be an intended pleasure. It becomes a concern if the selection is so strong that other starting choices cease to be attractive, or if the best collection strategy is always abandoning the club after the opening cards bank.

<b>Review focus:</b> the exact exploit being closed, cumulative reward rates, save identity, duplicate clarity and the balance between familiarity and novelty.

## 15. Presentation and player understanding

The pack opening can be a celebration: reveal, clear identity, current value, rarity or special quality, and what the club now receives. The presentation should be skippable while preserving the same result. Avoid making the player watch an animation to obtain a different reward.

A useful card face needs to answer three questions quickly: what is this, why is it exciting, and what happens when I receive it? A player card should distinguish current quality from potential. A blueprint should say whether construction is still required. An invitation should state when it can be used and what eligibility remains.

The album should distinguish owned cards, pending founding discoveries and known but uncollected possibilities without filling the main club screen with collection administration. Rarity should be understandable without relying only on colour or foil effects. The detailed visual system requires separate design work.

The existing landscape phone experience and the push towards readable player screens remain relevant. New features should use the club, player and opportunities flows where possible. Gear, sponsors and perks should not each create a large unrelated management subsystem by default.

No real-world deadlines, login streaks, paid random-pack system, card trading marketplace or duplicate-crafting economy has been requested or approved. This review assumes gameplay-earned rewards. Commercial policy is outside this design decision, rather than silently settled by the trading-card metaphor. ([Discussion 28](#discussion-28))

## 16. Integration questions for a technical review

This section identifies design consequences to assess before implementation. It does not prescribe a new architecture or claim these systems exist.

### 16.1 Profile progression and career saves

The album persists across careers, while each club retains its own assets and history. ([Discussion 29](#discussion-29)) A design is needed for multiple saves, exports/imports, recovery and device continuity. The profile must not forget collected cards when a club is deleted, and importing an old club must not unknowingly roll back the collection.

How profile and career backups travel together, whether a cloud account is needed, and how merging collections works are open. Do not assume the current native save copy or browser save format already implements a cross-career collection.

### 16.2 Stable rewards and random outcomes

An earned reward needs a stable identity and a clear once-only claim rule. ([Discussion 30](#discussion-30)) A saved pack should retain its contents through reloads. Parallel copies of the same career need a coherent policy, while genuinely different careers must still be able to earn rewards.

Content changes should not erase an already earned discovery or silently replace a revealed player. Exact versioning, recovery and migration rules belong in the later technical contract.

### 16.3 Player continuity

Special players must fit the existing world of real player identities, transfers, rival ownership and retirement. Starting-card injection must not create a duplicate of a named player already present elsewhere in that same career. A later recruitment card needs a lawful ownership and availability rule.

Across separate careers, a recurring card can create a fresh starting version according to the eventual identity model. Across stages of one career, it remains the same person.

### 16.4 Existing progression

Player XP, potential ceilings and the readable position-specific model remain the baseline. A rare player can begin at high current ability without requiring unbounded future growth. New traits or gear effects need clear interaction and stacking rules rather than an unexplained second permanent stat system.

The existing progression source supports capped training-rate changes and fixed potential rules. If this design genuinely needs to change those rules, record that as an explicit decision for review.

### 16.5 Finances and commitments

The annual cap and club cash remain separate. Starting stars, staff offers, construction and sponsors each need clear costs and obligations. Temporary effects must not silently invalidate signed contracts. Optional events should not become required to fund a viable club.

Existing contract-length and release-policy details should be verified independently before implementation; this document does not resolve them or treat an older finance paragraph as a fresh owner decision.

### 16.6 Calendar, assignments and branches

Use real participants, eligible dates and saved results. Players away at events cannot also appear in a club fixture. Published commitments and return timing must remain understandable. Story progression should survive the scored checkpoint and ordinary reloads, subject to explicit event rules.

### 16.7 Score records and continuing clubs

A campaign result needs a defined start, end and rule set. It should be recorded once and remain interpretable after later content changes. Continuation must preserve the club while separating later achievements from the completed score. Personal records and any future equal-start competitive format need distinct expectations.

## 17. Concerns and failure cases to challenge

| ID | Concern | Failure example | What a good answer needs |
| --- | --- | --- | --- |
| R01 | The reveal promises more than it gives | A shiny star is only an unaffordable negotiation opportunity | Clear entitlement and viable starting terms |
| R02 | Balance removes the excitement | Every rare pull is weakened or offset until it feels ordinary | Preserve real lucky advantages and test ordinary-run enjoyment separately |
| R03 | Collected power crowds out choice | The same superstar is always better than every staff or opportunity card | Attractive alternatives or a justified selection structure |
| R04 | Free collection farming | Repeated New Game openings fill the album | A meaningful acquisition gate, with clearly stated limits |
| R05 | The collection gate delays ownership | A long banking threshold makes a lucky discovery feel withheld | An understandable, enjoyable milestone and interim progress |
| R06 | Restarting remains optimal | Season one grants many more permanent cards than later seasons | Compare total acquisition and reasons to continue |
| R07 | Rare chains become blind frustration | A late requirement was impossible but never indicated | Deliberate mystery and availability rules |
| R08 | Randomness removes basic functionality | A club cannot train or field a workable team because it missed a card | Reliable essentials and legal openings |
| R09 | Optional events become chores | Every event is needed for score, cash or power | Viability and worthwhile choices when declining |
| R10 | Long careers converge on everything | All perks and specialist facilities become simultaneously active | Limits or trade-offs that preserve identity without erasing ownership |
| R11 | Score encourages awkward behaviour | Hoard cash, farm weak leagues or construct useless buildings | A clear sporting focus and explicit exploit checks |
| R12 | Short campaigns undermine development | Prospects and facilities never pay off before the result | Test real pacing and reward horizons |
| R13 | Continuation feels second-class | All meaningful rewards stop when the score closes | Ongoing collection, sporting and narrative ambitions |
| R14 | Save actions duplicate rewards | Reimporting a completed result grants another once-only award | Stable identities and recovery rules |
| R15 | Cards break player continuity | A player sold to a rival is spawned again from the album | An explicit single-career ownership policy |
| R16 | Too much administration | Perks, sponsors, gear and packs each demand frequent separate upkeep | A small number of consequential, readable decisions |
| R17 | Source status is confused | A proposed gear card is described as already supported | Distinguish concepts, existing foundations and delivered capabilities |
| R18 | Early rewards bypass the founding gate | Repeatedly rush an early event, or claim a milestone satisfied by starter cards, then abandon | Evaluate all early permanent rewards and legitimate playstyles, not only founding-pack banking ([Discussion 31](#discussion-31)) |

## 18. Open questions for comments

These IDs are intended as stable references in Claude’s comments and the later reconciliation. They are questions to resolve, not a request to implement every possible answer.

### Core shape

- <b>Q01 — How strongly should cards control availability?</b> Which specialist players, facilities, staff and routes require a career discovery, and which remain obtainable through ordinary systems? ([Discussion 32](#discussion-32))
- <b>Q02 — What is the main campaign?</b> One season, two seasons, a selected objective, or a simple initial format with others added later?
- <b>Q03 — How long should an attempt feel in practice?</b> What actual watch/sim mix and management time make restarting appealing rather than laborious?
- <b>Q04 — Which outcomes persist after the score?</b> Is the proposed fixed result plus fully continuing club the right model, and what happens to unfinished timed opportunities?

### Opening and power

- <b>Q05 — What does the founding pack contain?</b> How many special cards, which guaranteed roles, and how does it combine with the ordinary starting squad? ([Discussion 33](#discussion-33))
- <b>Q06 — One or two selected cards?</b> Should they be additional, replace random slots or use categories, and what does a first-time player choose from?
- <b>Q07 — Can all collected cards be selected at a new start?</b> How are advanced invitations, expensive assets and powerful combinations handled?
- <b>Q08 — How does a superstar join affordably?</b> What are the explicit founding contract, fee, cap and renewal rules?
- <b>Q09 — What does rarity communicate?</b> Current strength, special ability, potential, acquisition difficulty, visual treatment, or several clearly distinguished dimensions?
- <b>Q10 — What is a player card’s identity?</b> Fixed named character, archetype or a controlled variation; which starting properties remain consistent?
- <b>Q11 — What keeps collected favourites from making every start identical?</b> Which alternatives are attractive without weakening the owner's desired superstar payoff?

### Collection and rewards

- <b>Q12 — When do founding discoveries become permanent?</b> Is first-season completion too slow or too generous, and what earlier milestone would remain meaningful? ([Discussion 34](#discussion-34)) Does the original discovery still bank if its player leaves or its perk is replaced before the checkpoint?
- <b>Q13 — Is starting-hand fishing acceptable?</b> The banking proposal closes free album farming but still permits searching for a favourable start before playing it.
- <b>Q14 — How do long careers compete with repeated short starts?</b> Compare all rewards: newly banked founding cards, early event packs and automatic milestones that starting cards may already satisfy.
- <b>Q15 — How frequently should packs appear?</b> Which sources are dependable, which are performance-based, and how many interruptions feel satisfying?
- <b>Q16 — How do themed pools and direct rewards interact?</b> Which chains promise a specific card, and how much information should a pack show beforehand?
- <b>Q17 — What happens to duplicates?</b> Distinguish album duplicates, current-career duplicates and unique named players.
- <b>Q18 — What happens after collection completion?</b> Are combinations, personal records and club ambitions enough, or is another finite form of progress useful?
- <b>Q19 — What must survive export, import or deletion?</b> How should the permanent album coexist with multiple club saves and device changes?

### Branches and gameplay

- <b>Q20 — How many unlocks should depend on rare circumstances?</b> What portion of the collection is regularly earnable versus tied to exceptional chains? ([Discussion 35](#discussion-35))
- <b>Q21 — Which absences last for a season and which for a career?</b> How does the game explain known availability without spoiling every discovery?
- <b>Q22 — How much uncertainty can remain after a chain begins?</b> Where is the enjoyable boundary between FTL-style opportunity and a frustrating dead end?
- <b>Q23 — How do perks combine?</b> Which effects actually change recruitment, selection, tactics or scheduling; how many can be active and for how long?
- <b>Q24 — What is the first useful gear or sponsor design?</b> Are these needed for the initial prototype, or can existing player/staff/event foundations demonstrate the idea first?
- <b>Q25 — How does an ordinary opening stay enjoyable?</b> What are its compelling goals without guaranteeing it the same strength as a lucky opening?

### Scoring and delivery

- <b>Q26 — What should the score reward?</b> Which few categories express successful club management without making every optional activity mandatory? ([Discussion 36](#discussion-36))
- <b>Q27 — How are difficulty, league choice and starting luck presented?</b> Are personal records sufficient initially; what would an equal-start challenge require later?
- <b>Q28 — How are repeated easy rewards treated?</b> Consider weak-league farming, repeated event wins, reversible investments and end-window manipulation.
- <b>Q29 — What is the smallest convincing prototype?</b> It must demonstrate actual lucky power, meaningful adaptation, collection and a reason to replay—not just a pack animation.
- <b>Q30 — What evidence would change the design?</b> Identify observations that would favour one season over two, one carried card over two, or a different banking rule.

## 19. Proposed prototype and evaluation approach

This is a candidate investigation sequence for review. It is not an implementation order, a delivery commitment or approval to change the game.

### 19.1 A coherent first experience

Use a deliberately small authored card pool containing ordinary useful options, at least one already outstanding player, and a few complementary staff or perk options. ([Discussion 37](#discussion-37)) Combine it with the normal club baseline, a random founding pack and selected collection cards after the reveal.

Include one earned pack source during ordinary play, one themed opportunity with a meaningful branch, a persistent album and the proposed founding-bank checkpoint. Test a defined scored endpoint and continued play with the same club. The prototype does not need a full gear inventory, many sponsor types, a large rarity ladder or dozens of bespoke events to answer the central questions.

Compare one versus two selected starters and one versus two scored seasons. Do not treat a polished reveal animation as proof that the underlying replay loop works.

### 19.2 Questions for playtesting

- Did the player recognise the value of a superstar immediately, and could they use him?
- Did the opening change recruitment, tactics, event choices or ambition?
- Could the player explain why they selected their carried card after the reveal?
- Was an ordinary opening worth continuing without artificially equalising its strength?
- Did a new reward create a meaningful choice rather than another administrative task?
- Was the boundary between album ownership and current-club availability clear?
- Did the banking rule feel fair, and did ordinary play beat repeated short starts as a collection strategy?
- Did an event branch make the player curious about an alternative route?
- Could the player understand a known unmet requirement or missed opportunity?
- Did the campaign result arrive at a satisfying point in real time?
- Was the player interested in another combination, continuing this club, or both?
- Did the score encourage enjoyable football decisions rather than reward manipulation?

### 19.3 Useful comparison cases

Compare ordinary, strong and highly complementary openings; first-time and established collections; one and two selected cards; unsuccessful and successful seasons; watched and simulated play; and a fresh campaign versus a continuing club of equal additional playing time.

Use common starting circumstances when comparing a rule change so differences can be understood. Also sample different openings to check that a conclusion is not based on one lucky draw. Save/reload, interrupted rewards and duplicate cases require meaningful checks when implementation begins.

No playtests, simulations, implementation estimates or numerical balance results have been produced for this new concept yet.

## 20. Instructions for Claude’s review and later reconciliation

### 20.1 Requested review

Read the whole proposal and the relevant linked project context. Treat section 2 as the authority on what the conversation confirmed versus what remains a working idea. If a source document or current code conflicts with this proposal, identify the conflict and cite it; do not silently choose a winner.

Leave inline former workspace comments at the relevant section or question ID. A useful comment contains:

1. The issue or opportunity and its section, D/R/Q/E reference where useful.
2. Why it matters to the player, with a concrete scenario or exploit.
3. A recommended change or a small number of alternatives with their trade-offs.
4. Whether it requires an owner decision, a prototype observation or technical verification.
5. Supporting evidence when claiming an existing feature or an external game's behaviour.

Please challenge the design rather than simply endorsing it. In particular, examine the strongest-card selection problem, founding reward economics, actual campaign length, optional-event pressure and the difference between rare opportunity and hidden impossibility.

Preserve the desired immediate superstar reward when proposing balance measures. A recommendation that removes that payoff should be identified as a change to owner intent, not a routine balancing detail.

The requested deliverable is comments and recommendations. Do not rewrite the page into a final approved specification, change its status to Approved, implement features or treat illustrative numbers as requirements. A short page-level closing comment should identify the highest-priority decisions, the recommended core model, what to simplify and the smallest prototype that could disprove the recommendation.

### 20.2 Reconciliation after comments

ChatGPT can read the page’s inline and page-level discussions once the review exists, including the full relevant threads. The next pass should distinguish agreement, justified changes, unresolved disagreements and questions requiring the owner’s decision. Preserve this design history and explain material changes.

Comments should remain available during reconciliation. Resolving a discussion is a separate explicit action; recording a response or changing the page does not itself require marking a thread resolved.

### 20.3 Review log

| Date | Entry | State |
| --- | --- | --- |
| 2026-11-22 | Conversation consolidated into this project-linked design review | Ready for Claude comments |
| 2026-11-22 | Claude independent review: 38 inline comments and one summary; corrected chat summary also supplied | Received and read; superseded file excluded |
| 2026-11-22 | Comment reconciliation and source verification recorded in section 22 | Review complete; owner choices open; empirical measurements outstanding |

## 21. Source notes and document boundaries

The primary source for the new direction is the conversation captured above. Direct owner statements establish intent; assistant recommendations supply proposals to review. Broad agreement with an idea does not turn every illustrative count, effect or example into a final parameter.

Existing project sources are linked in section 3. Their dated implementation claims are attributed to those documents, not newly certified here. The Game Design Bible and older finance/progression summaries can contain historical status; current code and dated release evidence should be checked before using them to plan implementation.

External sources in section 4 establish the particular reference mechanics described there. The NRL Sim applications are design inferences. This document does not claim that a reference game proves these mechanics will improve retention or that the combined design has already been tested.

This page supplements the current product, finance, progression and career documents. It does not automatically supersede them. Any accepted change to an existing rule should later be recorded explicitly and connected to its affected systems.

Initial capture: 2026-11-22. Version 0.1. Review status: In review.

## 22. Review reconciliation

> <b>Review completed on </b><b>2026-11-22</b><b>:</b> all 38 inline comments and Claude’s page-level summary were read, including the 12 discussions omitted from the first comments response. The corrected summary supplied in chat was also considered. The superseded file was not used. The findings below separate verified code behaviour, interpretation and recommendations. Owner choices remain open; this is not implementation approval.

### 22.1 Overall assessment

Claude’s strongest contribution is identifying reusable foundations and shrinking the first build. The existing starting star, attack coaches, set plays and event chains offer useful starting points. Printing understandable founding terms, protecting the collection and measuring campaign pacing are sensible priorities.

Several other recommendations change the product promise: replacing fresh random openings with earned founding packs, replacing keep-all rewards with choose-one rewards, limiting carried heroes, and removing a separate perk system. They should be assessed on their own trade-offs, not accepted as necessary consequences of the code.

The recommended working direction is:

- Preserve immediate superstar value and the ordinary recruit/train/play/build loop.
- Test a constrained <b>founding allocation</b>; do not limit how many excellent players a club may recruit or develop later.
- Retain fresh random openings with collection banking after meaningful play as the working model. Compare earned founding packs if the pending state proves confusing or the restart incentives fail in play.
- Retain keep-all ownership for ordinary packs. Offer occasional clearly labelled choices where choosing is itself the reward.
- Reuse existing staff, plays and event effects to express a few meaningful combinations. Defer separate gear, sponsor and elaborate scoring systems.
- Preserve an actual branch and a second-career collection choice in the first complete gameplay experiment.
- UPDATED 23 NOV: no-permadeath is not agreed. The owner reopened sacking as a possible source of meaningful FTL-style pressure; keep ending a career through board failure available for testing rather than committing to removing it.

### 22.2 Code findings and corrections

Source inspection used the repository head returned for main: <code>d70989bd377b9bead69a9728bc5ea23ca5468b7a</code>, dated 20 November. This is the same revision Claude cited. These are source and existing-test inspections; no new gameplay experiment or human timing measurement was performed.

| Topic | Finding | Design implication |
| --- | --- | --- |
| Existing starting hero | The AU League profile specifies 20 players, one star-generation slot, a first-grade target of 41 and depth 8 points lower. The hero’s four displayed position stats are generated within 68–92; about 80 is a centre, not a fixed rating. Age and initial term vary. [Profile](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/content/career/au.ts#L10-L34), [squad construction](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/divisions.ts#L148-L165), [player generation](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/player.ts#L118-L179). | A founding reveal can reuse a real existing player. This does not establish that guaranteed top-level traits, fixed young ages, selected positions or additional stars are already balanced. |
| Visibility | Stars, statistics, traits, age and contract information already appear in the player interface. The founding star is not specifically introduced or celebrated as such. [Player information](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/ui/screens/player.ts#L279-L329), [contract display](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/ui/screens/player.ts#L774-L778). | Test whether a reveal helps players notice and understand an existing advantage. Avoid claiming that the information is entirely absent today. |
| Cash and cap | Normal starts with \$60,000 cash and Local has a \$350,000 annual salary cap. The generated squad containing its hero is admitted against that cap. An age-24, 80-rated player with modest potential headroom has a \$51,000 annual quote before any founding discount; this is an example, not every hero’s salary. [Finance rules](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/financeRules.ts#L8-L75), [active cash initialization](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/core/state.ts#L475-L492), [wage curve](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/player.ts#L65-L94). | A superstar can fit Local. A second star needs an actual roster/cap calculation; it is not categorically unaffordable. |
| League sacking | <b>The review’s assertion that League cannot sack the manager is incorrect.</b> League entry generates its own objectives; League season close calls <code>reviewObjectives</code> and can record <code>sacked</code>. The guard in legacy <code>applyBoardReview</code> prevents duplicate processing; it does not disable League’s separate lifecycle. An existing test explicitly covers League sacking and stopped progression. [Objective generation](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/systems/leagueEntry.ts#L107-L120), [season close](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/systems/leagueCareer.ts#L40-L47), [test](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/tests/systems/leagueCareer.test.ts#L192-L197). | D02 is a real behaviour change to deliver. Board pressure can remain meaningful, but failure must not make the promised continuing club unplayable. |
| Premier timing | Winning Local unlocks Championship at season-one close. Winning Championship unlocks Premier at season-two close. The first Premier season is season three. Access is awarded before the next season begins. [Access rule](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/systems/leagueSelection.ts#L7-L21), [close timing](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/systems/leagueCareer.ts#L12-L48). | “Qualify for Premier” is a possible two-season goal. “Play in or win Premier” needs at least three seasons from Local. Neither fact alone chooses the campaign length. |
| Historical star benefit | The recorded 53.5% versus 42.9% result is an October Classic experiment. The old comparison used different starting targets and an older engine. The harness also re-levels the opponent to each tested side’s best-nine rating; it does not hold the same Local opponents fixed. [Historical report](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/docs/status/2026-10-season.md#L574-L581), [squad construction](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/match/balance/measure.ts#L194-L218), [opponent construction](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/match/balance/measure.ts#L239-L257). | Do not describe a current League star as worth ten percentage points or 1.5 wins per season. The historical result motivates a new measurement; it does not supply that measurement. |
| Collection storage | There are three save slots and no shared card-collection model in the audited state/storage schema. Device-wide keys already exist for identity, Labs and commercial data, so “nothing exists outside a slot” is too broad. Career export does not automatically include a future album. [Storage registry](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/core/storageKeys.ts), [slots](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/core/save.ts#L49-L52), [export](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/core/save.ts#L854-L875). | Design album recovery and export explicitly. Adding a local record alone cannot guarantee recovery after all local data is erased. |
| Demo checkpoint | The current rule checks <code>state.week</code> against 3. League’s first regular round is calendar week 5. If enabled unchanged, this gate stops before that first regular round, not after three League rounds. Commercial behaviour is flag-controlled; this review did not verify live deployment flags. [Demo condition](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/commercial/demo.ts#L19-L50), [calendar](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/content/career/calendar.ts), [flags](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/commercial/flags.ts). | Do not use the existing “Round 3” wording to select a banking milestone or judge demo pacing. Specify the actual League activity a player should complete. |

### 22.3 The six decisions in Claude’s summary

#### Carry rule — constrain the opening, preserve the career

Testing one founding hero plus a support selection is reasonable. An optional swap to an album favourite offers reliability without adding a second starting superstar. This is a candidate alternative to D08’s additive selection, not a confirmed interpretation of it.

The trade-off is real: with a swap, the player cannot start with both the lucky new hero and the favourite. The pulled card should still follow the discovery/collection rule if the player swaps it out; choosing the favourite should not secretly forfeit the discovery.

“One hero per club, always” is too restrictive if applied beyond the founding allocation. Normal recruitment, development and future player rewards must remain capable of producing a strong squad with several stars. No automatic rule requiring last career’s hero to sit out is recommended before actual evidence of repetition. Reusing a favourite can be a legitimate pleasure while the rest of the career varies.

<b>Recommendation:</b> compare the swap-plus-support opening against the original keep-the-pull-plus-one-selection opening. Treat the predicted convergence “by the fifth career” as a hypothesis. Do not quietly replace D08 or impose a lifelong hero cap.

#### Founding-pack economy — effort before the reveal or after it

| Model | What the player experiences | Main trade-off |
| --- | --- | --- |
| Fresh opening, bank after progress | Every new club gets a fresh reveal and can use its cards immediately; the original discoveries enter the album at a clear milestone | Preserves the new-game excitement, but needs an understandable banking rule and an enjoyable checkpoint |
| Earned founding packs, bank on reveal | First pack is free; completing seasons earns future packs; opening one consumes it and collects its contents immediately | Removes pending ownership, but adds pack inventory, packless starts and a decision about when/where earned packs can be opened |

Claude’s model is coherent, but it moves the effort requirement before the next special opening. It does not eliminate all fishing: a player can spend several saved packs hunting for a preferred start. It prevents <b>costless</b> repeated founding reveals from granting collection progress.

It also does not automatically settle long-career incentives. If the reward can only be revealed by starting another club, a player may create disposable clubs just to open it. The proposed three-pack cap and overflow conversion add rules that the pending model does not need.

<b>Recommendation:</b> retain fresh openings as the working direction because they match the stated excitement. Test a meaningful banking milestone after measuring the early game. Bank the <b>original discovery</b>, even if the player is sold or the support choice changes. Do not select a milestone merely because it happens to match a demo boundary. Earned in-season rewards can remain permanent when earned. Automatic simulation is a legitimate way to play; tune incentives across all reward sources rather than outlawing it.

#### Routine packs — keep-all and choice are separate design levers

The owner’s stated preference is to keep found cards. The default should remain a small keep-all pack unless the owner chooses to change that experience. Choice already exists in the selected starting cards, recruitment, construction, contracts and event commitments.

Choose-one-of-three is a good candidate for an explicitly labelled recruitment offer, event prize or occasional reward. Showing three alternatives is different from promising that all three were acquired. Slowing collection completion is not, by itself, enough reason to withhold cards the reveal implied the player received.

If keeping a pack’s entire contents makes the album fill too quickly, test fewer cards per pack or different reward spacing first. Collection completion can also coexist with meaningful career-specific access; a completed album need not end the game’s replay value.

<b>Recommendation:</b> keep all ordinary pack contents; use choice rewards intentionally. A separate “collect everything, activate one here” design could be compared later, but it would need clear promises about which assets the current club actually receives.

#### Campaign length — choose the promise before the number

Three seasons is a useful test for “win your way through Local, Championship and Premier.” Two seasons can support “qualify for Premier,” a fixed-period achievement attempt, or a specific club ambition. A single season can support a shorter challenge. These are different campaign promises.

The existing authored League calendar has 25 slots and 14 regular rounds, with finals and optional competitions. This defines game structure, not real play time. A two-hour season remains an estimate; simulation half length cannot be substituted for measured player time.

<b>Recommendation:</b> record understandable season results, test the candidate one/two/three-season windows against actual play, and keep the result checkpoint separate from the continuing club. A “highest league played” result must distinguish Premier access from Premier participation. A simple result card is a useful first presentation; numeric scoring can wait until the desired comparison is clear.

#### Heroes and printed terms — useful direction, limited claims

Authored fictional characters with a consistent starting identity are a strong candidate for the collection fantasy. They can support recognition, attachment and clear comparison. That does not mean a generated character cannot become memorable.

Print current ability, position, age, signature effect, salary and contract duration before commitment. A fresh career should receive the advertised starting character, rather than importing all development from the previous club. Maintain one identity per world.

Matching every founding contract to the campaign length is a separate policy choice. It improves predictability but also removes renewal decisions from that period. Printing terms should not depend on first settling that policy.

“Star” and “Legend,” with rarity primarily defined by a signature trait, is one possible prototype taxonomy. It should not become a prohibition on the owner’s desired stronger rare pulls. The current five-star display begins at 60 overall, so rarity and displayed ability need to be legible as different information. [Star thresholds](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/config.ts#L317-L327).

<b>Recommendation:</b> favour a small authored hero set and clear terms for the prototype. Keep exact ages, contracts, counts, rarity tiers and top-level traits open for testing.

#### Commercial and demo rules — keep the design promise clear

The present proposal already assumes gameplay-earned packs. Making “packs are never sold, directly or through purchased currency” an explicit product policy is a sensible recommendation for owner confirmation. It has not been approved merely by being recommended here.

Demo-to-full-game continuity should preserve what the player was explicitly told they earned. The exact demo length and collection allowance require deliberate design against the League calendar. The placeholder gate is not a ready-made collection rule.

Claude’s external legal/classification remarks are research pointers, not independently verified legal conclusions in this review. No store classification or commercial implementation is being certified here.

### 22.4 Scope reductions that preserve the intended experience

<b>Perks:</b> defer a separate perk menu and generic modifier framework if existing coach specialities, plays, traits and event effects can express the intended choices. Preserve the functional idea the owner endorsed: a few opportunities can combine to make this club worth building differently. Removing the combinations would remove part of the intended product, even if the remaining screens still show cards.

<b>Gear and sponsors:</b> reasonable to defer their separate systems from the first build. That is sequencing, not rejection of them as future card categories.

<b>Direct rewards and themed pools:</b> a known event awarding a specific card is a sensible first implementation. A small themed pool can still be useful; “about fifty cards before themes are worthwhile” is not an established threshold. Three pack moments, twenty-to-thirty cards, nine heroes and a one-in-five rare-chain share are likewise candidate values, not evidence-backed requirements.

<b>Availability:</b> keep ordinary club essentials dependable. Existing facilities/staff can supply early or cheaper access, while specialist discoveries can create genuinely new opportunities. “Nothing currently shipped may ever be card-gated” is a proposed boundary; it should not silently settle every later design decision.

<b>Duplicates:</b> replace “never show a card this club cannot use right now” with “every reward grants a valid, meaningful entitlement with clear conditions.” A blueprint needing investment or a future invitation can be valuable without immediate activation. Album ownership and current-club ownership must remain separate. Prevent truly unusable duplicate rewards, but avoid making cash or filled slots an easy way to manipulate the remaining draw pool.

<b>Chains:</b> recurring major competitions and exceptional career-specific discoveries can coexist. The existing career specification says missing an annual major event should create a plan for next year; the owner’s newer idea allows some rare unlock routes to be absent from a career. Preserve recurring core opportunities while making rare exceptions explicit. Once known, a route should communicate missed windows and decisive eligibility conditions without necessarily revealing its final prize. No exact 80/20 content split is established. See [Career progression, competitions and rewards](career-progression-competitions-and-rewards.md), section 4.

<b>Big Mick:</b> an existing two-step chain is a practical place to test a permanent card reward. It tests earning through a chain; a deterministic annual chain alone does not prove mutually exclusive branches or FTL-style rare availability. Include at least one consequential opportunity choice before judging that part of the design.

<b>Save slots:</b> a Hall of Fame can be a useful voluntary record, but a read-only retirement archive cannot fulfil “I can return to this club and continue.” Consider additional slots or restorable archives before requiring irreversible retirement to make space.

<b>Persistence:</b> merge collected-card ownership without losing legitimately earned cards, use stable award identities and keep pack randomness independent of match randomness. If earned unopened packs become consumable inventory, card ownership alone is insufficient: acquisition, opening and spending receipts need coherent restore rules. Backup and recovery must state their actual limits. Existing local exports do not create automatic cross-device or post-deletion recovery.

<b>First-hour clarity:</b> keep the first reveal and any choice brief. A first-time player has no existing album selection. Choosing one of three starter heroes is worth testing as an onboarding variant, but it changes the first lucky random reveal the owner described; it is not an automatic improvement.

### 22.5 Clarification to E1 and its economy

Claude is right that the example should state what is acquired immediately and what is built over the season. The original E1 did not specify that the coach, supporting signings and facility were all bought in Week 1, and a card’s entitlement might itself cover an appointment. The story should not be rejected solely by assuming every item is a simultaneous ordinary purchase.

Using ordinary current prices, the width attack coach costs \$19,000 and <i>Cut-out to the winger</i> costs a further \$10,000. A suitable half’s price depends on the actual player. With an illustrative \$17,000 half and an \$8,000 Training Paddock, those four purchases total \$54,000. Adding another \$17,000 signing would raise that to \$71,000, above the \$60,000 Normal opening cash. Facility and screen unlocks also affect when these purchases are available. [Coach prices](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/financeRules.ts#L134-L140), [separate play price](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/plays.ts#L130-L140), [facilities](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/data/facility.ts#L29-L130).

The useful revision is: the star creates an immediate opportunity; the player makes an affordable first investment and stages the rest as income, unlocks and results allow. Once founding terms are chosen, rewrite E1–E3 with exact entitlements and realistic timing. These example calculations are not a new price or balance commitment.

Selling a star also needs precise wording. The sale quote is 60% of current market demand, not necessarily 60% of the signed salary, and a real funded eligible buyer must exist. An example \$51,000 demand gives a \$30,600 offer. Whether selling a founding hero during the initial deal should be allowed remains a product choice; it is not an unlimited cross-career cash exploit by itself. [Funded sale checks](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/systems/playerTransfers.ts#L66-L96).

### 22.6 A better first experiment

Claude’s “Meet your star” slice is useful as a <b>presentation and recognition test</b>. Compare a few fresh League starts and ask whether players understand the standout player, his terms and what they could do with him.

It cannot, on its own, disprove the larger proposal. It does not contain collection, selecting a remembered card, a new combination, an opportunity branch or a reason to start another career. Identical behaviour after a reveal could mean the choices are unavailable, poorly explained or irrelevant to that particular star. A strong pull can also succeed as an exciting advantage without every card producing a new tactical style.

The first complete gameplay experiment should be small but contain the actual loop:

1. Reveal a real founding star with clear terms.
2. Offer one understandable support decision using existing staff or play systems.
3. Let that choice influence an affordable recruitment, tactical or event decision.
4. Award one specific collectible through an existing event route, with one meaningful choice in the route or commitment.
5. Bank founding discoveries at the tested milestone and present a simple season result.
6. Allow both continued play and a second career that uses something genuinely collected in the first.

Observe surprise, understanding, meaningful decisions, satisfaction with rewards and the desire to continue or restart. A reveal-only test answers a narrower question. A deterministic chain reward answers a narrower question. Use each result for the claim it actually tests.

### 22.7 Evidence still required

<b>Human season duration:</b> measure actual play, recording watched/simulated match mix and management time. Keep pauses and idle time separate. The 25-slot calendar, optional cup and simulation clock cannot establish a two-hour human experience. No measured completion time is being supplied by this reconciliation.

<b>Current League hero effect:</b> construct actual Local careers with the production League setup and compare hero/no-hero variants while holding opponents and match seeds fixed. Account for position/lineup changes and use several starting worlds. The existing Classic <code>level-rating.json</code> runner needs a League-specific construction path; rerunning it unchanged would answer a different question. The production League QA runner is useful infrastructure, but its controlled-result mode is not balance evidence. [Existing balance construction](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/src/match/balance/measure.ts#L194-L257), [League QA runner](https://github.com/ch-leon/nrl-sim/blob/d70989bd377b9bead69a9728bc5ea23ca5468b7a/scripts/qa-league-career.ts).

Other empirical claims remain hypotheses: whether additive carries converge, whether a pending milestone feels like withholding, whether ordinary packs finish the album too quickly, and how many support choices a new player can comfortably understand. No new numbers or stopping thresholds are approved here.

### 22.8 Decision order and review status

The 23 Nov discussion supersedes this fork: retain the random opening cards, then add multiple selected collection cards, potentially including a favourite star and a salary-cap booster. The number of selectable cards remains open, with eight random plus three selected as an initial assistant test proposal. The next is <b>when new founding packs are available</b>: freely at every new club with later banking, or earned through previous play with immediate collection.

After those, settle the initial campaign promise and fictional hero identity. Keep ordinary pack ownership and a playable basic squad; sacking/permadeath is now an open playtest option following the owner's 23 Nov clarification, and continued-club play needs to be reconciled with that outcome. Treat commercial/demo policy as a distinct decision, not a hidden implication of pack presentation.

The 39 comments remain available and unresolved. This section records recommendations and verified corrections; it does not approve the six proposed policies, rewrite all examples around them, schedule implementation or claim that the empirical checks have run.

## 23. Owner discussion reconciliation and proposed unlock catalogue — 2026-11-23

> <b>Status: design exploration, not implementation approval.</b> This section records the 23 November voice discussion after Claude's review. It overrides contradictory <i>current recommendations</i> in sections 2, 6 and 22 but keeps the older proposals and Claude's comments as review history. Names, card counts, rarity colours, percentages, effects and unlock routes below are examples for testing unless expressly identified as owner-confirmed.

### 23.1 Current decision ledger — what actually changed

| Topic | 23 Nov position | Status |
| --- | --- | --- |
| Underlying club | Every new career has a complete, playable ordinary squad and basic management functions even if no useful cards are drawn | <b>Owner-confirmed</b> |
| Player card floor | Every player obtained from a card, including grey/common, must be a meaningful current upgrade over the equivalent basic starter at that position; a grey halfback beats the ordinary starting halfback | <b>Owner-confirmed</b> |
| Opening | New career reveals a <i>mixed random pack</i> of player, staff, facility, perk or trait cards; player suggested approximately 5–10 cards | <b>Owner-confirmed structure; count provisional</b> |
| Collection additions | After seeing the pack, the player brings in extra cards from a permanent album. This is additive: they can keep the newly pulled star <i>and</i> bring several favourites, including multiple players | <b>Owner-confirmed structure; roughly 3–4 selections proposed</b> |
| Sample setup | Eight random pack cards plus three chosen album cards | <b>Assistant's first prototype hypothesis, not final balance</b> |
| Salary-cap booster | A previously unlocked booster can use one album-selection slot to increase cap headroom so a drawn superstar and a second chosen superstar can fit together | <b>Owner-confirmed example; amount/term/stacking unapproved</b> |
| Duplicates | Pulling an already collected card is useful because it becomes available in this career without using an album-selection slot | <b>Owner-confirmed rationale; within-career duplicates unresolved</b> |
| Collection ownership | Unlocks form a permanent library used across future new games; playing and discovering more provides continuing progression | <b>Owner-confirmed; exact banking milestone open</b> |
| Sacking / permadeath | Do <b>not</b> mandate removal of career-ending sacking. Test whether board pressure creates worthwhile FTL-like urgency and fair consequences | <b>Owner explicitly reopened; retain as playtest option</b> |
| Core game | Cards augment recruit, train, play and build; salary commitments affect the cap, while cash funds one-off costs | <b>Preserve existing product direction</b> |
| Campaign end | One, two or three seasons / goal-based results, later club continuation, and interaction with sacking remain open | <b>Not approved</b> |

<b>Superseded recommendation:</b> the former one-hero-swap-plus-one-support allocation is not the current model to design around. A separate starting-points currency is not needed: use the existing salary cap, cash budget, limited album selections and actual football trade-offs first.

<b>What “card” means:</b> a collectible definition stays in the profile album. It grants <i>career access</i> only when newly drawn, deliberately selected or earned in that specific career. Its promise is then fulfilled as an actual player, a hired staff member, an active facility, an effect or a conditional opportunity. A collected card is not automatically active in every existing club. The named person, facility or effect remains subject to ordinary within-career continuity.

### 23.2 Taxonomy and default entitlement proposal

| Family | What the card should say / grant when used at a new start | Cost and operational boundary |
| --- | --- | --- |
| <b>Player</b> | "Player joins now": a real usable squad member who replaces or supplements the corresponding starter; position, role fit, ability, age, salary and contract term printed | Annual salary counts toward the real cap; existing player identity, transfers, training and renewals apply. No hidden "just a right to negotiate" for a founding player |
| <b>Staff</b> | "Coach joins now": named coach or specialist occupies a supported staff appointment, with one visible contribution; a <i>recruitment offer</i> must instead say "offer" clearly | Any employment cost and term printed; avoid secretly requiring a second purchase for the benefit the card advertises |
| <b>Facility</b> | Prefer "facility available now" for a founding facility card: the depicted starter-tier facility is installed and has a visible benefit from the opening rounds | Future upgrades/maintenance, where supported, follow cash rules. A different <i>blueprint card</i> may require construction, but it must be labelled "blueprint" rather than "facility installed" |
| <b>Club perk</b> | A clear club-wide rule active in this career, such as salary-cap headroom or a distinctive tactical/training option | Must say duration, cap, mutually exclusive effects and whether it can be replaced; first pass: no identical perk stacking |
| <b>Player trait</b> | A specific ability applied to one eligible player when the card is used, or a trait permanently attached to an authored player card | First pass: one trait of a given type per player; the assigned trait belongs to the player in <i>this career</i>, not a permanent change to the collectible definition |
| <b>Conditional contact / event card</b> | A named invitation or route clue that unlocks an opportunity <i>when its conditions are met</i>, not an automatic trophy or free legendary player | Explain calendar window, requirements and whether the route is absent, missed or still available; not necessary in every opening pack |

<b>Recommendation:</b> include players, staff, facilities, club perks and traits in the designed collection, but keep the first <i>implementation</i> narrow. Defer gear inventory, a separate sponsor economy, a general-purpose modifier engine, large themed pools and numeric scoring. Existing coach specialities, set plays, facilities and event chains can deliver early combinations.

<b>Entitlement honesty:</b> the three phrases <b>"joins now," "installed now," and "unlocks the option to buy"</b> are materially different. A shiny player shown as owned and usable must not become only an unaffordable future offer. Likewise, installing a facility is not equivalent to revealing a blueprint. Every card face should identify which promise it makes.

### 23.3 How a grey player stays rewarding without flattening rarity

<b>Confirmed player-facing guarantee:</b> a grey halfback is better at halfback than the ordinary non-card halfback supplied by the starting squad. The same principle holds for every playable position, including props, outside backs and interchange roles. This is a <i>current-ability</i> guarantee, not merely growth potential or a cosmetic rarity.

<b>Proposed implementation rule:</b> establish a position-weighted role-value floor for each normal starter and a higher minimum for each card rarity, with enough separation to register in ordinary match and selection decisions. Compare a card with the equivalent <i>basic</i> position baseline, not with an unrelated superstar or with every individual attribute. A grey organizing half can have worse tackling than a defensive specialist yet still be a demonstrably better halfback overall. Display the reason for the upgrade plainly rather than relying on colour alone.

<b>Important existing-game integration:</b> the prior source review found an existing generated starting star. Do not silently erase or weaken it. Decide whether that special starting slot is replaced by, translated into, or otherwise kept distinct from the new <i>card</i> experience. The baseline guarantee applies to the basic non-card role player; an already-exceptional starting star needs explicit treatment so the user is not falsely promised every grey pull beats that exceptional person.

<b>Illustrative quality ladder, not approved:</b> grey = useful upgrade over basic; mid-tier = strong role contributor; rare = excellent starting player and/or clear speciality; exceptional = immediately outstanding and potentially club-defining. Higher tiers need not be equalised by weakening other players or strengthening opponents to cancel the luck. Every player card carries real salary/contract implications; role upgrade and value for money are different considerations.

<b>Quality test:</b> in repeated generated starts, verify the grey card's position-weighted contribution beats the unmodified same-role basic starter, and inspect cap affordability. A card that technically beats the baseline by an invisible fraction but offers no meaningful choice is not successful.

### 23.4 Focused proposed card catalogue

All names, effects and tiers here are <b>illustrations, not shipped content</b>. Unless marked otherwise, a founding drawn/selected card is usable immediately, and a card <i>earned later</i> activates when its stated reward is claimed and its eligibility conditions are satisfied. "Album" refers to cross-career ownership; the career player, staff/facility instance and extra development are never automatically copied into unrelated saves. Exact numerical effects need engine and balance verification.

#### A. Player cards — six examples

<b>P01 — Reliable Organizer (grey halfback).</b> <i>Promise:</i> a starting halfback with visibly better current game-management contribution than the normal halfback; no exceptional trait required. <i>Use/terms:</i> joins now, replacing a basic half, on clearly printed annual salary and contract term; follows normal renewal and sale rules. <i>Illustrative route:</i> ordinary mixed pack or season reward. <i>Combination:</i> Width Coach gives his improved service a dangerous winger to exploit. <i>Balance concern:</i> must genuinely outperform a baseline halfback while remaining less attractive than a premium halfback; rarity cannot simply mean growth potential.

<b>P02 — Hard-Working Prop (grey prop).</b> <i>Promise:</i> immediately better role-weighted contact and work rate than a basic prop, even without a glamour ability. <i>Use/terms:</i> joins the current squad on printed cap commitment; no second paid hiring step. <i>Route:</i> general pack or achievement reward. <i>Combination:</i> Second-Phase Club Style increases value of a durable forward group. <i>Concern:</i> easy-to-find props must not become automatic upgrades that trivialise depth and recruitment; test trade-off against salary and positions.

<b>P03 — Line-Break Centre (mid-tier centre).</b> <i>Promise:</i> superior outside-back attacking contribution from day one, not merely a higher future ceiling. <i>Use/terms:</i> joins now, visible term and annual cost. <i>Route:</i> mixed pack or performance milestone. <i>Combination:</i> Width Coach and a good halfback enable a right-side attack. <i>Concern:</i> avoid a hidden global win-rate bonus; connect the advantage to understandable player and play interactions.

<b>P04 — Offload Specialist (higher-tier prop).</b> <i>Promise:</i> excellent current prop with a signature second-phase contribution. <i>Use/terms:</i> real squad member; no double-spawn in the same career; trait and salary printed. <i>Route:</i> direct reward from a forwards challenge or an uncommon pack discovery. <i>Combination:</i> Second-Phase Club Style plus a fast support runner. <i>Concern:</i> stacking offload effects may be excessive, so cap the effect at the system level and measure it in match outcomes.

<b>P05 — The Comet (exceptional winger; working name).</b> <i>Promise:</i> already outstanding from the opening reveal; no forced nerf to average out the luck. <i>Use/terms:</i> joins immediately on a disclosed salary and term; counts against the actual cap. <i>Route:</i> rare mixed pack or an exceptional multi-stage opportunity. <i>Combination:</i> Width Coach, organizer halfback and a cap booster supporting a second star. <i>Concern:</i> cannot be a merely cosmetic rarity or unaffordable negotiation token; verify both true role strength and squad affordability.

<b>P06 — Emerging Fullback (mid-tier, high potential).</b> <i>Promise:</i> better fullback <i>today</i> than the ordinary starter, with additional development upside. <i>Use/terms:</i> joins on shown contract; XP gains from this career do not rewrite the album's starting card. <i>Route:</i> youth milestone or mixed pack. <i>Combination:</i> Youth Mentor and Training Paddock. <i>Concern:</i> a development card whose benefit arrives only after the scored period would not satisfy the immediate-upgrade guarantee.

#### B. Staff cards — three examples

<b>S01 — Width Coach.</b> <i>Promise:</i> named coach immediately installed in an eligible slot; reveals a clear winger-oriented coaching benefit and available play route. <i>Use/terms:</i> print hire cost/term and whether the associated play must still be purchased with club cash; don't imply the play is free unless it is. <i>Route:</i> mixed pack or coaching challenge. <i>Combination:</i> Comet winger plus Reliable Organizer. <i>Concern:</i> avoid the same width package becoming the one optimal selection for every star; cap supported staff slots.

<b>S02 — Youth Mentor.</b> <i>Promise:</i> bounded increase in development from actual appearances for one eligible prospect. <i>Use/terms:</i> staff appointment with visible term, cap/cash treatment according to staff rules; no retroactive XP. <i>Route:</i> season achievement or youth-event reward. <i>Combination:</i> Emerging Fullback plus Training Paddock. <i>Concern:</i> effect must matter within measured career pacing, without creating a runaway permanent XP loop.

<b>S03 — Defensive Organizer.</b> <i>Promise:</i> improves a recognisable defensive tactic or supported team behaviour when properly appointed. <i>Use/terms:</i> enters an existing staff slot with printed employment cost and duration. <i>Route:</i> general pack or defensive achievement. <i>Combination:</i> Hard-Working Prop and a defensive club perk or tactic. <i>Concern:</i> cannot be a pure opaque number on a crowded stats page; player should see what changed.

#### C. Facilities — three examples

<b>F01 — Training Paddock (installed facility).</b> <i>Promise:</i> a starter-tier training location is available from opening week and improves a specific training choice. <i>Use/terms:</i> installed at no second construction purchase if the card says "installed"; upgrades still use club cash and ordinary unlock rules. <i>Route:</i> general pack or season completion. <i>Combination:</i> Emerging Fullback plus Youth Mentor. <i>Concern:</i> a drawn facility is disappointing if its effect is invisible or only becomes accessible after the campaign; distinguish this from a paid blueprint.

<b>F02 — Recovery Room (installed facility).</b> <i>Promise:</i> makes a concrete, readable reduction in an existing fatigue/recovery friction when matches accumulate. <i>Use/terms:</i> immediately present, capacity/eligibility printed; no duplicate identical facility stacking unless the game later supports facility levels. <i>Route:</i> pack or demanding event sequence. <i>Combination:</i> resilient forward-heavy squad playing league and cup matches. <i>Concern:</i> only implement if fatigue and recovery are actually supported in the current simulation; otherwise prototype with an existing meaningful facility effect rather than pretending a new system is shipped.

<b>F03 — Tactics Studio (specialist facility / optional blueprint).</b> <i>Promise:</i> grants one additional visibly different preparation or play-selection option. <i>Use/terms:</i> if starting active, label "installed"; if bought later, explicitly label "blueprint unlocked" and show its cash price and prerequisites. <i>Route:</i> tactical achievement or uncommon pack. <i>Combination:</i> Width Coach and Offload Specialist offer different plans. <i>Concern:</i> a hidden +1 slot without an accessible user decision is not interesting; do not overbuild a new tactics subsystem solely for this card.

#### D. Club perk cards — three examples

<b>K01 — Salary-Cap Booster (owner's combination example).</b> <i>Promise:</i> raises the current club's annual salary-cap ceiling by a published amount while active; it does <b>not</b> grant free cash, waive contracts or directly add players. <i>Use/terms:</i> counts as one selected album card or one randomly drawn perk, not a new currency; the new cap is shown before finalising the squad. <b>Initial recommendation:</b> one active booster maximum, non-stacking, valid for the current career (or another printed, clearly enforced duration). <i>Route:</i> earned league milestone or uncommon/rare pack. <i>Combination:</i> drawn superstar winger + collected superstar + booster. <i>Concern:</i> could become compulsory when the collection is large; compare what it displaces in the limited album picks and avoid expiry that creates a surprise salary-cap violation at rollover.

<b>K02 — Second-Phase Club Style.</b> <i>Promise:</i> enables or strengthens a clearly displayed offload-and-support option during this career. <i>Use/terms:</i> one active club-style effect of this type, activation visible in tactics, uses existing match behaviour where possible. <i>Route:</i> forwards achievement or regular perk discovery. <i>Combination:</i> Offload Specialist plus a support runner. <i>Concern:</i> avoid layering multiple invisible multipliers or requiring a new global perk screen before testing value.

<b>K03 — Back the Youngsters.</b> <i>Promise:</i> nominate an eligible youngster for a bounded, appearance-linked development advantage. <i>Use/terms:</i> a club programme active within this career, non-stacking with an identical programme; existing development limits still apply. <i>Route:</i> youth-event progression or pack. <i>Combination:</i> Youth Mentor and Training Paddock, trading early results for growth. <i>Concern:</i> should not be the obvious pick for every club or create unlimited long-career power.

#### E. Assignable trait cards — two examples

<b>T01 — Impact Runner.</b> <i>Promise:</i> attach a specific first-entry carrying speciality to one eligible forward or bench player for this career. <i>Use/terms:</i> assign before play or at a clearly defined later window; one copy of the same trait per player, with a visible badge and an explicit term. <i>Route:</i> forward challenge or mixed pack. <i>Combination:</i> Hard-Working Prop/Offload Specialist and a deliberate substitution plan. <i>Concern:</i> over-specialising the first version in hidden per-minute effects is hard to explain.

<b>T02 — Kicking General.</b> <i>Promise:</i> attach a readable tactical kicking speciality to an eligible halfback rather than giving the whole team a vague bonus. <i>Use/terms:</i> one assigned player, non-stacking with an identical attached trait; follow the player's within-career presence. <i>Route:</i> specialist contest or mixed pack. <i>Combination:</i> Reliable Organizer plus a field-position strategy. <i>Concern:</i> only if existing match/tactical data supports a meaningful kicking decision; otherwise defer activation and do not describe the imagined effect as shipped.

#### F. Conditional unlock / route example — one optional card

<b>O01 — Big Mick's Contact (opportunity card; proposed extension, not a claim about the current event).</b> <i>Promise:</i> unlocks a clearly signposted route or eligibility clue toward a specific event reward; completing the real event chain awards its named card directly. <i>Use/terms:</i> optional invitation/contact, with genuine calendar constraints and real sporting outcomes; does not confer automatic victory or bypass qualifying requirements. <i>Route:</i> achieved through the existing Big Mick-related progression or a later event branch. <i>Combination:</i> a powerful prop may make the challenge worth pursuing. <i>Concern:</i> keep occasional FTL-style paths unavailable in some runs, but distinguish absent routes from a route the player has started and can no longer complete.

<b>Minimum viable scope:</b> the catalogue is a review menu, not a request to build eighteen unique subsystems. Early implementation can test one grey player, one exceptional player, one coach, one facility, the cap booster, one distinct staff/perk or trait interaction, plus one earned event reward. Others can reuse existing assets and effects when they prove useful.

### 23.5 Four worked founding openings (all illustrative)

<b>E6 — Ordinary mixed draw, still worth playing.</b> The <i>random pack</i> contains a grey halfback, mid-tier prop, useful winger, Width Coach, Training Paddock, player trait, club-style perk and a redundant previously collected facility. Even the grey halfback improves on the basic starting half; the pack's owned facility can become available in this career without being selected from the album. The <i>album selection</i> then uses three tentative picks on an Emerging Fullback, Youth Mentor and a specialist trait. The player may pursue development rather than immediate superstar power. This run is useful without any legendary card. The basic squad is never missing.

<b>E7 — Two superstars, one cap booster.</b> The <i>random pack</i> gives an exceptional winger plus seven mixed lower-tier cards. The core starting squad, <b>including that winger</b>, has illustrative annual commitments of <b>\$330k against a \$350k cap</b>. The <i>album selection</i> uses: (1) a collected \$45k-per-year superstar, (2) a Salary-Cap Booster granting illustrative <b>\$30k</b> headroom, and (3) Width Coach. Without the booster the \$375k total exceeds the \$350k cap; with the booster the displayed cap is \$380k and the \$375k total fits. These are made-up demonstration figures, <b>not a verified balance outcome or final booster amount</b>. The coach may still have a distinct cash hiring cost depending on the printed entitlement. The opportunity cost is explicit: the booster consumed a pick that could otherwise have brought a facility, trait or player. Without it, the player could instead choose a cheaper favourite, replace another expensive squad member, or leave the second superstar out.

<b>E8 — Staff-and-facility-led start.</b> The <i>random pack</i> has mainly Width Coach, Training Paddock, a specialist facility blueprint, Youth Mentor, two club effects, one assigned trait and a single grey prop. The normal squad is already playable; the grey prop is still a real improvement. The <i>album selection</i> uses three cards on a better halfback, a promising fullback and a defensive specialist to exploit the staff/facility opening. The blueprint clearly says it needs club cash before use, unlike the installed Paddock. The run is interesting through development, tactics and recruitment rather than requiring an exceptional player to appear every time.

<b>E9 — A first-ever career with no album.</b> A new user draws eight random mixed cards and has the dependable starter squad. The three <b>potential</b> album slots are empty because nothing has been earned; the interface explains they unlock with collection progress rather than forcing meaningless choices. Drawn players join immediately and exceed their basic role counterparts. This career can earn cards through ordinary play, then later attempt a second career bringing three collected favourites. Avoid giving a first-timer fake collection picks or treating the empty album as a broken setup.

<b>Duplicate edge cases illustrated:</b> an owned card drawn again in a later career gives <i>career access</i> without costing an album slot. Two copies of a uniquely named player in the same founding pack must <b>not</b> create two instances of him; a proposed simple handling is redraw the extra unique duplicate from the eligible pool, preserving total pack size. The same applies to an already-active unique facility or non-stacking perk <i>within that career</i>. Distinct non-unique players or different useful cards may of course repeat across unrelated careers.

### 23.6 Starting procedure and rules to test

1. Generate the basic legal squad and normal club finances (the existing special starting-star slot needs explicit integration with this card model).
2. Determine one fresh, saved opening pack from the eligible mixed pool. The <b>eight-card</b> setup is a test hypothesis; the owner suggested around <b>five to ten</b>.
3. Reveal all pack contents clearly and mark their exact promise. Founding drawn players join and replace/extend the squad; usable staff/facilities/effects become available as stated. Every card player beats the matching basic non-card role player.
4. Let the player inspect the resulting squad, annual cap usage, starting cash and support effects.
5. Show the persistent album and allow additional <i>additive</i> selections after the reveal; test <b>three</b> first and compare <b>four</b>. Several may be player cards. A booster uses a real slot.
6. Recalculate the full squad and eligibility after each selection. Never silently ignore an over-cap imported player or auto-exempt his salary; communicate which choice or roster change is required.
7. Confirm the founding setup and enter ordinary recruit/train/play/build. Record the exact random offer once, so closing and reopening the same setup does not reroll it.
8. Earn further packs/cards during the career; collection banking and restart policy must be explicit to prevent free accumulation through abandoned openings.

<b>First-pass limits worth testing rather than approving:</b> no identical perk stacking; one booster active; no duplicates of the same authored named person within one world; one trait type per assigned player; staff/facility capacity from the supported game systems. Do not invent an extra card-point wallet or a lifetime limit on how many stars a club may recruit.

### 23.7 Collection timing and exploit alternatives — unresolved

The key distinction is <b>usable this career</b> versus <b>permanently banked for future careers</b>. Fresh pack opening is exciting precisely because the cards can shape the new club immediately. The album must not fill simply from repeatedly opening a new save and quitting.

<b>Working recommendation to prototype:</b> reveal a fresh pack for each real new career, save the offer and use its contents right away, and bank the original founding discoveries after a meaningful career-play checkpoint. Selling a drawn player or changing a starting perk should not erase the eventual right to collect the discovery. Candidate checkpoints include a meaningful early-season milestone or a completed first season. Failure/sacking needs an explicit rule for whether a legitimately played attempt qualifies, so the player is not encouraged to quit just before board review.

<b>Alternatives, not approved:</b> (a) keep the initial offer on an immediate restart until progress is made; or (b) earn future founding packs from completed play and bank on opening. The former changes how fresh restarts feel; the latter adds a stored-pack inventory and can make starting a new club without earned packs disappointing. Compare their actual incentives, not just their theoretical abuse resistance. In-season earned event packs can bank when the real achievement occurs, but fast repeatable early event rewards must also be checked for farming.

<b>Banking integrity:</b> permanently earned card IDs survive changing clubs, deleting a career or saving/reloading; a reward receipt should not be paid twice on reload/import. A previous career's extra XP, age progression and signed contract do not automatically transfer back into the master card. Continuing an established club must remain rewarding so repeatedly finishing one short early season is not the default fastest album strategy.

### 23.8 Interactions and balance risks that must be observed

- <b>Repeated optimal picks:</b> letting players reuse favourites is a benefit; it becomes a failure only if every opening demands the exact same three cards. Track diversity of album selections across strong, ordinary and staff-heavy random packs rather than imposing a hero ban on theory alone.
- <b>Booster dominance:</b> it should feel like one valuable build choice, not an automatic tax. The salary-cap benefit is worth a selection <i>because</i> it gives access to a second star. Compare it against the benefits of selecting a coach, a facility and a trait. Its term and cap recalculation must never quietly turn a legal roster illegal halfway through a career.
- <b>Every tier rewarding:</b> if a grey role player makes no visible difference, the guaranteed upgrade is too small, but if low-tier salary/performance always beats stars, rarity loses its appeal. Check per-position usefulness and printed contractual costs.
- <b>Duplicate clarity:</b> repeats across albums and careers are normal and useful; invalid within-career repeats should not generate duplicate named people, impossible facility stacks or two identical one-off perks. Redraw or give a clearly labelled useful alternative; do not create an unrequested duplicate-currency economy.
- <b>Meaningful effects:</b> test effects through choices a player can observe, such as signing the right half to feed the pulled winger, buying a play the coach unlocks, or choosing an event route. Avoid inventing invisible systems solely to justify dozens of cards.
- <b>Sacking pressure:</b> preserve a failure test. Does the chance of board dismissal cause meaningful short-term versus long-term trade-offs, with clear, fair warning? Whether continuing the same club remains possible after that failure is a separate design decision. The earlier no-permadeath commitment is not current approval.
- <b>Measured pacing:</b> the earlier code review concluded Premier can first be <i>unlocked</i> at the end of season two and first <i>played</i> in season three. It did not measure actual human season playtime; campaign length and meaningful collection milestones still require testing.

### 23.9 First playable slice and research questions

<b>Suggested thin vertical slice:</b> a complete legal basic squad, a saved eight-card mixed starting reveal, three additive album selections (using a test profile that owns suitable cards), a grey role upgrade, one immediately excellent winger, a supporter coach, one active or clearly labelled blueprint facility, a non-stacking cap booster and one earned mid-career card from an existing event. Persist the earned card, then start a second club where it can be selected. Preserve the possibility of existing League sacking in the test. This touches the real <b>draw → combine → manage → earn → collect → replay</b> loop without introducing gear, sponsors, new currencies, detailed scoring or a full perk engine.

<b>High-level player observations, not scripted test cases:</b>

- On a first start, can the player explain which characters/assets they received, and why a grey halfback is already better than their ordinary halfback?
- Does pulling a superstar feel genuinely advantageous? Does the displayed cap and contract make the choice understandable without eliminating the excitement?
- Across at least three varied sample packs, does the player pick different favourites to support what was drawn, or automatically use one identical three-card setup?
- Is the salary-cap booster worth sacrificing a third selected asset? Can players predict the final roster cost and understand when the boost expires or ceases?
- Do staff, facilities and traits change a visible recruitment, training, match or event decision rather than creating more menus and hidden statistics?
- Do permanent discoveries and current-career availability remain distinct to the player? Do repeated owned cards and within-career duplicates behave intuitively?
- Do the initial collection checkpoint and earned event rewards reward actual play without making disposable careers the dominant farming method?
- Does sacking risk create the desired FTL-like tension, or lead to opaque/unfair failure?
- What is the <i>human</i> time for a season with watched, simmed and mixed play, and when does a campaign result feel satisfying?

<b>Evidence required before approval:</b> actual balance checks in League mode against consistent opponents (not the prior Classic experiment), measured season time, tests for cross-save collection integrity and salary-cap calculations, a duplicate/interrupt/reload audit, and small playtests of the opening flow. No one has implemented or empirically validated this 23 November model in this document.

### 23.10 Prioritised decisions still open

1. <b>Opening counts:</b> whether eight random plus three chosen is fun, or a different mix in the owner's rough five-to-ten / three-to-four ranges creates clearer choices.
2. <b>Booster contract:</b> magnitude, duration (career-long recommended as simpler initially), eligibility and whether one-per-career/non-stacking feels fair.
3. <b>What exactly unlocks:</b> staff/facility <i>immediate assets</i> versus clear paid offers/blueprints; whether assignable traits are included in the first slice and what an unassigned one does.
4. <b>Collection gate:</b> exact meaningful progress to bank founding discoveries, and how restart/sacking affects it.
5. <b>Rarity and stable card identities:</b> authored player identity/printed contract, position-weighted grey upgrade floor and treatment of the game's pre-existing generated starting star.
6. <b>Failure and campaign rhythm:</b> whether sacking ends a scored career, whether a club can still be revisited after failure, and how that interacts with one-, two- or three-season goals.
7. <b>Scope and evidence:</b> actual player time, repeated optimal selections, facility benefit visibility and whether rare opportunity chains should appear in the first full loop.

<b>Review boundary:</b> this section records owner statements and testable proposals. It does not approve content production, change deployed game rules, resolve Claude's 39 comments, or authorise code implementation. Keep the page <b>In review</b> until the owner chooses the rules and a prototype provides evidence.

## 24. Card week: a 9 Kings-style loop between matches — 2026-11-26

> <b>Status: design proposal for review, not implementation approval.</b> This section adds a weekly card loop, inspired by the game 9 Kings, on top of the album model in section 23. Every count, price, percentage and tier value below is a <b>starting proposal to play-test</b>, not a balanced value. Anything marked <b>(new)</b> does not exist in the code today. Code references were checked against <code>main</code> at 8f4697f (26 Nov 2026).

<b>Already decided (26 Nov):</b>

- <b>No fork.</b> Card week is built inside the same repo as an <b>off-by-default career option behind a developer-settings (Labs) switch</b>. It reuses the match engine, squads, clubs, finances and saves. Only the week between matches changes. If it plays well it becomes the default, and the old menus retire gradually.
- <b>League career is the only mode</b> (Classic is being removed). The Local League has 8 clubs, 14 rounds and top-four finals. <b>The Champions Series is the final challenge</b>, and the score is mostly fewest seasons.
- <b>Layer first.</b> Cards sit on top of the existing recruit, train, build, staff and playbook screens. If the card week turns out to be the fun part, more of those decisions move into cards later.

### 24.1 Why 9 Kings is a useful model

9 Kings is a roguelite where each "year" is one automatic battle. Between battles you build a 3x3 grid of plots out of cards. We studied about 70 minutes of footage: a 1.0 beginner guide, a blind first run, and a full run to year 42.

<b>What it does well</b>

| 9 Kings mechanic | Why it works | NRL Sim translation |
| --- | --- | --- |
| <b>1 of 3 loot after each win</b>, with a paid reroll whose cost rises | A real decision every round, fast on a phone | Pick 1 of 3 cards after each match; reroll for club cash |
| <b>Free placement</b>: play as many cards as you hold, at no cost | The thinking is <i>where</i>, not <i>whether you can afford it</i> | Play cards free onto your team sheet |
| <b>Duplicates level a plot</b>, up to 3 tiers | A clear "go deep on one thing" plan; tier 3 is the core tip in the guide | A duplicate levels a player or a slot, I → II → III |
| <b>Adjacency buffs</b> (Farm feeds the troops around it; Beacon next to Trebuchet gives rapid fire) | The best moments in the footage were combos ("Oh my gosh!") | Neighbouring positions combo: halves, edges, middle |
| <b>Beat a king, loot their deck</b> | Each opponent matters beyond the result | Beat a club, and one of their cards enters your next pick |
| <b>Special weeks</b>: Royal Decree (run-long buff), Blessing (delayed conditional payoff), Merchant (buy cards), Diplomat (choose your next opponent) | Rhythm and variety without new screens every week | Club philosophy, sponsor deal, merchant, cup or rep invitation |
| <b>3 lives</b>, a <b>year-33 boss</b>, then optional endless mode | Pressure, and a clear finish line | 3 strikes on board confidence; Champions Series as the finish |
| <b>XP, perks and lifetime-goal unlocks</b> (kings locked behind "play 1,000 cards" and similar) | A reason to start another run | The permanent album and lifetime goals from section 23 |

<b>What went wrong in the footage</b>

- <b>Late-game spectacle with no challenge.</b> Snowballing (Shrine, Earthworks, Wildcards into gold) produced armies of hundreds. The commentator called it spectacle over strategy.
- <b>The final boss melted instantly</b> at year 33, which was underwhelming.
- <b>Confusing card text was skipped.</b> A new player ignored Earthworks because they couldn't follow it, and mixed up % and flat buffs. Mercenaries being "FIRED!" when gold was spent confused people too.
- <b>No context for choosing opponents.</b> The Diplomat screen confused a new player.
- <b>No stats mid-battle.</b> Players couldn't check what was working while it happened. The best fix the game already had was the <b>per-plot damage readout shown at the start of the next round</b>.

### 24.2 The match week loop

<b>One week, in order (proposal):</b>

1. <b>Full time.</b> The match ends exactly as it does now.
2. <b>Last match impact (new).</b> At the start of the week, each starter shows a one-line readout from the match just played: tries, line breaks, tackles, and whether a card link fired. Like 9 Kings' damage numbers, this is how you learn what's working. It reads the existing match event tallies (<code>StatTally</code>: tries, tackles, line breaks).
3. <b>Pick 1 of 3 cards (new).</b> You choose one free, or <b>reroll for club cash</b>: \$1,500 the first time, rising by \$1,500 per reroll that week (starting proposal). If you beat a club, one of the three is guaranteed to come from them.
4. <b>Play cards onto the team sheet (new).</b> Playing is free and has no hand limit, as in 9 Kings. Cards you hold but don't play stay in your hand for later weeks. The starting proposal is a hand cap of 5, to stop hoarding.
5. <b>Normal club week.</b> The existing recruit, train, build, staff, playbook, lineup and coach-call screens all stay. Cards layer on top.
6. <b>The match sims as normal.</b> Card effects are baked into the team sheet <i>before</i> kick-off, so the match engine, coach calls, set plays, replay and live-match recovery stay unchanged.

<b>The team sheet grid.</b> NRL Sim's match is already nine-a-side. The lineup has exactly nine formation slots in <code>src/systems/lineup.ts</code> (<code>LINEUP_SLOTS</code>: fullback, two wingers, centre, five-eighth, halfback, hooker, prop, second-row). That's a natural 3x3 grid: the nine slots are the plots. Instead of making players solve a geometry puzzle, <b>neighbours are named links</b>, drawn as lines on the team sheet. They use relationships the code already knows: <code>lineup.ts</code> treats centre–winger, the two halves and prop–second-row as related positions, and <code>data/plays.ts</code> already defines each edge (the left edge is centre plus winger, the right edge is second-row plus winger).

| Link (new) | Slots | Example combo (starting proposal) |
| --- | --- | --- |
| <b>Halves pairing</b> | Five-eighth + halfback | Both halves are card players: +3 footy IQ each in the match sheet |
| <b>Left edge</b> | Centre + left winger | A playmaker centre "feeds" his winger: the winger gets a small finishing bonus |
| <b>Right edge</b> | Second-row + right winger | Same idea, run off a ball-playing back-rower |
| <b>Middle / front row</b> | Hooker + prop | Hooker service: the prop's carries hit harder |
| <b>Spine</b> (later) | Fullback, five-eighth, halfback, hooker | A three- or four-link bonus, deferred so the first test stays readable |

<b>Playmaker cards feed their neighbours.</b> A card marked <i>feeds</i> (for example, a halfback with the existing <b>Playmaker</b> trait) gives a small bonus to every slot it's linked to, like the Farm in 9 Kings. Linked bonuses only count when both slots are filled by the intended players, so placement matters.

<b>Duplicates level to 3 tiers.</b> The game already has three-level things: traits run I–III (<code>TraitLevel</code> in <code>data/traits.ts</code>), and placed facilities run level 1–3 (<code>PlacedFacility.level</code>). Card week reuses that shape:

- A <b>player card</b> duplicate levels that player's card trait (I → II → III). It doesn't create a second copy of the same named person, which section 23.6 rules out.
- A <b>slot card</b> (for example, "Edge drill" on the left edge) levels that slot. The bonus stays with the slot, whoever plays there.
- A <b>facility card</b> duplicate upgrades an already-built facility by one level, within the existing 1–3 cap.

<b>Card types</b>

| Type | What it does | Built on (existing code) | Notes |
| --- | --- | --- | --- |
| <b>Player</b> | "Joins now": a real player who takes a slot | Free-agent signing (<code>systems/freeagency.ts</code> <code>signPlayer</code>), cap (<code>systems/cap.ts</code>) | Must beat the basic starter at that position (23.3 floor). Salary counts on the cap; no cap exemption |
| <b>Staff</b> | Hires a coach or specialist with the appointment fee waived | <code>systems/staff.ts</code> (assistant coach, analyst, welfare, attack coach by speciality) | Still one of each role |
| <b>Facility</b> | Builds or upgrades with the cost waived, through the existing Build screen | <code>data/facility.ts</code>, <code>systems/unlocks.ts</code> ladder | Only offered once that facility is open on the unlock ladder |
| <b>Set play</b> | Adds a play to your playbook free | <code>systems/playbook.ts</code>, <code>data/plays.ts</code> (10 plays, 4 families) | Respects the rule that an attack coach's speciality opens the play |
| <b>One-week buff</b> | Lasts for the next match only | Morale buffs reuse event effects (<code>squadMorale</code>, <code>playerMorale</code>); match buffs are <b>new</b> sheet bonuses | Don't call one "Fresh legs": that's already a coach call |
| <b>Club philosophy (decree)</b> | A season-long rule | <b>New</b>; the nearest existing thing is the event deck's timed modifiers (<code>ActiveModifier</code>) | One active at a time, chosen on a Decree week |

<b>Special weeks (replace the normal pick; starting proposal is one every 4–5 rounds)</b>

| Week | 9 Kings source | NRL Sim version | Status |
| --- | --- | --- | --- |
| <b>Decree</b> | Royal Decree | Pick 1 of 3 club philosophies for the rest of the season, e.g. "Every offload breaks a tackle a little more often" or "Kick-chase: chasers arrive faster" | New |
| <b>Merchant</b> | Merchant (6 cards at 30 gold) | Spend club cash on 1–2 of 4–6 cards | New |
| <b>Sponsor deal</b> | Blessing | A conditional, delayed payoff, e.g. "Stay under the cap for 8 rounds and get \$25k". It extends the existing timed sponsor modifiers (merch royalties, "Pizza win bonus") with a condition | New condition logic |
| <b>Invitation</b> | Diplomat | Choose a cup or rep invitation, with a plain preview of who you'd face and what you'd win | New; uses the existing Open Cup and competition entry code later |

<b>Steal from who you beat.</b> Rival clubs already keep real squads (<code>systems/rivals.ts</code>). After a win, one of your three options comes from that club: one of their players as a "joins now" card (subject to your cap, and to their squad staying legal), or a set play from their style. There's already an event that moves a rival player to your club (the <code>signSubject</code> effect in <code>data/events.ts</code>), so the transfer path exists. The card version is new.

### 24.3 How it fits section 23

- <b>Career start is section 23.</b> You get a basic playable squad, an opening pack (eight cards proposed), and album picks (three proposed). The card week is what happens <i>after</i> that, every week of the career.
- <b>Earned cards bank to the album.</b> Cards you pick during a career are the "earned mid-career cards" in 23.9. Banking follows the collection gate still open in 23.7, so the album can't be farmed with throwaway careers.
- <b>The card floor holds.</b> Any player card, including a grey one from a 1-of-3 pick, beats the basic starter at his position.
- <b>3 strikes = board confidence.</b> This translates 9 Kings' 3 lives. A <b>strike (new)</b> could be a heavy loss (starting proposal: by 24 or more) or three losses in a row. Today the board has 0–5 patience (<code>BOARD.MAX_PATIENCE</code>), judged at season end in <code>systems/board.ts</code> and <code>systems/leagueCareer.ts</code>, and a League title is never a sacking. <b>First slice:</b> each strike costs 1 board patience through the existing <code>boardPatience</code> event effect, so any sacking still happens through today's season-end review. <b>Playtest option (later):</b> a third strike sacks immediately. This keeps sacking as the playtest option the owner reopened on 23 Nov. It also needs checking against the 26 Nov change to stepping down.
- <b>The finish line is the Champions Series</b>, scored mostly on fewest seasons (section 24.4 covers making it hard).

### 24.4 Guardrails from the footage

| Problem seen | Guardrail |
| --- | --- |
| Confusing text skipped | <b>Short card text</b>: one line of effect, at most about 12 words. Always show both the % and the flat number. Add a "<b>Good if…</b>" hint, e.g. "Good if your halfback has Playmaker" |
| Unpredictable effects | <b>Plain preview before you play</b>: the team sheet lights up the slots and links a card will affect, with before → after numbers |
| Can't see what's working | <b>Last match impact</b> per player at the start of the week (24.2 step 2), including which links fired |
| No context for opponent choice | Invitations show who you'd face, their form and the prize, in one line each |
| Boss melted | <b>A Champions Series final opponent that scales to your squad (new)</b>. The rival is built to beat your current card power, so the ending is hard even after a strong run |
| Late-game blowouts | <b>Caps</b>: tier III is the maximum; no identical buff stacks; at most one decree; a per-player limit on total card bonus (starting proposal: +8 effective rating); a per-match limit on bonuses from links. Rival clubs and promotion leagues stay on their existing strength curves (League rating means 44 / 54 / 61) |

### 24.5 A new game and a few weeks in (worked example, illustrative)

<b>Before round 1.</b> You found a club in the Local League. You have a full basic squad, so even a dull pack is playable. You open eight cards one flip at a time: a gold winger (an instant star), a grey halfback and a grey prop (each better than your basic starter), an attack coach (width speciality), a Weights Room card, a morale buff, a sponsor card and a slot card, "Edge drill". From the album you add three: a five-eighth to pair with the halfback, the cap booster so the winger fits, and the <b>Cut-out to the winger</b> set play.

<b>Round 1.</b> You lose narrowly away. The pick is three cards: "Team bonding" (+squad morale), a grey centre, and "Scout report" (see the next opponent's weakness). You take the centre and place him on the left edge with the gold winger. The link lights up.

<b>Round 2.</b> You win at home. The last-match readout shows the winger scored twice off the centre's passes, and the link fired four times. Because you beat that club, one option is their hooker, but his salary won't fit, so you take a second "Edge drill". It's a duplicate, so the left edge levels to II.

<b>Round 3.</b> You lose heavily, by 26. That's <b>strike one</b>, and the board's mood dips. The pick includes a "bounce back" morale card, which you play straight away.

<b>Round 4 — the first combo.</b> It's a <b>Decree week</b>. You choose "Width: every cut-out pass carries a little further". Now the attack coach, the Cut-out to the winger play and the levelled left edge all point the same way. The halves pairing also fires for the first time, since both halves are card players. You win by 18.

<b>Round 5 — the first branch.</b> It's a <b>Sponsor deal</b> week: "Stay under the cap for 8 rounds and get \$25k". But that week's pick also offers the beaten club's star second-rower, who would break the cap. Do you take the cash and stay patient, or take the player and push for the top four now? Either way you're third on the ladder, and the club already feels like yours.

<b>End of season.</b> Cards you earned bank to the album, under the 23.7 gate. Next career: a new random pack and a bigger album.

### 24.6 First playable slice (Labs)

<b>Goal:</b> answer one question in one build sprint: <i>is picking 1 of 3 and placing cards on the team sheet fun every week, without breaking balance?</i>

<b>In scope (all counts are starting proposals)</b>

- A <b>Labs switch "Card week"</b> in developer settings. It adds a "Card week (test)" option to the new League career setup. Labs flags are browser-local and never saved in the career (<code>src/labs/flags.ts</code>), so the <i>career</i> records that it's a card-week career in its own save field. Turning the switch off later doesn't break that career.
- <b>A starter draft instead of the opening pack.</b> Before round 1, pick 1 of 3, three times, using the same pick screen. The full opening pack and album stay with section 23.
- <b>1 of 3 after every match</b>, with a rising reroll cost in club cash.
- <b>About 20 cards across 4 types:</b> 8 player, 4 staff, 3 set play and 5 one-week buff (including 2 slot cards).
- <b>Team-sheet links for 3 pairings:</b> halves, left edge, and hooker + prop. Playmaker "feeds" works on those links only.
- <b>Duplicate levelling</b> to 3 tiers, for player cards and slot cards.
- <b>One Decree week</b> per season (starting proposal: after round 5), with 3 philosophies.
- <b>Steal from who you beat:</b> after a win, one of the three options comes from the beaten club.
- <b>Last match impact</b> readout at the start of each week.
- <b>Strikes</b> shown on the club screen, each costing 1 board patience through the existing effect.
- <b>Saved card state:</b> a new optional save field (working name <code>cardWeek</code>) holding the hand, played cards and levels, the active decree, reroll count, pick history and its own seeded RNG stream. Like the event deck, it has a private seed, so cards never reshuffle the main RNG. <b>Migration:</b> bump <code>SAVE_VERSION</code> (35 on <code>main</code> today) by one, add a migration step in <code>src/core/save.ts</code>, and add a load test, following the checklist in <code>save.ts</code>. Old saves load with no <code>cardWeek</code> field, so they're normal careers. Older builds will refuse a newer card-week save rather than silently drop its cards.

<b>Explicitly out:</b> the album across careers, the opening pack, the merchant, sponsor deals (blessings), perks, facility cards, the spine link, invitations or a Diplomat, the scaling Champions Series opponent, and instant third-strike sacking.

<b>Existing modules it touches</b>

| Module | Why |
| --- | --- |
| <code>src/core/state.ts</code> | Add the <code>cardWeek</code> field to <code>GameState</code> and bump <code>SAVE_VERSION</code> |
| <code>src/core/save.ts</code>, <code>src/core/saveValidation.ts</code> | Migration step and validation for the new field |
| <code>src/labs/experiments.ts</code>, <code>src/labs/flags.ts</code>, <code>src/labs/panel.ts</code> | The "Card week" Labs switch (alongside the existing <code>match-controls</code> experiment) |
| <code>src/systems/leagueCareerSetup.ts</code> | Offer the option at new career and write the field |
| <code>src/systems/matchday.ts</code> (<code>sheetFor</code>), <code>src/systems/lineup.ts</code> (<code>LINEUP_SLOTS</code>, <code>statsAt</code>), <code>src/match/league/sheets.ts</code> | Bake link, level and buff bonuses into the team sheet <i>before</i> kick-off, so a match is still <code>{ seed, sheets, calls }</code> and replays reproduce |
| <code>src/systems/freeagency.ts</code>, <code>src/systems/cap.ts</code> | Player cards join through signing, with cap checks |
| <code>src/systems/staff.ts</code>, <code>src/systems/playbook.ts</code> | Staff and set play cards, with the fee waived |
| <code>src/systems/rivals.ts</code> | The beaten club's card pool |
| <code>src/systems/events.ts</code> | Reuse the morale and board-patience effects for buffs and strikes |
| <code>src/core/time.ts</code> | A tick hook to open the pick after the result, before autosave (the same slot <code>unlocks.ts</code> uses) |
| <code>src/ui/screens/lineup.ts</code>, <code>src/ui/screens/matchReport.ts</code>, <code>src/ui/weekSummary.ts</code> | Show links and levels on the sheet; hand off to the pick screen; impact readout |
| <code>src/qa/personas/policy.ts</code> | Teach the persona bots to pick and place cards, for balance runs |

<b>New modules (new)</b>

- <code>src/data/cards.ts</code>: the card catalogue (data only).
- <code>src/systems/cardWeek.ts</code>: drawing, rerolling, playing, levelling, stealing, decrees and strikes (pure functions plus one tick hook).
- <code>src/systems/cardLinks.ts</code>: link and level bonuses for a lineup (pure).
- <code>src/ui/screens/cardWeek.ts</code>: the 1-of-3 pick and the team sheet grid.
- Tests: <code>tests/systems/cardWeek.test.ts</code>, <code>tests/systems/cardLinks.test.ts</code>, plus a save migration case in <code>tests/core/save.test.ts</code>.

<b>Test plan</b>

- <b>Unit tests:</b> the same seed gives the same three cards; reroll cost and cash; duplicate levelling stops at III; links only fire with both slots filled; the card floor (every player card beats the basic starter at his position); cap refusals are explained, never silently ignored; a beaten club's card never leaves them with an illegal squad; save, load and reload don't reroll a pick or pay a card twice; old saves migrate untouched.
- <b>Determinism:</b> a card-week match replays identically from its saved sheets, as live-match recovery needs.
- <b>Phone-size play-test:</b> play one Local League season on a portrait phone with WebKit screens. Can the player read every card without zooming, see what a card will do before playing it, and explain why a link fired?
- <b>Balance check:</b> run the existing balance and persona harness (<code>src/match/balance</code>, <code>src/qa/personas</code>) with card week on and off. Starting proposal for "sane": a careful player still loses some games, card-week clubs win the Local League more often than non-card clubs but not every season, no single card appears in nearly every winning team sheet, and margins don't trend into routine blowouts.

<b>Risks</b>

- <b>Save version bump.</b> It should land <i>after</i> the Classic removal PR [#829](https://github.com/ch-leon/nrl-sim/pull/829) merges, because that PR reworks <code>save.ts</code>, the storage layer and a new save lock. Build on the merged code, not alongside it.
- <b>Overlap with Leon's own Claude sessions.</b> Card week touches <code>matchday.ts</code>, <code>lineup.ts</code>, <code>state.ts</code> and the week flow. Before starting, check open PRs (today: only #829 and the iPhone tutorial fix, [#839](https://github.com/ch-leon/nrl-sim/pull/839)) and agree a lane so two builds don't edit the same files.
- <b>Hidden power creep.</b> Small sheet bonuses add up. The caps in 24.4 are part of the slice, not a later polish.
- <b>Week flow clutter.</b> A new pick screen after every match could feel like one more tap. The play-test must time the week with and without it.

### 24.7 Open decisions for the owner

<b>Update — </b><b>2026-11-27</b><b>:</b> rows 1, 7 and 10 are answered in section 25: no limit on plays while testing, the steal is removed, and facility cards start as blueprints.

| # | Decision | Recommended default |
| --- | --- | --- |
| 1 | <b>Hand limit:</b> play every card you hold (true to 9 Kings), or a cap per week? | Unlimited plays with a hand cap of 5 |
| 2 | <b>Reroll cost</b> in club cash | \$1,500, rising \$1,500 per reroll that week, resetting each week |
| 3 | <b>Grid model:</b> named links, or a literal 3x3 adjacency puzzle? | Named links (3 in the slice); revisit after the play-test |
| 4 | <b>Where duplicates level:</b> the player, the slot, or both? | Both: player cards level the player's trait, slot cards level the slot |
| 5 | <b>Strikes:</b> cost board patience, or the third strike sacks immediately? | Cost 1 patience each in the slice; test instant sacking as a later Labs option |
| 6 | <b>Starter draft vs opening pack</b> for the first slice | Starter draft (3 picks) now; plug in the section 23 pack and album after #829 and the album work |
| 7 | <b>Steal rule:</b> a guaranteed stolen option after every win, or a chance? | Guaranteed one of the three after a win |
| 8 | <b>Decree frequency</b> | Once a season in the slice (after round 5); test twice later |
| 9 | <b>If the Labs switch is turned off</b>, does an existing card-week career keep its cards? | Yes: the career remembers; the switch only controls new careers |
| 10 | <b>First facility and invitation cards:</b> slice 2 or later? | Slice 2, together with the Merchant and Sponsor deal weeks |

<b>Review boundary:</b> this section records a design proposal and the 26 Nov decisions above. It doesn't approve content production, change deployed rules, open issues or authorise code. The page stays <b>In review</b>.

## 25. Card week: owner decisions and build plan — 2026-11-27

> <b>Status: decided and filed.</b> This section records the owner's 34 decisions from 2026-11-27 and the GitHub issues they became. Unlike section 24, most of this is approved to build. Every number is still a <b>starting value to play-test</b>. The working spec, with full rules and "done when" lines, lives in the repo: [docs/specs/card-week-specs-draft.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/specs/card-week-specs-draft.md). Where this section and section 24 disagree, this section is newer.

### 25.1 What changed from section 24

- <b>The steal is gone.</b> Beaten clubs no longer supply a card (24.7 row 7 is superseded).
- <b>Picks are bigger.</b> After each League match you are shown 5 cards and keep 2. The three starter picks show 5 and keep 1.
- <b>No limit on cards played per week</b> while testing (24.7 row 1 confirmed).
- <b>Weekly fatigue is the heart of the test.</b> Players carry tiredness from week to week. The real choice is whether to play your star in the Open Cup tie that falls in the week off between League rounds.
- <b>Cards unlock, cash pays.</b> Player cards get a cash fee by tier. A facility needs its blueprint card before it can be built.
- <b>Facilities start small.</b> Blueprints only for now; the stadium with plots is parked (24.7 row 10 is answered).

### 25.2 Decision ledger

<b>Numbering:</b> D1 to D34 here are the Card week spec's own numbers, the same ones used in the repo file and quoted in the GitHub issues. They are <b>not</b> the D numbers in section 2 of this page. They are grouped by topic below, so they are not in number order.

<b>The weekly pick</b>

| # | Decision |
| --- | --- |
| D1 | No "steal a card from the club you beat". |
| D2 | Each week you are shown cards and keep a set number: show 5, keep 2; starter picks keep 1. |
| D16 | No limit on cards played per week during testing. |
| D18 | Everything carries into the next season: hand, card levels, waiting picks and fatigue. Only the Decree expires and strikes reset. |
| D19 | For the first test, the cards in a pick are drawn by chance as today (weighted), with no guaranteed mix of families. Revisit after the play-test. |

<b>Card kinds, families and tiers</b>

| # | Decision |
| --- | --- |
| D3 | Cards come in categories: players, facilities, traits, training, recovery, boosters, sponsors, gear, staff, special. |
| D14 | A card's colour is its family (Squad, Club, Matchday, Special) and its word is its type (Player, Staff, Trait, Facility, Specialty, Fatigue relief, Booster and so on). |
| D17 | Three tiers: Common, Rare and Gold, replacing grey and gold. A Rare player is about +10 above your best at his position (Common +4, Gold +18). |

<b>Money</b>

| # | Decision |
| --- | --- |
| D6 | Players and facilities: the card unlocks it, cash pays for it. |
| D7 | Free agency stays and still costs a cash signing fee. |
| D8 | The salary cap still pays wages, including card players. |
| D10 | A player card costs a flat fee by tier, in multiples of the league's match base: Common 1×, Rare 2×, Gold 3× (\$8,000, \$16,000 and \$24,000 in Local). Final multiples come from the balance run. |
| D11 | The saving shelf is parked with the stadium. |
| D12 | A released card player joins the free-agent pool like any released player. |
| D13 | Card players sign for the rest of the season, the same as free agents. |

<b>Fatigue</b>

| # | Decision |
| --- | --- |
| D5 | Bonus events plus weekly fatigue create the core dilemma: rest a star or play him. |
| D9 | The first test proves the weekly pick plus the fatigue choice. Everything else follows if it is fun. |
| D30 | Fatigue runs 0 to 100. A League match adds 30, the bench 15, a bonus event 20. Every player recovers 20 at the start of each week; Physio Centre and Medical Bay add 2 each. Above 60 injury chance rises by half, above 80 it doubles. Rival clubs do not tire. |

<b>How D30 plays out</b>, for a star who starts every League match: League, League, week off, League, League puts him at 0, 10, 0, 10 at kick-off. If he plays the Open Cup tie in the week off, the next two rounds start at 20 and 30, and the 20 stays until he sits a League match out or a recovery card is spent. The last four rounds and two finals run back to back: 0, 10, 20, 30, then 40 and 50 in the finals. Skills Camp and the individual challenges leave no fatigue; their cost is the round he misses. Recovery was first set at 30 a week. Codex found that every bonus event falls in a week with no League match for that player, so 30 wiped every event out; it was corrected to 20.

<b>Facilities and staff</b>

| # | Decision |
| --- | --- |
| D4 | Long term, facilities move from free build to fixed plots around an upgradable stadium. |
| D31 | First step: a facility needs its blueprint card before it can be built. Training Paddock, Weights Room, Canteen and Sponsor Board stay open from the start; the other eight need a blueprint. Playing a blueprint is free and permanent; building costs today's price. This replaces D22. |
| D20 | The facilities rework (one plain benefit per facility) comes before the stadium, as its own piece. It no longer blocks blueprints. |
| D21 | Parked: plots sit in a ring around the stadium, each touching the plot on either side. |
| D22 | Superseded by D31: a career starting with two blueprints. |
| D23 | Parked: stadium upgrades cost 5×, 10× and 20× match base (\$40,000, \$80,000 and \$160,000 in Local). |
| D24 | Staff hand you a card from their speciality every third League round. Welfare manager (recovery card) and attack coach (set play) first; assistant coach (training) and analyst (booster) when those cards exist. |

<b>More card types</b>

| # | Decision |
| --- | --- |
| D26 | Training cards give +2 to one stat for one player, on top of the automatic weekly training. |
| D29 | The Cap boost card gives one permanent level of salary cap (5% of the league's cap, \$17,500 a year in Local), up to three. Gold tier. The game does not sell cap levels today, so this card is the only way to get one. |
| D25, D32 | A booster is a big lift to one stat for one player for one match: +10, +15 or +20 at Levels I to III, played before kick-off. It sits outside the 8-point team-sheet bonus limit. <b>To revisit:</b> the in-match booster that lasts about a minute, which is the likely fix if a whole match at +20 proves too strong. |
| D28, D33 | Sponsors are deal cards, one running at a time, no penalty for failing. Three to start: Winning run (win 3 of your next 5 League matches, \$20,000 in Local), Cup night (win your next Open Cup tie, \$12,000) and Young guns (start two players aged 21 or under in each of your next 4 League matches, \$16,000). |
| D27, D34 | Gear is a trait you can move between players. Pinned until the owner has played the first slice. |

<b>How the first slice is judged</b>

| # | Decision |
| --- | --- |
| D15 | Two steps: the bot balance report, then the owner plays one season to round 10. The friend play-tests only after that. Proposed bar: in 10 rounds the owner hesitated over rest-or-play at least three times, and no pick felt like a chore. |

### 25.3 Issues and build order

All in [ch-leon/nrl-sim](https://github.com/ch-leon/nrl-sim/issues). Each issue carries a "Depends on" line. State as of 2026-11-28.

<b>Batch 1: the pick and fatigue. Stop here for the owner's play-test.</b>

| Issue | What | State |
| --- | --- | --- |
| [#852](https://github.com/ch-leon/nrl-sim/issues/852) | Remove the steal | Merged |
| [#853](https://github.com/ch-leon/nrl-sim/issues/853) | Picks show 5, keep 2; starter picks keep 1 | Merged |
| [#854](https://github.com/ch-leon/nrl-sim/issues/854) | Weekly fatigue rules, team-sheet link, save field | In review (PR #877) |
| [#855](https://github.com/ch-leon/nrl-sim/issues/855) | Fatigue bars and the cost preview at event entry | Open |
| [#856](https://github.com/ch-leon/nrl-sim/issues/856) | Three recovery cards and the hold limit of 2 | Open |
| [#862](https://github.com/ch-leon/nrl-sim/issues/862) | Staff hand you a card every third round | Open |
| [#857](https://github.com/ch-leon/nrl-sim/issues/857) | Persona bots play cards and rest tired players | Open |
| [#858](https://github.com/ch-leon/nrl-sim/issues/858) | Balance run, Card week on against off | Open |

<b>Batch 2: after the play-test.</b>

| Issue | What |
| --- | --- |
| [#866](https://github.com/ch-leon/nrl-sim/issues/866) | Facilities need a blueprint card |
| [#868](https://github.com/ch-leon/nrl-sim/issues/868) | Card faces: family colour, type word, three tiers, price badge |
| [#869](https://github.com/ch-leon/nrl-sim/issues/869) | Player cards cost a flat fee by tier |
| [#870](https://github.com/ch-leon/nrl-sim/issues/870) | Balance run with fees on |
| [#871](https://github.com/ch-leon/nrl-sim/issues/871) | Training cards, supplied by the assistant coach |
| [#872](https://github.com/ch-leon/nrl-sim/issues/872) | Cap boost card |
| [#874](https://github.com/ch-leon/nrl-sim/issues/874) | One-match boosters, supplied by the analyst |
| [#875](https://github.com/ch-leon/nrl-sim/issues/875) | Sponsor deal cards |

### 25.4 Parked and still open

- <b>Parked:</b> the stadium, plots, neighbour bonuses and the saving shelf. They wait on blueprints being played and on the facilities rework, which has no spec yet.
- <b>Pinned:</b> gear, until after the first play-test.
- <b>To revisit:</b> in-match boosters ([#851](https://github.com/ch-leon/nrl-sim/issues/851)); a guaranteed mix of families in each pick; whether training adds fatigue; whether an away event should tire a player as much as a match.
- <b>Untested:</b> every number above was worked out by hand. The first real test is the #858 balance run.
- <b>Out of scope here:</b> section 23's opening pack and album are unchanged.

<b>Review boundary:</b> this section records owner decisions and the issues filed from them. The page stays <b>In review</b> because sections 1 to 23 are not approved as a whole.

## Record properties

- **State.** In review
- **Document type.** Product spec
- **Canonical location.** former workspace
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)
- **Version.** 0.5
- **Last reconciled.** 2026-11-28

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>Claude independent review: summary (22 Nov 2026).</b> 38 inline comments, checked against the linked former workspace specs and the repo at commit d70989b (save version 35). Each comment is tagged with what it needs: Owner decision, Prototype, Tech check, Simplify or Evidence.<br /><br /><b>Verdict.</b> The direction suits the game. Kairosoft titles already score a fixed period, let you keep playing and carry something into the next game, and the "shiny pull" already exists as a hidden starting hero worth about ten points of win rate. What works: cards as real club assets, album ownership kept separate from what each club can use, no permadeath, no card currency, honest chains. What doesn't yet: the page is five features wide, and album picks stacked on top of the pack will make every start the same.<br /><br /><b>Decisions for Le, in order.</b><br />(1) Carry rule: swap, support-only or stack (§2.1, D08).<br />(2) Pack economy: earn founding packs by finishing seasons, or keep the banking delay (§8.1).<br />(3) Routine packs: keep all, or choose one of three (§9.3; this changes stated intent).<br />(4) Campaign length: treat it as a setting to test. Premier can't be reached in two seasons (§12.2).<br />(5) Heroes as fixed named characters with printed contracts (§5, §6.3).<br />(6) Packs are never sold, and what a demo player keeps (§15).<br /><br /><b>Recommended core model.</b> One hero per club, always. A founding pack of three cards. One album support pick and an optional hero swap. Founding packs earned by finishing seasons and banked on reveal. Direct rewards from events. A campaign card graded by league tier, with no points formula.<br /><br /><b>Simplify.</b> Cut from the first version: perks as a system, gear, sponsors, themed pools, numeric scoring, the pending-banking state, and any duplicate policy beyond one rule.<br /><br /><b>Smallest prototype that could disprove this.</b> Reveal the existing hero as a founding card and nothing else (§19.1, Slice 0). If players who can see their star don't recruit, choose plays or chase events differently, the rest won't work and shouldn't be built.<br /><br /><b>Tech checks before any build.</b> Album storage that only ever grows and survives export, import and cleared storage. A League-career rerun of what a star is worth. Measured play time per season. Three save slots against many campaigns. <b>Correction:</b> the save version is 35, not 23; the hub overview is stale.<br /><br /><b>Sequencing.</b> HQ's next step is still to watch a first match, and the stats and facilities rework is open. Only Slice 0 should be scheduled ahead of those. I have not edited the page, its status or the review log.

### Discussion 2

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Sequencing · owner decision\]</b> Before the detail: this is a large new layer (album, packs, perks, chains, scoring and a new profile save). HQ's stated next step is still to watch a first match and set plays, and the friend's playtest found the stats page overwhelming and facility benefits unclear. I'd treat everything here as a design to shrink, and schedule only the first slice (see my comment on §19.1: reveal the star the game already gives you). Nothing else should reach Ready until that slice has been played. Claude review, 22 Nov 2026. Repo checked at commit d70989b (20 Nov), save version 35.

### Discussion 3

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Evidence · agree with D10\]</b> The game already does this, silently. Every new career's squad includes one hidden "hero": a star-quality player whose shown stats are rolled 68–92 (about 80 overall), in a random position, at a random age (17–36), on a random 1–3 season deal. In a League career the first-graders around him sit near 41 and Local rivals are rated 38–50. Source: <code>startingSquad</code> in <code>src/data/divisions.ts</code> (<code>heroes: 1</code> in <code>src/content/career/au.ts</code>) and <code>QUALITY_BANDS.star</code> in <code>src/data/player.ts</code>, checked at commit d70989b. So the shiny pull is not a new balance risk. The gap is that nobody tells the player he exists. A founding card that names him and shows his position, age, signature trait and contract is the cheapest win in this document. <b>Needs:</b> an agent to confirm on current main.

### Discussion 4

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q25 · E2\]</b> Recommend one rule: every founding pack contains exactly one hero, as the game does today. "Ordinary" means a solid hero; "shiny" means a named one with a top-level signature trait. Don't allow a pack with no hero. The repo's own measurement shows why: a new squad with its star beat a level rival 53.5% of the time, and 42.9% with the star swapped for a first-grader (240 matches a row, both ways round, October level-rating run recorded in <code>docs/status/2026-10-season.md</code>). A no-hero opening would be about ten points weaker than the game people play now. That is a nerf to ordinary starts, the opposite of the intent in this paragraph.

### Discussion 5

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q01 · R08\]</b> Suggested line, simple enough to print in the game: nothing that ships today is ever locked behind a card. All 12 facilities, the three staff roles, the attack coach, league entry and free agency stay ordinary. Cards only do two things. They give something <b>earlier or cheaper</b> than normal: a "blueprint" could open the Academy at Week 1 instead of Round 8, since facilities already unlock through season one (<code>src/systems/unlocks.ts</code>). Or they give something <b>that doesn't exist otherwise</b>: a named hero, a new set play, a chain invitation. That makes R08 impossible by construction, and it means the first prototype needs no new building or staff types.

### Discussion 6

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Evidence · tech check\]</b> I checked the repo at d70989b (20 Nov). What matters for this page:<br /><br />(1) Save version is <b>35</b>, not 23. <code>docs/hub/overview.md</code> still says 23 and should be corrected.<br /><br />(2) There is <b>no profile-level storage</b>. Everything lives in three save slots plus per-slot sidecars (<code>src/core/storageKeys.ts</code>), so the album would be the first data that outlives a career.<br /><br />(3) Already shipped and reusable: one hidden starting hero; about 20 levelled traits that show on screen when they fire; an attack coach with four specialities who opens ten set plays in four families; an events deck of about 30 cards that already includes <code>veteranMentor</code>, <code>specialistCoach</code> and sponsor events; Big Mick's two-step chain; the Open Cup; Skills Camp.<br /><br />(4) Not built: gear, sponsor offers as cards, perks, any result beyond the season review.<br /><br />(5) League career shape: three tiers of eight clubs, 14 rounds plus finals on a 25-week calendar. A finals title unlocks the next tier for the following season.<br /><br />(6) The demo gate (off on the live build) currently stops at Season 1, Round 3.<br /><br />Most of the opening experience in §6 can be built from (3).

### Discussion 7

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Challenge\]</b> Slay the Spire is the wrong tempo to copy. Its combinations emerge from dozens of small picks in a run of under an hour that you then lose. A League season here has perhaps three to six card moments across a couple of hours, and the club persists. Combinations therefore have to come from a few big, legible cards, which is closer to FTL's ship and crew or Into the Breach's single carried pilot than to deckbuilding. Practical consequence: aim for about 20–30 authored cards where each one visibly changes how you play, and resist a large pool of small modifiers.

### Discussion 8

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Evidence · supports §12\]</b> The strongest precedent is missing from this section, and it comes from the game's own genre. Kairosoft games already do "scored period, then keep playing, then carry something into the next game". Basketball Club Story "ends" at Year 11 Month 4, works out a high score from money, team evaluation, team history, league mastery and spectators, lets you carry on, and takes facility levels into the next playthrough ([Kairosoft Wiki](<https://kairosoft.wiki.gg/wiki/Endgame_(Basketball_Club_Story)>)). Game Dev Story stops recording the score after 20 years and carries genre levels forward ([Kairosoft Wiki](<https://kairosoft.wiki.gg/wiki/Endgame_(Game_Dev_Story)>)).<br /><br />Two lessons. The structure in §12 is proven with this audience. And Kairosoft carries over <b>knowledge and levels</b>, not a hand-picked superstar, which is a point in favour of the swap or support-only options in my D08 comment.<br /><br />Two more references worth adding to §4: Into the Breach lets you carry exactly one pilot into the next run (a precedent for a single carried card), and Dead Cells only banks blueprints once you reach the next checkpoint ([Dead Cells Wiki](https://deadcells.wiki.gg/wiki/Blueprint)), which is a precedent for the banking rule in §8, with a checkpoint that is minutes away.

### Discussion 9

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Evidence · risk\]</b> Closest shipped precedent: New Star Manager (2018), a football management game where packs and cards drive player upgrades, energy and contracts. Critics loved it. The player complaints I found were mostly about consumable energy cards and about packs and upgrades being purchasable on mobile, not about cards as an idea. Two takeaways that match this page's instincts: no consumable cards that need topping up, and packs are never for sale.<br /><br />I'd write the second as a hard rule in §15. In Australia the mandatory M classification applies to chance-based rewards bought with real money or with bought currency; rewards that can only be earned sit outside it ([Classification Board](https://www.classification.gov.au/classification-ratings/new-classifications-for-gambling-content-video-games)). I'm not a lawyer, so treat that as a pointer to check before store submission.

### Discussion 10

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Agree · keep\]</b> This is the rule that protects variety. I'd promote it to the D-list once Le is happy with it. One simplification: under the "earned founding packs" option in my §8.1 comment, the "Pending founding discovery" row in the table above disappears, which removes the hardest idea on this page to explain to a player.

### Discussion 11

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q10\]</b> Recommend <b>fixed named characters</b>: an authored name, position, age, starting stats and one signature trait, with a fresh copy each career. People collect characters, and "The Comet" only means something if he is the same winger every time. An archetype that generates a new random player gives nothing to get attached to.<br /><br />Rules that follow: one copy per world (if he is your founding hero he is not also in free agency or at a rival); what he does in one career never transfers to the next; and every name is fictional, with no nicknames that point at real players.<br /><br />Start small. Nine heroes, one per position, is enough to test whether the hero's position changes how people build a club.

### Discussion 12

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Prototype · Q05 · Q06\]</b> Three things about this sequence.<br /><br />(1) New Game is three taps today, and the first-match experience is HQ's current focus. Budget one reveal screen and one pick screen, and get the player into a match within a few minutes.<br /><br />(2) A first-time player has no album. Skip this step for them entirely; don't invent an "introductory selection" to fill the gap.<br /><br />(3) A better first-career idea: <b>pick your founding star from three</b>, each in a different position. It guarantees a real choice, removes the chance of a dud first impression, teaches the "choose one" reward pattern, and needs no album. Random packs start from the second career.

### Discussion 13

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q08 · R01\]</b> Money is a smaller problem than this page fears, as long as the founding hero <b>is</b> the star the squad already has and not an extra body. Under the current finance rules the Local cap is 350k a season, an 80-rated player costs about 51k of it (roughly 15%), and today's opening squad with its hero already fits (<code>src/data/financeRules.ts</code>, wage curve in <code>src/data/player.ts</code>).<br /><br />The real gaps are these.<br /><br /><b>Contract:</b> a generated hero gets a random 1–3 season deal at a random age, so a "shiny" could be 35 with one season left and nobody would know. Print the terms on the card, for example "Age 24 · 2-season deal · 51k a season", and match the deal length to the campaign so the first renewal lands after the scored period. Renewals then follow the normal rules, priced on his ability at the time.<br /><br /><b>Cash:</b> a player can be sold for about 60% of a season's salary, and a new club starts with 60k on Normal. A hero sold in Week 1 is worth half the starting bank. That is true today, but a carried hero makes it repeatable, so decide whether founding heroes can be sold during their first deal.

### Discussion 14

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q09 · tech check\]</b> Stars can't carry rarity. Five stars starts at 60 overall (<code>STAR_BANDS</code> in <code>src/config.ts</code>) and every generated hero is around 80, so every hero already shows 5★ and a superstar looks identical to a merely good one on the squad screen.<br /><br />Recommend two tiers only for the prototype, shown in words as well as foil. <b>Star:</b> strong now, ordinary trait. <b>Legend:</b> a named character with a top-level signature trait that you can see fire in a match (traits already show on screen when they trigger). Rarity then means "changes how you play", which is the experience described in §1, and it avoids a ratings arms race.<br /><br />Separate question for the progression spec: whether the star display needs headroom above 60.

### Discussion 15

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Evidence · R03\]</b> A useful number for this debate: one star is worth roughly ten percentage points of win probability against a level opponent (53.5% with him, 42.9% without, from the October level-rating run). Over a 14-round season that is about one and a half extra wins. Strong, clearly felt, not run-deciding. That supports leaving superstars at full strength.<br /><br />Caveat: that run used the older 16-club career, where first-graders sat at 52. In Local the squad sits near 41, so the gap to the hero is wider and the effect is probably larger. It should be re-measured.<br /><br />It also means dominance is a <b>variety</b> problem, not a power problem. The fix is slot rules (my D08 comment), not weaker cards. <b>Ask an agent</b> to rerun the <code>noStar</code> scenario from <code>balance/plans/level-rating.json</code> on a League-career Local squad before any tuning.

### Discussion 16

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q12 · Q13 · Q14 · R04–R06\]</b> I'd replace the banking delay with a simpler economy: <b>founding packs are earned, not free.</b> You get one with your first club. After that, finishing a season in any career earns one founding pack for a future club (hold up to three; beyond that the season reward becomes an in-season pack). Cards join the album the moment they are revealed. A club started without a pack gets a plain unnamed star, as today, plus album picks.<br /><br />What this buys: no "pending" state to explain; New Game spam earns nothing (D11); fishing for a start is impossible because a pack is used up when it is opened (Q13); and continuing a club is literally how you earn your next opening, which answers §8.3 without tuning reward rates. Honest limit: it is no harder to farm by auto-simming seasons than the delay model, since both cost one simulated season per pack.<br /><br />If you prefer the delay model, bank early and bank the <b>discovery</b>, not the possession, so selling the hero in Week 2 never costs the card. Dead Cells banks at the next checkpoint, minutes away, and a League season here is 25 weeks. Round 3 is a natural point because it is also where the demo currently ends (<code>src/commercial/demo.ts</code>).

### Discussion 17

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Simplify · Q15\]</b> Prototype with three pack moments a season at most, each attached to something that already ships: the founding reveal, one mid-season moment earned on the field (an Open Cup win or Big Mick's title, both live), and the season review. Seven sources is a schedule; three is a treat. Rule of thumb for later: a pack arrives when the player has just done something, never because a week ticked over.

### Discussion 18

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Simplify · Q16\]</b> Themed pools need a big card list before they mean anything. With 20–30 cards a "forwards pool" is two or three cards and the randomness is pretend. Cut pools from the first version and use <b>direct rewards</b> only: this event gives this card, shown before you enter. The paragraph below already says a chain should award its stated card directly. I'd make that the only reward type for events until the album passes roughly 50 cards.

### Discussion 19

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · changes stated intent\]</b> I'd flip the default for routine in-season packs to <b>choose one of three</b>, and keep "keep everything" for the founding pack and for chain rewards. Reasons: choosing is the "adapt" moment this whole design is about; it stops three new things landing on the player at once; and it makes a finite album last several careers instead of one. Unchosen cards appear in the album as "seen" silhouettes, which gives collectors a target.<br /><br />This does change what Le said he wants (keeping what he discovers), so it needs his call, not a quiet edit during reconciliation.

### Discussion 20

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Agree · simplify · Q17 · Q18\]</b> Strongly agree, and I'd make this a boundary, not a working preference. One player-facing rule covers the whole table above: <b>a pack never shows a card this club can't use right now</b>; the game quietly redraws. A card you already own in the album but don't have at this club is a normal, welcome result. After the album is complete, packs keep doing their job of varying what each club has access to, so no extra progression system is needed.

### Discussion 21

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Simplify · Q23 · R16\]</b> Pushing back here: don't add a "perk" system yet. A player already juggles tactics presets, coach calls, ten set plays, about 20 traits and staff, and the friend's playtest said the stats page alone was too much.<br /><br />Every example in the table below can ride on something that already exists. "Second-phase football" is the Offload call plus the Offload King trait. "Impact player" is Fresh legs. "Veteran mentor" is already an events-deck card (<code>veteranMentor</code> in <code>src/data/events.ts</code>). A coach card is the attack coach with one of his four specialities, which already decides which set plays you can buy.<br /><br />Recommend that support cards in the first version are <b>only</b> (a) a staff member with a speciality, (b) a set play, or (c) early access to a facility. If a fourth layer is still wanted after playtests, two slots is the right ceiling.

### Discussion 22

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Prototype · Q20\]</b> You don't need to invent a chain to test this. One already ships: win Big Mick's Break the Line (Week 6) to unlock the harder Invitational (Week 14), permanently for that club. Make the Invitational title award one specific named card, shown in the album as a silhouette with a hint such as "Ask around the Showground". That tests the whole FTL idea, a known prize behind a conditional route that costs you a player for two league rounds, with no new events to build.

### Discussion 23

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q21 · Q22 · R07 · conflict\]</b> Suggested line: keep the mystery about <b>what</b> the prize is, never about <b>whether</b> it is still possible. Once a chain has started, its album entry says plainly "still possible this season", "closed until next season" or "not available at this club". That is the lesson from the FTL post cited in §4.3, and it matches the approved career spec, which says a mystery invitation may hide its flavour but never its rules or costs.<br /><br /><b>Conflict to resolve:</b> the same spec (Career progression, section 4) says missing a major event should "create a plan for next season, not permanently remove a large part of the game". Chains that exist only in some careers cut against that. I'd keep per-career absence for a small minority of cards, perhaps one in five, and let everything else come round again each season.

### Discussion 24

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · Q02 · Q03 · R12\]</b> Two facts first.<br /><br />(1) Premier can't be reached inside two seasons. A title unlocks the next tier for the following season, so the fastest route is Local in season one, Championship in season two, Premier in season three. A two-season result therefore tops out at "won Championship", and a three-season window is the natural "how high can you climb" shape.<br /><br />(2) Nobody has measured how long a League season takes to play. My rough estimate, not a measurement: up to about 21 competitive matches of two 2.5-minute halves, plus 25 weeks of management, is around two hours watched and far less simulated.<br /><br />Recommendation: don't pick a length by argument. Record the same simple result at the end of <b>every</b> season (the season review already exists), so one, two or three seasons becomes a setting to compare in playtests.<br /><br />My prior, if you want one: three seasons as the headline campaign, because it matches the league ladder and the Kairosoft habit of a long first run, with the season-one result shown as an interim card so a short session still ends on something.

### Discussion 25

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Tech check · owner decision\]</b> There are three save slots today (<code>src/core/storageKeys.ts</code>). A design that encourages a new club every few hours fills them by the third campaign. This needs a decision: more slots, or a "retire to the Hall of Fame" action that keeps the club's result card, squad and honours as a read-only record and frees the slot. I'd favour the Hall of Fame. It suits the "learn across seasons" pillar and gives finished clubs somewhere to live.

### Discussion 26

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Simplify · Q26–Q28 · R11\]</b> For the prototype, skip points entirely. Show a <b>campaign card</b> with four facts (highest league played, best finish, trophies, player of the campaign) and a single grade taken from the league ladder: for example Bronze for a Local title, Silver for Championship, Gold for Premier, with a star for a cup.<br /><br />It can't be farmed by hoarding cash or spamming buildings because none of that counts. An easy league can't beat a hard one because the tier is the grade. And it reads at a glance on a phone. Keep difficulty as a label on the card (Easy, Normal and Hard already exist).<br /><br />A numeric formula only earns its place if playtesters start asking "which of my two Golds was better?"

### Discussion 27

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Evidence · prototype\]</b> Two things about E1.<br /><br />First, this story can be built from parts that ship today. The hero is the existing star slot fixed to a winger. The "attacking coach" is the attack coach with the width speciality. The payoff is the set play "Cut-out to the winger" (<code>cut-out-winger</code> in <code>src/data/plays.ts</code>). The cup is the Open Cup. That makes E1 the right script for the first playtest. Watch whether the player buys and calls that play more than someone whose hero is a prop.<br /><br />Second, the shopping list doesn't fit a new club's wallet. Starting cash is 60k on Normal. The width coach costs 19k to appoint, and each signing costs a season's salary up front, roughly 15–20k for a useful Local half. Coach plus a half plus "improve the forward pack" plus a blueprint build is well over 60k. The honest E1 is one star, one or two purchases, and a real choice between a second signing and the building. I think that is a better story, because the scarcity is what forces the decision. Rewrite E1–E3 with real numbers once the founding terms are settled.

### Discussion 28

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Owner decision · commercial · naming\]</b> Three points for this section.<br /><br />(1) I'd pull one commercial rule into this page, because the design depends on it: <b>packs can never be bought, directly or with bought currency.</b> It protects the one-off-unlock promise, avoids the loot-box association that sports card modes carry, and keeps the game clear of chance-based-purchase classification rules (see my §4.6 comment).<br /><br />(2) The founding reveal sits inside the free demo, which stops at Season 1, Round 3 on the current placeholder. Decide on purpose what a demo player keeps. My suggestion: the first founding star carries into the paid game, and nothing else is earnable in the demo.<br /><br />(3) Naming. The Squad screen already calls its tiles "player cards", and decisions are shown as cards. Pick a distinct word for the collectible (footy cards, stickers, the album) before agents start writing specs, or the two will get mixed up. Also check every hero nickname against real players before it ships; several obvious ones are already taken by real NRL players.

### Discussion 29

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Tech check · R14 · Q19\]</b> This is the largest hidden cost on the page. Nothing in the game outlives a save slot today, so the album is new infrastructure: its own stored record, mirrored to a native file on iPhone the way saves are, included in export and import, and versioned separately from the career save.<br /><br />Losing a career is annoying. Losing a collection built over twenty hours is the kind of bug that ends a player's relationship with the game, and browsers do clear web-app storage.<br /><br />Two rules to hand the technical review. The album only ever <b>merges by adding</b>: import, restore and old saves can never remove a card. And each award has an ID, so the same reward can't be counted twice. Ask for a short spike on this before any card screens are built.

### Discussion 30

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Tech check · save format · match randomness\]</b> Reuse two patterns that already exist. Competition prizes settle once through saved receipts (<code>src/systems/competitionRewards.ts</code>), and squad generation draws from its own named random stream (<code>streamSeed</code> in <code>src/data/divisions.ts</code>). Pack contents should do both: fixed and saved when the pack is earned, drawn from a stream of their own, so opening a pack early or late never changes a match result or another pack.<br /><br />Two knock-ons. A named founding hero changes the opening world for a given seed, and the project's balance measurements rely on fixed openings (the soak and persona runs), so packs should be off or pinned in those test cohorts, with a separate packs-on cohort for comparison. And per-club card state means another career-save version bump from 35, separate from the album's own version.<br /><br />For §16.3: founding heroes are the easy case, because the hero is created before the world's rivals and free agents, so a named card can take that slot and the registry stays unique. Mid-career player cards are harder: the player population has been bounded since PR #716, so a card that adds a person needs a rule. For the prototype I'd restrict player cards to founding.

### Discussion 31

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Missing risks\]</b> Five to add after R18.<br /><br /><b>R19, first-hour overload:</b> a new player meets packs, an album, rarity and a campaign before they understand stats or what a facility does, the two things the friend's playtest tripped on. Screens also unlock in stages through season one, so a founding coach or blueprint could point at a screen that is still locked. Good answer: the first career shows one card, the founding star, and each card opens its own screen when it arrives.<br /><br /><b>R20, the album is lost:</b> see §16.1.<br /><br /><b>R21, content cost:</b> named heroes, chain events and card faces are ongoing authored work for a solo founder directing agents, in a game whose art is all generated in code. A good answer names how many cards the first version ships (I'd say 20–30) and proves card faces can be drawn procedurally before more are designed.<br /><br /><b>R22, a free star becomes free cash:</b> see §6.3.<br /><br /><b>R23, the economy underneath isn't signed off:</b> the Career spec still lists wider balance acceptance (#582) as open, so any card terms written in cap or cash sit on numbers that may move.<br /><br />Also sharpen R12: a two-season campaign can never include Premier (§12.2).

### Discussion 32

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Answers · Core shape\]</b><br /><br /><b>Q01:</b> nothing shipped is ever card-gated. Cards give earlier, cheaper or brand-new things only (see §2.2).<br /><br /><b>Q02:</b> record a result card every season and treat campaign length as a setting. My prior is three seasons with a season-one interim card (see §12.2).<br /><br /><b>Q03:</b> unknown until measured. Ask an agent to add elapsed play time per season to the persona QA diary, and time two real playthroughs by hand, one watched and one mostly simulated.<br /><br /><b>Q04:</b> yes to a fixed result plus a fully continuing club. Unfinished chains stay live in the continuing club. Nothing should expire because a result was recorded.

### Discussion 33

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Answers · Opening and power\]</b><br /><br /><b>Q05:</b> three cards: one hero (always), one support card, one wildcard. The hero takes the place of the hidden star the squad already has, so total strength matches today's game.<br /><br /><b>Q06:</b> one album support pick, plus the option to swap the hero for an album hero. The principle in §6.2 is right and deserves to be the rule: the album grows what you can choose from, never how much you start with. First-timers pick one of three stars instead (§6.1).<br /><br /><b>Q07:</b> no. Only founding-type cards are selectable at a start: heroes, staff, plays, blueprints. Invitations and chain progress are earned again in each career.<br /><br /><b>Q08:</b> a printed contract on the card, with its length matched to the campaign (§6.3).<br /><br /><b>Q09:</b> two tiers, Star and Legend, defined by signature trait, not rating (§7.1).<br /><br /><b>Q10:</b> fixed named characters (§5).<br /><br /><b>Q11:</b> one hero slot, and if needed a one-career rest for the last hero used (§2.1, D08).

### Discussion 34

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Answers · Collection and rewards\]</b><br /><br /><b>Q12 and Q14:</b> earn founding packs by finishing seasons and bank on reveal. If the delay model stays, bank at Round 3 and bank the discovery, not the possession (§8.1).<br /><br /><b>Q13:</b> fishing disappears under earned packs. Under free packs I'd tolerate it, since it mostly spoils the fisher's own surprise.<br /><br /><b>Q15:</b> three pack moments a season at most (§9.1).<br /><br /><b>Q16:</b> direct rewards only until the album is much bigger (§9.2).<br /><br /><b>Q17:</b> one rule: never show a card this club can't use (§9.4).<br /><br /><b>Q18:</b> nothing more is needed. Finishing a finite album should feel like finishing a sticker book.<br /><br /><b>Q19:</b> the album must survive everything and only ever grow (§16.1).<br /><br /><b>R18 and the rush loop in E5:</b> don't legislate yet. With earned founding packs, choose-one season packs and a finite album, the loop is slow and mostly hurts the person doing it. Log pack awards per career in the QA harness and add a rule only if a real playtester finds a loop that beats ordinary play.

### Discussion 35

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Answers · Branches and gameplay\]</b><br /><br /><b>Q20:</b> about four in five cards regularly earnable, one in five behind chains or per-career circumstances.<br /><br /><b>Q21 and Q22:</b> hide what the prize is, never whether it is still possible (§11.3).<br /><br /><b>Q23:</b> no separate perk layer in the first version. Use staff specialities, set plays and facility access (§10).<br /><br /><b>Q24:</b> neither gear nor sponsors is needed to prove this idea, and both are whole systems that don't exist yet. Leave them out of the prototype.<br /><br /><b>Q25:</b> an ordinary opening still has a hero, just not a named Legend, and its goals come from the league ladder and the cup, the same as today (§1).

### Discussion 36

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Answers · Scoring and delivery\]</b><br /><br /><b>Q26 and Q28:</b> a campaign card graded by league tier and finish, with no points formula yet (§13).<br /><br /><b>Q27:</b> personal records labelled by difficulty are enough. An equal-start challenge is a later, separate mode.<br /><br /><b>Q29:</b> see §19.1. Start by revealing the star the game already gives you.<br /><br /><b>Q30:</b> evidence that would change my recommendations.<br />(a) Players who can see their hero don't change what they recruit or call: cards are decoration, so stop.<br />(b) Players put the game down at the season-one card and don't start season two: one season is the campaign.<br />(c) Testers always swap in the same album hero: add the rest rule, or move to support-only carry.<br />(d) A measured season takes under 45 minutes: two or three seasons is comfortable. Over two hours: lean shorter.<br />(e) The League-career rerun shows a star is worth far more than ten points of win rate in Local: revisit how strong a Legend should be at founding.

### Discussion 37

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-22**

<b>\[Prototype · Q29\]</b> The proposed first experience is still six systems at once (pool, pack, album, banking, themed branch, score). I'd cut it into slices that each prove one thing, cheapest first.<br /><br /><b>Slice 0, "Meet your star":</b> at New Game, reveal the hero the squad already contains as a card: name, position, age, stars, trait, contract. No album and no new balance. This proves or kills the core claim that a visible star changes how people build.<br /><br /><b>Slice 1:</b> the first career picks one of three stars.<br /><br /><b>Slice 2:</b> the album as a safe profile record, plus one carried support card (an attack coach speciality).<br /><br /><b>Slice 3:</b> one direct chain reward (Big Mick's Invitational) and a choose-one pack at season review.<br /><br /><b>Later, only if 0–3 work:</b> the campaign card, more cards, then perks, gear and sponsors.<br /><br /><b>A free test available today:</b> start three new League careers on the live build, find the best player in each squad, and note whether you would build each club differently. If the honest answer is no, fix that before building packs.
