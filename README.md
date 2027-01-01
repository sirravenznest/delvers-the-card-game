# Delvers: The Card Game

Delvers: The Card Game is an Android WebView app with its game assets in `app/src/main/assets/`.
Progress is saved in the WebView's `localStorage` (key `delvers2`, with older saves migrated).

## Version 2.2.98

- Story chapter and encounter text now uses dark parchment-appropriate colors for readable contrast.
- Battle turn information stays in the turn bar without redundant turn popups; hero HP and mana are clearly labeled, and long player names no longer collide with resources.
- An attackable enemy hero is explicitly highlighted as the attack target.

## Version 2.2.97

- Removed the top horizontal-scrolling menu while keeping all 14 destinations available in a responsive layout that retains the existing Home design and navigation styling.

## Version 2.2.96

- Battlefield now uses the modern UI look (panels, pills, orange accent) with a clear turn block: YOUR TURN / FOE’S TURN, a Start · Main · Combat phase strip, and a turn-change banner.
- Enemy moves are now announced (“Foe’s X moves R1 C2 → R2 C3”) with the start and end tiles highlighted.
- Die-roll notices stay up longer (3.2s) and bot actions wait for them.
- Tutorial, Guide and Glossary now explain the Start, Main and Combat phases and the new battle turn, movement and roll indicators.

## Version 2.2.95

- Battle die rolls now say what they are for: who attacks whom (or counter-attacks, saves, magic resistance), what was rolled, what was needed, and the outcome (HIT, MISS, RESISTED, etc.).
- Foe and bot attacks now wait for their roll notice to finish, so rolls no longer pile up behind the board.

## Version 2.2.94

- Celestial die and lettering get a holy look: radiant rays and twinkling glitter on the die, a brighter white-gold glittering shimmer on card names.
- Copies dialog now says "lettering effect" instead of the internal slot name.

## Version 2.2.93

- Dice no longer use scene images. All 155 dice use material finishes: chrome, silver, gold edging, galaxy, swirled marble, iridescent, void vortex, lightning, fire, ice and celestial.
- Materials match how each die is earned: story finales get gold, celestial, galaxy or lightning; event dice take a finish from their landmark theme; pass dice get molten and galaxy.
- New store dice: Hollow Void, Stormcaller, Wildfire, Glacier and Celestial.
- New Lettering effect slot for card copies (separate from lettering colour): Fire, Lightning, Ice, Void and Celestial, sold for Arcane Dust and found in higher-rarity packs.

## Version 2.2.92

- All 39 legendary cards (both sets, promos included) get a dedicated legendary stage: lore landscape, radiant burst, four halo styles, pedestal glow and gold frame. Lich and Red Dragon keep their hand-drawn sprites.
- All 100 event alternate arts use the same stage, recoloured with each event's palette and landmark.

## Version 2.2.91

- Season pass sleeves show their lore scene more clearly.

## Version 2.2.90

- Set 2 spell cards get larger art.
- Season pass, event and story sleeves now sit on lore scenes; pass and story d20s carry a lore vista.
- Season Pass 2 adds a Riftlight Marsh background at tier 45; players who already claimed tier 45 receive it automatically.

## Version 2.2.89

- All 14 store backgrounds (including Beyond the Broken Wards and Riftlight Marsh) redrawn as lore scenes with distinct landmarks, weather and depth.
- Season pass avatars (Riftwarden, Oathkeeper) now sit on lore scenes.

## Version 2.2.88

- Event backgrounds rebuilt as lore scenes: 11 landmark types (bell tower, gate, grove, cairn, archive, rift, wyrm, forge, road, reef, hall) with a second distant landmark, weather and layered depth, so no two events share a template.
- Event avatars, boss portraits and event d20s now use the same scene as their event background.

## Version 2.2.87

- Epic art pass: all 100 event alternate arts and all 288 Set 2 cards now have themed, glowing scenes with gold frames and rarity rays (new `epic-art.js`).
- Season Pass 2 alternate arts Vhalra and Sera redrawn in the Lich/Red Dragon style.
- Sleeves (pass, event, story) gain sunburst glow, gold filigree corners and foil sheen; event and pass backgrounds get glowing horizons and layered ridges.
- Claiming a season or event cosmetic/art reward now plays a full-screen reveal.

## Version 2.2.86

- Set counts fixed: Beyond the Broken Wards is 138 cards. All 150 of its event cards (including retired events) are now Event promos, no longer counted as set cards or found in packs. Collection and Deck show set cards and Event promos separately; alternate arts are cosmetic and never counted.
- Deck copy cosmetics now save: choosing which copy sits in each slot is written to the saved deck and survives switching decks.
- Copies & cosmetics dialog redesigned: copy chips, deck slots and a Look section.
- Modern look across every menu and the top tab bar (new `ui-modern.css`); battle visuals are unchanged.
- Friendly duels: a "Leave match" button on the opening screen lets you back out when your friend is offline or never joins.

## Version 2.2.85

- Dice and card sleeves can no longer be equipped from the Store. Owned items show an Unlocked/Equipped badge; equip them on the Deck screen or Profile.
- Each saved deck can now have its own sleeve, d20 and battlefield background (Deck screen).
- New Profile checkbox "Use deck settings instead of profile settings" decides which set is used in battle. Profile and deck choices are stored separately and never overwrite each other; decks fall back to the profile for anything unset.
- Store, Help and purchase text updated to match. Avatar and emotes stay profile-only.

## Version 2.2.84

- Creature subtypes (Humanoids only) now show on hand cards in battle and in the card zoom header, not only the card face.
- Fixed hand card stats touching the card border on small landscape phones (568x320).
- Updated three stale UI tests (equip after buying a die, set text, hand card text).

## Version 2.2.83

- Spell and gear text now shows granted abilities as hoverable ability tags (e.g. "The creature gains [Ward]", "+1 attack, [Poison]"). The wording is unchanged; the tag shows what the ability does. Zooming a card also lists the granted abilities' descriptions for touch play.
- Card frames are now only under Collection → Copies & cosmetics; the Store no longer has a frames tab.
- Subtypes are limited to Humanoids (Human, Elf, Dwarf, Halfling, Orc, Goblin, Gnome). Other creature types no longer have subtypes, so the Subtype filter only lists these races.
- New art for Skeleton, Zombie, Shadow, Vampire Spawn, Ghoul, Wight and Wraith. Lich art is unchanged.
- Story profile pictures: human opponents now have distinct hairstyles, headwear, facial hair and skin tones instead of one shared face.

## Version 2.2.81

- Auto build now guarantees spells and gear (at least 7 spells and 5 gear when you own them), even when your filter doesn't match them, and never adds more than 3 copies of a card.

## Version 2.2.80

- New Use deck button on the deck screen sets your active deck. Edit deck no longer changes it, so your active deck is remembered after restarting and Story mode can start. If the game closes mid-edit, nothing is lost.
- Every creature now has a subtype, part of its card data for future rules: Humanoids are Human, Elf, Dwarf, Halfling, Orc, Goblin or Gnome, and other creature types have kinds such as Wolf, Skeleton, Ogre, Drake and Golem. It shows on the card and card zoom, can be searched, and has its own filter. New sets can set one as the optional 15th creature field.
- Auto build always includes spells and gear, even when a filter only matches creatures, and keeps at least 10 creatures.
- The story book now has a Home button.

## Version 2.2.79

- Story mode now shows a clear warning with an Open Deck button when your active deck has fewer than 20 cards, instead of silently ignoring clicks on an encounter.

## Version 2.2.78

- Picking a filter in the filter pop-up no longer jumps the list back to the top.
- Removed the Builds button and pop-up from the deck builder. Saving, renaming, deleting and box art all live on the deck screen, and Edit deck saves back to the deck when you return to it.

## Version 2.2.77

- New deck screen: the Deck tab shows all your decks with a New deck tile. Each deck has box art, card counts, a cost curve, rename, delete, and sleeve and d20 pickers, plus Edit deck.
- Choose any card in a deck as its deck box art.
- Deck builder filters and saved builds are now clean pop-up dialogs, so the deck list no longer gets pushed down. Filtered Auto build is unchanged.

## Version 2.2.76

- Set counts in Collection and Deck are fixed: First Adventures 130, Beyond the Broken Wards 138 and Event promos 228 (78 + 150). Season-pass alt-art cards are regular cards, not promos.
- Collection shows blank slots for unowned cards, and Set and Promos filter chips show cards owned.

## Version 2.2.75

- Collection is now a card album binder with three sections: First Adventures, Beyond the Broken Wards and Promos, each showing cards collected.
- Home tile renamed to Collection with a binder icon.

## Version 2.2.74

- The header now shows Gold, Arcane Dust and the current event token (rotates and resets with each weekly event).

- New Home screen: Story, weekly Event and Ranked tiles with art, Missions and Season pass panels, and Packs, Deck, Cards and Store shortcuts. The tab strip stays on every screen, with a new Home tab (the old Hub is now Home).
- Ranked tile shows your rank badge; every rank now has its own emblem, used in the leaderboard, match intro and Profile. The Ranked screen shows progress to the next rank.
- Deck Auto build now follows your active filters and tops up to 20 cards if too few match.
- The Warded ability is now called Ward.

## Version 2.2.73

- Leaving a battle now asks "Sure?" first; tap Leave twice to confirm.
- Profile has a Battle emotes section: equip up to 6 owned emotes. Only equipped emotes appear in the battle picker (the 6 text emotes are equipped by default).

## Version 2.2.72

- Battle tile stats no longer crowd or overlap on phones: Android was enlarging the small stat labels to 8px, so the WebView now allows 6px text.

## Version 2.2.71

- Battle unit stat labels can no longer spill into the next stat, and Android font scaling no longer enlarges game text.

## Version 2.2.70

- After a display crash the app reloads and shows which kind (crash or low memory) with the device model.

## Version 2.2.69

- If the game's WebView renderer is killed (white screen, for example from low memory), the app now reloads itself from the last save instead of crashing.

## Version 2.2.68

- Buying a d20 or card sleeve no longer equips it automatically; equip from Profile.

## Version 2.2.67

- Event rewards no longer auto-equip avatars, dice, sleeves or backgrounds; equip them from Profile.
- Restored the d20 glow and emblem effects during the roll.

## Version 2.2.66

- Profile now has inline pickers to equip owned d20s and card sleeves without visiting the Store.
- Redrew Fire, Air and Earth Elemental art.
- Dice roll animation drops SVG glow filters while tumbling, to avoid black frames on some devices.

## Version 2.2.65

- **Tag plus number.** Stacking effects now read like gear: "It gets +2 Guard", "gets -1 movement next turn", "gets -2 attack for the battle", "+2 attack, +2 health, Keen". Not device-tested.

## Version 2.2.64

- **Uniform keyword text.** Every keyword now reads "Name: effect" (Healing, Regeneration, Rally, Scout and so on), and Poison, Paralysis and Double attack use the same phrasing. Spells and gear reuse the keyword names, so "Keen aim" is now just Keen. Not device-tested.

## Version 2.2.63

- **Consistent ability wording.** Spells say "gains Regeneration" or "gains Healing", and gear lists the ability by name (Regeneration, Lifelink, Keen) instead of explaining it each time. Spell text uses one wording for shared effects (damage, healing, refresh, push). Not device-tested.

## Version 2.2.62

- **Set 2 balance.** Commons and most uncommons now carry one keyword, like Set 1. A second keyword stays on rares and above, and on a few uncommons that would otherwise copy another creature. Legendary event creatures lose 1 attack, and the Sera lookalikes (Accord Guardian, Legion Remembrancer, Dawnward Witness) now have their own abilities.
- **Shorter card text.** Keyword wording is tighter in both sets, and promo spell text no longer repeats the keyword explanation.
- Not device-tested.

## Version 2.2.61

- The event page no longer shows the week number, only the countdown. Weekly rotation is unchanged. Not device-tested.

## Version 2.2.60

- **Alternate art for event cards.** Every weekly event now has an alternate-art reward (95 event tokens) for its last support card. It paints that event's own scene behind the card on all your copies, and can be switched on and off in the card's Card art settings. Each event's backdrop is unique, and the battlefield is unchanged.
- The full event reward catalogue now costs 915 tokens.
- Tests cover alt-art uniqueness, ownership, saving and claiming. Not device-tested.

## Version 2.2.59

- Ten new keywords and about 90 Set 2 creature ability changes, with Warded reduced by 2.
- Booster packs now look like real set-themed packs and open with a seam swipe.
- Promos: every event and season-pass card is a promo, with a Promos filter and set emblems on packs, filters, collection, deck editor and card zoom.
- 78 new exclusive Set 1 event promos (3 per event) with their own art, abilities and rarity curve; Set 1 is 130 pack cards + 78 promos.
- Art pass: redrawn Cinder Brood, Ancient Shadow and Breachwyrm Nest scenes, and distinct props for near-duplicate Set 2 sprites.
- New card finishes: Ember and Obsidian frames, Cosmos and Diamond holographic backgrounds, Etched and Enchanted foils.
- Campaign deck tuning, new art-uniqueness tests, and the Story library keeps its Back to Hub button.
- Not tested on a device.

## Version 2.2.58

Player level rewards are now automatic: the 10 gold for each level (2 to 100) is paid the moment you level up, and any levels you had already earned are paid on load. The 25-level pages and claim buttons are gone; the level panel shows the XP bar, a level-up message and the total gold received.

## Version 2.2.57

The Store has separate Card sleeves and Card frames sections. Sleeves can be bought and equipped in the Store; the frame gallery previews treatments that are unlocked for individual card copies in Collection. Equipped frames have a more visible edge on cards and battlefield units, without changing class colours.

## Version 2.2.57

Event battles now award bonus tokens on top of the 10 (win) / 5 (loss) base: +1 per critical hit (max 4), +1 per foe defeated (max 5), +1 per spell cast (max 3), and on a win +5 for an untouched hero, +3 for a swift victory (10 turns or fewer) and +3 for a comeback win (5 HP or less). The result screen itemises the bonus, and the Event missions tab lists the rules.

## Version 2.2.56

Missions sub-tabs now show claimable counts (Daily & weekly, New player, Seasonal, Event, and each season pass), matching the dot on the Missions hub tile. The season pass showcase now previews the exclusive emotes.

## Version 2.2.55

Story and event cosmetics now use a full-spectrum colour palette. Each of the 40 story opponents and 50 events has its own hue across backgrounds, sleeves, avatars, boss portraits, emotes and dice, instead of clustering in gold and orange. Bosses use the contrasting side of the colour wheel.

## Version 2.2.54

All 100 d20s now have their own finish (gloss, metal, marble, gem, glass, frost, void or molten), animated effect (sparkles, embers, snow, runes, orbiting motes, shine sweeps or pulses), number style (plain, foil or outline), facet weight and edge trim. Reduced-motion is respected.

## Version 2.2.53

Event battles now give the event foe its own d20 and card back for the opening roll and deck. The Gargoyle (bat-winged stone sentinel with glowing eyes) and Clay Golem (segmented brick plates, cracks and rune eyes) have new pixel art.

## Version 2.2.52

Every story opponent now has a purchasable card back in the Store (450 gold), grouped by book under Avatars & backgrounds, alongside the existing story dice and battlefields.

## Version 2.2.51

Event rewards now have unique artwork: every event has its own avatar, boss portrait, card back, battlefield, d20 and emotes. The Ember Oath and Beyond the Broken Wards passes have dedicated sleeves and portraits.

## Version 2.2.50

Event and season pass rewards now show their own art. Every event reward in the shop has a preview (cards, portraits, d20s, sleeves, battlefields, emotes, gold and dust), each event has its own token medallion, and season pass gold, dust and pack tiers use themed pixel art instead of emoji. Event illustrations gained layered skies, moons, glow and ridgelines while keeping each event's unique silhouette.

## Version 2.2.49

Battlefield spacing now protects all six stat labels and values from touching or clipping on compact screens.

## Version 2.2.48

The battlefield Aim label and value have slightly more separation on compact screens.

## Version 2.2.47

Battlefield stat columns have more separation while retaining their full labels and values. Claimable missions appear first within each daily, weekly, new-player, seasonal and event list, including the complete-all bonus.

The free season pass now puts tier progress, featured artwork and a swipeable, paginated reward track together, with locked, claimable and claimed states. Ranges with unclaimed rewards are marked, and a shortcut opens the selected pass's missions. Archived passes, rewards and progression rules are unchanged.

## Version 2.2.46

Compact battles give the two stat rows slightly more room without reducing hand-card height or hiding the combat log. Storybook pages open without the brief corner twitch caused by the page-reveal animation.

Story battles, introductions and book pages now use illustrated locations based on each opponent's story, with three encounter variations per opponent. Equipped battlefield backgrounds still override the story scene in battle. All 40 locations from both story books are also available as permanent selectable Store backgrounds for 450 gold each; automatic story scenes remain free.

Every story opponent in both books has a unique portrait and themed die, including monster designs. Each portrait and die is available in the Store for 450 gold. Online protocol 16 keeps clients with different shared cosmetic catalogs from matching.

The menus rotate between their existing theme and the new original "Roads Beneath the Stars". Four original battle tracks join the existing rotation, drawing on the intensity and energy of 1990s JRPG battle music.

## Version 2.2.45

Battlefield names and stat labels use a reflowed layout without ellipses, keeping the board visible and the hand full width. Equipment uses icons on compact screens; selecting a unit shows its equipment names. The scrollable recent combat panel shows five actions.

The two names that did not fit in crowded layouts are now Neris, Sealkeeper and Sera, Gate Warden. Existing collections, decks, cosmetics and alternate art migrate to the new names. Online protocol 15 keeps clients using different card identifiers from matching.

## Version 2.2.44

**Second set.** Beyond the Broken Wards has 138 set cards plus 150 exclusive event support cards, including Ashrift Imp and Veilbound Demon, pixel art, Rally and Scout, separate Standard, Veteran and Legendary packs, four new ranked bot deck themes, a free 100-tier Season pass with two alternate-art cards, and themed Store cosmetics. Each season pass awards packs from its own set. Existing First Adventures packs retain their original pool. Online protocol 14 separates clients with the new cards, rules and shared cosmetics from older clients.

The expansion also introduces slowing and knockback: a slowed creature loses movement on its next turn but can still attack, while Cinderwake can push an enemy toward its own side. Slowing effects do not stack, and refreshing a slowed creature does not remove the movement penalty.

Ten story chapters follow the original ending with 60 encounters involving Sera, the Green Court, Neris, Vhalra and other travellers. The original and new stories are separate books; the second opens after the original is complete. Each book resumes at its last played encounter, while Continue selects the next uncleared encounter. Existing saves without a last-played position resume at their current progress. First clears of Broken Wards bosses award that set's Standard, Veteran or Legendary pack for one, two or three stars respectively. Previously awarded packs remain unchanged. Story scenes combine existing character art with encounter-specific compositions, while equipped battlefield backgrounds remain selectable.

The Store offers a Gate Seer portrait, Green Court card back, Veilglass d20 and two themed battlefield backgrounds, separate from the Broken Wards pass rewards. The Shining Gold Sun and Glittering Silver Moon d20s have animated sparkles; reduced motion leaves them still.

Use sparkle effects sparingly for select future rewards.

`node tests/all-card-playtest.js 40` exercises all 496 cards in both seats and compares one- and three-copy starter substitutions against all three starters, using 40 seeds and both seats (240 matches per substitution). These are limited heuristic bot samples, not human or optimal-play balance. Riftwing Drake, Untie the Bargain and Breachstorm were adjusted after initial outlier samples. Meteor Swarm remains unchanged in the first set; Veilglass Enchanter and Thorncrown Trickster also warrant further investigation. Human play and broader deck testing remain necessary.

Story opponents use a 20-creature/7-spell/3-gear deck, lower rarity limits from encounter 11, no bonus starting mana, and 10% lower health from encounter 31; each higher tier adds 10% health. Briefings show the selected tier's actual health. Rewards and progress remain unchanged. Live-AI samples revealed some particularly difficult battles; encounters 47, 72, 76, 108, 114 and 120 received targeted rarity or AI adjustments. `node tests/story-live-playtest.js 8` runs the full sample; `DELVERS_STORY_FILTER=72,108,114,120` selects encounters. Automated AI samples are not human playtests, and further balance work remains.

**Events:** 50 weekly rotating events provide a dedicated Event tab, unlimited token farming, mission rewards, a token balance bar and four-part stories. Wins earn 10 tokens and losses earn 5. Each event has three exclusive support cards, a portrait, d20, card back, battlefield, and two permanent graphic emotes. Event cards are not in packs. Gold and Dust can each be redeemed once per event week; each event card can be redeemed up to three times per week and never beyond three owned copies. Event missions are in Missions; card-play progress is recorded when the battle finishes. Tokens, missions and weekly redemption limits reset on rotation, while permanent rewards persist. A battle finishing after a rotation earns its tokens and mission progress for the new event. Failed result saves can be retried; leaving without saving requires confirmation and discards the result.

Fifty event opponents use thematic campaign decks and the 150 event support cards belong to the expansion set. Targeted AI, health and deck-composition adjustments reduce some outliers; live-AI checks of the 11 adjusted events produced 50.0%–82.1% wins over 112 samples per event. `node tests/event-live-playtest.js 16` compares six variants; set `DELVERS_EVENT_VARIANTS=standard` to test current profiles only. These opponents share campaign AI and deck-building mechanics, and automated samples are not proof of human difficulty.

Event rewards support existing decks across both sets, rather than serving as standalone upgrades. For example, Measure the Breach helps aimed attackers, Open the Ledger grants Backstab, and Quench the Fire Bowls protects creatures including dragons. Additional deck and human playtesting is still needed.

Automated checks compare new creature ability profiles and equipment effects with the full catalog, and compare expansion and event card silhouettes with existing art. These checks do not replace visual review or human balance testing.

`tests/second-set.test.js` checks summon abilities and ranked bot replay; `tests/second-set-packs-ui.js` checks separate inventory, legacy migration and pack pools; `tests/set-filter-ui.js` checks both set filters in Collection and Deck.

The season pass has its own main-menu section, with separate reward-ready indicators from Missions.
Each season-pass page has its own themed banner and reward display: Emberheart's flame and Beyond the Broken Wards' fractured gate.
Each pass also awards three exclusive graphic emotes at tiers 25, 50 and 75, in addition to the existing rewards. Previously claimed tiers unlock their emotes automatically.

Purple frames and lettering cost 25 Dust each. The optional sparkle finish costs 600 Dust per copy and is not a random pack drop. Sparkle, foil and holographic cosmetics share one compact Finishes chooser and can be combined; tapping an equipped finish removes it without losing its unlock. Reduced motion leaves the sparkle still.

Player level and its reward track are accessible from Profile. Each non-tutorial battle awards 25 player XP, plus 25 for a win. Every 100 XP gains one level, up to 100; levels 2–100 each grant 10 gold when claimed (990 total). Player XP and claims are permanent, saved with progression and independent of the selected season pass. Legacy XP and reward receipts above level 100 are retained.

## 2.2.42

Battlefield units reserve a separate artwork column beside compact label/value pairs. Stats, names and ability tags no longer cover the sprite; ownership borders and cosmetic finishes remain intact.

Missions now includes 15 permanent **New player missions**, available once to both new and existing saves. Each pays 100 gold (1,500 total), claimed manually. Progress starts with this update; daily/weekly resets never reset these missions. Completing all 15 leaves a permanent completion summary.

The free **Emberheart Oath** season pass has 100 tiers at 100 XP each. Completed non-tutorial battles give 25 XP, wins give another 25 XP, and 18 seasonal missions in Missions award additional XP when claimed. The track contains gold, Arcane Dust, Standard/Veteran/Legendary packs, one sleeve (tier 20), one die (40), one profile picture (60), fearsome Lich art (80) and fearsome Red Dragon art (100). Tier rewards are claimed manually; cosmetics stay unlocked. Unlocked alternate art is selected in the card's Copies & cosmetics dialog and applies to all of that player's copies without granting cards or changing their stats.

Seasons last until the next set, not a calendar deadline. `progression.js` keeps the catalog of previous passes, retaining the Emberheart Oath while Beyond the Broken Wards is current. Players can view and claim any available pass, but only their selected pass earns new progress; switching preserves counters, XP and claim receipts. Claims and choices are included in local/cloud saves, with rollback and an error on failed reward writes. The unreleased build uses online protocol 13.

`tests/progression.test.js` covers rewards, ownership, archived selection and normalization. `tests/progression-ui.js` exercises existing-save migration, all 100 tier claims, failed writes, reloads, starter completion, cosmetic equipment and mobile layouts.

## 2.2.41

Cosmetic frames sit closer to card edges without replacing rarity, playability or ownership borders. Battlefield stat labels and values stay together, while art and class colours remain visible.

Flame Tongue now has a visible blade, Mithril Shirt has a distinct hem, and Ashen Road Escort and Sister Cera have more recognizable silhouettes.

## 2.2.40

Battle d20 notices use each roller's equipped cosmetic die. Shining Gold Sun (600 gold) and Glittering Silver Moon (700 gold) join the permanent Store dice; both include animated emblems that respect reduced motion. Online protocol 10 ensures both players recognize the new designs.

Foil uses one continuous overlay across each card, including its art, and cosmetic lettering keeps its selected colour even on exhausted units.

## 2.2.39

The cosmetics store displays Gold and Arcane Dust and offers permanent card backs for gold: Dragonfire 350, Moonlit Grove 450 and Deep Anvil 500. The Delver back is free. Equipped backs appear on decks and opponents' hands in battle and are shared in online match metadata; hand identities remain hidden in the interface. Green frames cost 25 Dust per card copy, and holographic and foil treatments remain independently combinable in one Finishes section.

Battle now shows deck piles, recent combat in the side panel, an opening-hand draw animation, and queued d20 animations using actual attack, save and magic-resistance rolls. Reduced-motion settings disable movement. Magic resistance blocks hostile damage and control spells on 16–20 (25%); the online protocol is updated so old rules cannot be mixed. Character, creature, spell and item illustrations have additional subject-specific details.

## 2.2.38

Removed the shared paint filter. The first subject-specific redraws give dragons, beasts, undead, weapons, armor, healing spells, and potions more recognizable forms. Other cards still need individual art work.

## 2.2.37

Card illustrations have warm directional pigment shading and subtle painted texture, drawing on the heroic, story-driven fantasy of the 1980s and early 1990s. Individual subjects, transparent battlefield sprites, card readability and mechanics are preserved.

## 2.2.36

Added green lettering (25 Dust) and silver foil (300 Dust) as per-copy cosmetic treatments. Both can also appear on pack cards.

## 2.2.35

Cosmetic purchase confirmation appears directly below the selected treatment and scrolls into view. Previewing remains free and purchases still require confirmation.

## 2.2.34

Seven new gold-unlocked store portraits: Anvil Thane, Mosskeeper, Tide Oracle, Foxblade, Raven Knight, Sun Lion and Crystalheart. There are now 11 store portraits and 10 free portraits. Existing selections, ownership and free avatars are unchanged.

## 2.2.33

Avatar portraits have more distinct silhouettes: a dragon, crowned skeletal lich, wolf-like beast, firebird, veiled moonseer, bearded stormcaller and scaled wyrmkin. The existing Wyrm and Undying options are now labelled Dragon and Lich. Avatar IDs, ownership, prices and saved selections are unchanged.

Android restores immersive system bars and requests fresh WebView insets/layout on resume and window focus, including returning after pressing Home.

## 2.2.32

Cards have individual pixel-art foregrounds: named characters carry distinct equipment and details, monsters have creature-specific silhouettes, and spells and gear depict their effects or items. Battlefield sprites omit the scene background; cosmetic finishes, stats and layouts remain separate.

For future sets, keep `cls` (the existing class/group code) separate from `ct` (creature type). `CLASS` names the five adventurer classes; legacy monster codes in `CL` are visual groups, not additional adventurer classes. Each creature already carries an explicit `ct`, which the battle engine preserves. The first set's broad types and current rules are unchanged; names and artwork do not assign gameplay species or abilities. Future type-driven mechanics should use explicit card metadata rather than infer type from class or art. A future creature's `ct` can differ from `CTYPE[cls]`, which is only the first set's construction default.

`tests/pixel-art.test.js` checks unique deterministic foregrounds and independent class/type preservation. `tests/pixel-art-ui.js` checks distinct rendered pixels and transparent battlefield backgrounds for all cards.

## 2.2.31

Breakdown confirmations identify each card's rarity alongside its name and copy ID.

## 2.2.30

Both players' battlefield units show their pixel artwork beneath the existing stats and indicators. The board keeps its existing size, ownership markers, gear, abilities and cosmetic effects. `tests/battlefield-art-ui.js` checks visible artwork and unit details across landscape sizes.

## 2.2.28

Audio unlock is retried on completed clicks/taps and keyboard input, including when a track is already selected but the audio context is suspended. Returning to the app resumes audio, with rejected audio operations reported to the console. Music and global mute retain their separate settings.

Full cards retain their intended height inside column layouts instead of using their width as their flex height. Wrapped titles have room to grow, and taller-screen deck cards leave enough space for titles, stats and rarity labels without crossing the border. Battlefield cosmetics, abilities, gear and live stats are unchanged.

`tests/music-playback-ui.js` checks real generated audio samples for all five music modes with touch activation restrictions, mute controls and suspend/recovery. `tests/card-text-ui.js` measures painted text against card borders for the entire collection, deck gallery and hand at seven landscape sizes. Battle hand cards show pixel artwork alongside their class band, abilities and stats; `tests/hand-card-art-ui.js` checks these and cosmetic layers across landscape sizes.

## 2.2.27

The deck list no longer repeats every card as a separate slot menu. Each grouped card instead opens Copies & cosmetics directly, with deck-copy choices shown above the treatments; owned copies already in the deck are marked. Purchases, individual copy selections and saved builds remain unchanged. Collection filters share the tools panel's single scroll surface, without overlapping scroll arrows.

`tests/deck-cosmetics-filters-ui.js` covers deck-copy selection and swaps, saved-build restoration, and filter layout and interaction at seven landscape sizes.

## 2.2.26

Story encounter briefings and the dice/avatar opening use compact landscape layouts, keeping Begin, Back and Roll controls visible without scrolling. Story dialogue, difficulty choices, rewards, avatars and PvP ranks remain present. Battlefield foil and holographic finishes cover the inner unit surface and remain visible through translucent stat panels; metallic names keep their opaque backing, while all live stats, ability tags, gear and buff markers remain above the finishes.

`tests/battle-intro-fit-ui.js` checks all 60 Story briefings and battle openings, difficulty states and PvP ranks across seven landscape sizes. `tests/battle-cosmetics-ui.js` compares actual rendered finish pixels at five sizes and three shimmer phases, including real equipped gear and Bless, alongside existing lettering, layer and reduced-motion checks.

## 2.2.25

Every normal battle now starts with an **opposed d20 roll**: each player taps **Roll d20**, highest goes first, and ties reroll automatically. Story, human Ranked, rated bots and friendly matches all use the same rule. Both online players replay the same seeded results; independent, immutable roll acknowledgements cannot collide, change a result or consume gameplay action numbers. Play waits for both rolls, the normal turn timer starts after the second roll, and a player who never rolls forfeits after the opening time limit. Reconnecting restores rolls and the original dice, not a new chance. The second player retains the extra opening card regardless of seat. Guided practice and lessons remain player-first, without an opening roll.

**Store → Custom d20s** sells permanent cosmetic dice for gold only: Emberheart **250**, Deep Anvil **400**, Gloamwood **550**, and Starless Court **800**. Guild Ivory is free. Buying equips the die; switching owned dice is free. Profile links to dice selection. The chosen die is used in Story and every other normal mode, and both online players see each other's choices. No Story dice rewards are granted. Dice ownership and selection survive local reloads and cloud restores; failed saves roll purchases/equips back with an error. Appearances never change roll odds.

Dice have original faceted artwork, a short tumble animation and synthesized rattle/settle effects. Muting suppresses the effects; reduced motion skips tumbling. Background refreshes preserve active dice nodes rather than restarting animations. Battle results dismiss any pending roll screen.

`node tests/dice.test.js` checks 10,000 seeded openings, every face, tied rerolls, seat fairness, second-player cards, ownership, gold purchases and deterministic replay. `node tests/dice-net.test.js` covers concurrent rolls, opponent ownership, reconnects, clocks, network failures and bots using the simulated database. Run `tests/dice-ui.js` with the browser setup below for four-size Store/Story, purchase rollback, real audio/mute, animation/reduced-motion and practice coverage; `tests/online-ui224.js` covers actual manual rolls and custom dice in ranked, friendly and bot matches.

## 2.2.24

First Adventures now contains **130 cards**. Eight additions cover the five player classes and three spells; no monsters, new Legendaries or automatic card grants are added. Existing collections, starter lists, pack prices, rarity/cosmetic rates and reward gates remain unchanged. The ten Legendary names retain their individual pull odds. Pull rates derives rarity counts from the current set, discloses duplicates, and shows the actual probability of at least one specific card rather than its expected copy count. Every pack tier has a collapsible card pool grouped by rarity, including all eight additions.

| Card | Class | Cost | Rarity | Role |
|---|---|---:|---|---|
| Ashen Standard-Bearer | Fighter | 3 | Uncommon | Modest front line with hero healing |
| Lanternbound Adept | Wizard | 2 | Common | Small Warded caster |
| Emberheart Confessor | Cleric | 4 | Rare | Spell-resistant alternative to a healer |
| Vaultstep Infiltrator | Thief | 3 | Uncommon | Sturdier, slower Backstab option |
| Embertrail Archer | Ranger | 3 | Common | Accessible Reach-2 support |
| Lantern Study | Wizard spell | 1 | Common | Cycle one card without gaining hand advantage |
| Hearthward Prayer | Cleric spell | 2 | Uncommon | Creature-only healing |
| Ashen Reprisal | Wizard spell | 4 | Rare | A weaker, cheaper three-target chain |

**Warded** reduces spell damage by one after Saves, never reducing positive damage below one; zero damage stays zero. It does not prevent physical damage, Poison, retaliation or control. Deep Anvil Charm grants it using the existing magic-item slot, and Lanternbound Adept has it naturally. Repeated grants do not stack. Cera now has two health and Regenerate alongside Heal; Nim now has two health and Haste alongside Backstab. Costs and rarities stay unchanged.

Story's book-style **Index** provides nine chapter destinations, saved star totals and the current encounter, with one shared chapter scroll surface. Future chapters remain browsable but their fights stay locked. Enemy decks use twenty faction profiles, with thematic new cards gated by the encounter's existing rarity cap. Health, mana, AI levels and rewards are unchanged. Earlier enemies favour more cheap bodies rather than a stronger midrange curve.

The Haste lesson now requires **summon, move and attack in the same turn**, rather than finishing at summon. It explains each phase, accepts missed attacks, and cannot waste its movement on an irrelevant tile. Battlefield metallic lettering remains intact on an opaque header backing; unchanged name/header nodes survive background renders, and filtered-text compositing is removed from small unit labels. Foil, holographic finishes, ownership markers and exhausted colours remain.

The glossary is the first expandable Guide section, directly below tutorial controls. Guide and card wording distinguish Tough from Warded, describe Backstab's extra Attack damage even on critical hits, and clarify ranged Thorns and Turn Undead's existing magic-resistance bypass. These wording corrections do not change the original cards' combat rules.

`tests/final-set.test.js` compares one and three copies of every new card against all starters in both seats (100 fixed seeds per matchup). Observed starter win-rate changes range from -6.2 to +4.7 percentage points. Cheap-Legend comparisons and early/mid/late campaign comparisons run separately. These are heuristic regression samples, not proof of optimal-play balance.

## Tutorial pack and menu lessons

Winning practice awards **one free Standard pack**, alongside the existing free starter choice. After selecting the starter, the tutorial continues through real pack opening, the full card-results/optional breakdown summary, gold and Arcane Dust, and the Deck UI. The deck lesson requires changing a card quantity and finishing with 20–30 cards; players may restore their original quantities. No currency spending or breakdown is required.

Existing players who already earned their starter receive the missing pack when continuing from the title, without another starter or changes to their deck. The saved `tutorialMenus` reward/progress marker prevents repeat grants on reload, tutorial replay or restore from a current cloud save. Unfinished menu lessons can be resumed from the Hub. Closing during pack opening resumes its saved card summary rather than granting or opening another pack. Save failures roll pack acquisition and reward grants back with a visible error.

Pack and deck guidance is confined to the dedicated tutorial; normal Packs and Deck screens remain free of tutorial banners. Leaving the tutorial preserves unfinished real-lesson progress. Opening the awarded Standard pack normally records its cards for the later lesson, even when opening multiple packs; later ordinary openings remain available. On a completed tutorial replay, the pack lesson uses explicitly labelled example cards, not a real reward: no cards, currency or packs are granted or consumed.

During pack reveals, **Open all** immediately shows every obtained card in the summary; it does not discard cards. The separate Packs-menu **Open all** opens all unopened packs outside the guided free-pack lesson.

Run `tests/tutorial-menus-ui.js` with the local-server/Playwright setup below to cover tutorial rewards, existing-player grants, save failures, resumable real-menu lessons and replay protection. Cloud UI checks also cover delayed sync and restored one-time reward markers.

The creature-ability lesson demonstrates Haste through actual summon-turn movement and an attack. Summoning or selecting alone cannot finish it; an attack that misses still completes the demonstration. `tests/tutorial-abilities-ui.js` covers all four deployment columns, restricted movement, short-screen objective layouts and reward neutrality.

## Card cosmetics & Arcane Dust (development)

Collection, Deck and pack results have **Copies & cosmetics** controls. Each individual copy can combine a metallic frame, metallic title lettering, holographic background and foil shine. Holographic, Gold holographic and Foil shine share the **Finishes** section; backgrounds and foil can still be combined. Previewing is free; a confirmed purchase permanently unlocks the treatment on that copy, and switching unlocked treatments is free. Deck slots and saved builds retain the exact chosen copies. Existing collections migrate to plain copies without changing quantities, gold or decks.

| Treatment | Arcane Dust per copy |
|---|---:|
| Silver, red or blue frame/title lettering | 25 each |
| Gold frame/title lettering | 75 each |
| Foil | 300 |
| Holographic background | 600 |
| Gold holographic background | 1,200 |

Plain spare breakdown keeps at least **three total copies per card name** and pays the existing gold reward plus **5 / 15 / 50 / 150 Arcane Dust** for Common / Uncommon / Rare / Legendary. Purchased-cosmetic copies cannot be broken down, even with their default appearance selected. Pack-only cosmetic spares require a separate confirmation and pay normal gold and rarity Dust plus **6% of their granted treatment's price, rounded down** (1 / 4 / 18 / 36 / 72 bonus Dust for basic colours / gold / foil / holographic / gold holographic). Bulk breakdown never includes cosmetic copies. Purchasing any additional treatment permanently protects an originally pack-granted copy too.

The **end-of-opening summary** shows every card obtained and offers **Review & break down extras**, listing the exact plain spare copies and both rewards before confirmation. It considers every pack in the current opening, including mixed-tier **Open all**, never older collection copies. The guided tutorial retains its separate five-card receipt. Closing the summary keeps remaining cards; obtained-card review and pack-extra breakdown are not shown in the Packs menu. Saved copy ownership and currencies prevent consumed copies paying twice; the persisted latest-pack receipt remains five cards and does not reopen a closed batch.

Every packed card independently has a **0.25% / 0.75% / 1.5%** cosmetic chance in Standard / Veteran / Legendary packs, without changing card-rarity odds. A cosmetic drop unlocks and equips one treatment for free. Basic foil and silver/red/blue treatments are possible even on Common cards in Standard packs. Gold treatments require at least Uncommon, holographic requires Rare or Legendary, and gold holographic requires Legendary. Higher card rarity improves the treatment mix; higher pack tiers weight gold, foil and holographic treatments more heavily. Exact conditional treatment odds are shown under Pull rates.

Finishes use original procedural CSS, not third-party game assets. They appear in menus, pack reveals, full-card previews, battle hands and battlefield units. Gameplay colours always take precedence: playable/blocked cards, blue/red ownership, readiness, targets, changed stats, class bands and rarity indicators keep their original colours. Battle holographic finishes cover the inner card surface at reduced opacity rather than being squeezed into a thin strip, and shimmer keeps its phase across background refreshes. Exhausted unit names retain their muted appearance. All campaign difficulties, human ranked, rated bots and friendly matches support cosmetics. Tutorial lessons and guided practice use plain cards. Reduced-motion settings disable animated shimmer.

Spells and gear show the actual played card front and center for two seconds, identifying who played it and its target. A simple fade replaces the moving/scaling entrance. The latest rapid cast replaces the previous presentation and receives its own lifetime; resizing refits it, and battle results or leaving clear it immediately. It requires no dismissal, never takes focus and never blocks controls. Equipped units show gear markers; select or hold a unit to identify every item and inspect its effects. Larger battle views also show gear names beside the unit name. Run `tests/battle-feedback-ui.js` with the local-server/Playwright setup below.

Battle-hand cards retain their class-coloured identity band even on compact screens, explicitly labelling Creature, Spell, Consumable or Gear alongside class or equipment slot. Single-use magic items are Consumables, not permanent gear. The band remains separate from playable/blocked borders, selection outlines and cosmetic finishes.

Auto-play, campaign AI and ranked bots evaluate draw spells using actual deck and hand space, including the slot freed by casting. They avoid empty-deck/fatal-fatigue draws and save Potion of Speed for useful restored attacks or movement instead of refreshing unused actions. Auto-play and campaign AI reconsider cards after units act, so Speed can grant a genuine extra action that turn. Ranked bots do not randomly end a turn while a useful action remains.

Pack openings have an original Delvers seal, tear effects, rarity-specific halos and particles, and a distinct shimmer celebration and label for cosmetic discoveries. Muting still controls all generated sounds; reduced motion removes animated effects, and Skip stays reachable during every stage. Reveal effects never change the already-granted pack contents or rewards.

Pack cards settle gently into view without a white opening flash or edge-on flip. Background cloud/online updates retain the active reveal instead of restarting its animation. Finishing or skipping opens the card summary with gold/Dust rewards, a separate destructive confirmation, and a keep-cards option. Cosmetics still require individual review.

Cloud saves include Dust, individual-copy identifiers, unlock provenance, equipped treatments, deck choices and the latest pack receipt. Online protocol 8 also isolates the opening-roll rules from older clients, and shares only equipped appearances with match participants. Both players must use a compatible build. No Firebase rules changes are required.

## 2.2.23

Story reopens on the encounter page containing the next uncleared fight, including after reloads, returning from battles and chapter transitions. Manual browsing remains available while reading. Each encounter shows earned stars out of three; the briefing distinguishes cleared, next and locked difficulty tiers. Wins, losses and higher-star replays retain the existing saved progress and one-time rewards.

## 2.2.22

Restores class-coloured Creature/Spell/Gear labels in battle hands, improves cosmetic finish visibility and groups the three finishes together. Played spells and gear briefly appear front and center; equipped units identify their items. Auto-play, campaign AI and ranked bots use draw spells more reliably and save Potion of Speed for useful extra actions.

## 2.2.21

Keeps pack and deck guidance in the dedicated tutorial, leaving the normal screens clean. Tutorial replays use a clearly labelled practice pack with example cards and no rewards after the free pack has been opened.

## 2.2.20

Adds a one-time free Standard pack after tutorial completion, with guided pack-opening, currency and hands-on deck-building sections. Existing tutorial graduates receive the pack if missing, without another starter; saved progress prevents repeat grants and resumes unfinished lessons.

## 2.2.19

Smooths pack reveals without the opening flash or animation restarts. Finishing or skipping shows all obtained cards and confirmed extra-copy breakdown together; the Packs menu no longer retains results or breakdown controls.

## 2.2.18

Adds individual-card cosmetic finishes, Arcane Dust, cosmetic pack drops, protected breakdown rules, and upgraded pack reveals. Finishes preserve gameplay colour cues across menus and battles.

## 2.2.17

Practice is manual-only, without Auto-play. Each practice objective opens automatically only once per fight, even when selecting cards, deselecting units or changing turns returns to an earlier objective. The Objective button still allows manual review; starting a new practice fight resets these reminders.

## 2.2.16

Tutorial lessons and practice objectives are focused pop-ups, replacing the cramped side panel. Confirm an objective to clear the battle screen, and reopen it at any time using the Objective button in battle controls. Completing a guided action opens the next objective automatically.

## 2.2.15

One-time testing reset for signed-in accounts: the updated app replaces pre-reset saves on their next successful cloud sync. Cards, decks, gold, packs, starter-deck ownership, cosmetics, missions, tutorial and campaign progress return to new-game defaults. Google accounts, ranked records, friends and online matches are not reset. Offline-only players are unchanged until signing in.

A separate cloud reset marker prevents repeating the reset on later launches or other updated devices. No Firebase configuration or rules changes are required. Older APKs can still upload pre-reset saves; updated apps reject those saves rather than restoring them or repeating the reset. All test devices should update to 2.2.15.

## 2.2.14

The Android release signing key has been replaced after its previous private key was exposed in the public repository. Existing installs must sync progress to Cloud Save, uninstall the previous app and install this APK; uninstalling removes device-only saves. Future installs can update normally. Release builds now use protected signing secrets; see [CLOUD_SETUP.md](CLOUD_SETUP.md#release-signing-key-migration-2214).

The Windows/Electron desktop wrapper has been discontinued and removed. Android is the supported app.

## Deck builder layout

The Android landscape deck builder separates the card browser and current-deck editor into balanced, independently scrolling panes. Search, sorting and expandable filters stay in the browser pane; deck status, saved builds and copy controls stay in the editor pane. Expanded filters and saved builds have bounded scrolling areas so neither covers the card gallery or deck list. Deck names wrap instead of overlapping copy controls.

## 2.2.13

Profile pictures use dedicated character portraits rather than reused card sprites. Story and cosmetic backgrounds render their location-specific artwork, with a dark battlefield overlay to keep controls readable. The Profile page previews the current Story scene.

Story uses labeled Previous/Next chapter and encounter-page controls, a cleared-encounter progress bar, and a Back to Hub button. Book pages scroll normally without overlay scroll arrows. Existing saves, cosmetic ownership and campaign progress are preserved.

## 2.2.12

Ranked and friendly battle intros stay mounted during network refreshes, preventing the entrance animation from restarting and preserving button focus and scroll position.

Castable hand cards use their green border and background highlight without visible status strips. Unavailable cards retain muted dashed borders, and screen-reader labels retain availability and blocked reasons.

## 2.2.11

Turn changes have a full-width status banner above the battlefield and a brief border highlight, without turn sounds or vibration. The banner stays outside the card and control areas and respects reduced-motion preferences.

The battle header identifies both players by name and avatar, with explicit YOU and FOE labels and a BOT marker for rated bots. Names wrap instead of being truncated.

Both profile panels show larger labelled HP and mana values and remain tappable hero targets. Hand cards use solid green borders and a PLAYABLE label when usable, or dashed borders with a blocked reason (mana, target, deployment space or turn). Combat sounds and attack, hit, healing, spell and summon animations remain available; the visual-only choice applies to turn notifications.

The hand stays anchored across the bottom of the landscape screen, below the battlefield, independently of the profile header and right-side controls.

## 2.2.10

The Deck list keeps category headings and copy controls clear of card names. Deck cards retain rules, rarity and all six creature stats at compact landscape sizes without overlapping text or artwork. Battle-hand cards show the same printed stats as Deck and Collection; battlefield units continue to show live health and movement. Existing saves and progress are unchanged.

## 2.2.9

The Deck screen groups deck status and saved builds above the searchable, sortable, filterable card gallery and current-deck list. Compact landscape layouts keep card controls visible and remove redundant scroll arrows. Existing deck rules, saved builds, collections and progress are preserved.

## 2.2.8

Combat restores a full-width hand along the bottom, with compact readable cards and full details on hold/hover/right-click. The 4×5 battlefield stays above it, with status and controls on the right. Every unit has a persistent YOU (blue solid) or FOE (red dashed) marker that follows ownership across rows and online seat mirroring, independent of class, rarity, readiness or targeting.

Emotes are for active combat only: there is no separate menu destination, Profile section or result-screen emote button. All six base text phrases are included automatically for new and existing saves; optional graphic emotes remain 350 gold each. The Store shows one category at a time: card packs, starter decks, graphic emotes, or avatars/backgrounds. Existing purchases and progress are preserved.

## 2.2.7

Ranked now uses the normal deck rules: 20–30 cards and up to 3 copies of any card, regardless of rarity. Both human matches and rated bots accept these decks. Online opponents must update to this version because older clients enforce the removed restrictions. Existing saved decks and collections are unchanged.

Emotes have their own main-menu collection, previews, Profile access, and direct Store navigation. The battle picker shows full phrases with separate text and graphic groups, scrolling, keyboard focus, and Escape support. All owned emotes are available without equipping; text unlocks remain free and graphic emotes cost 350 gold. Opponent-mute preferences are shared between the menu and battle.

## 2.2.6

The main menu has its own pixel-art night scene of Hallowspire and an original title theme, "Hallowspire Dawn" (other menu screens keep the calm harp loop).

## 2.2.5

Improved gold readout contrast: dark bordered pill and a cool-toned moon in the menu scene instead of a yellow sun.

## 2.2.4

Landscape-only play, a destination hub and chapter-book Story, a shared six-stat card template, original illustrated card sprites and pixel-art scenes. Hold a card or battlefield creature to zoom and read its rules; mouse hover and right-click also work. Eight interactive lessons lead into a practice fight, and single-player defeats offer Retry at the same difficulty.

All 60 Story encounters now connect through discoveries, original text dialogue and victory transitions. Next encounter continues directly to the following briefing; Continue story resumes the next uncleared encounter. Dialogue is text only. Battle emotes include free text phrases and original graphic pixel emotes unlocked for gold in the Store, usable in solo and online matches. Opponent emotes can be muted; fixed-choice messages are limited to one every three seconds.

The battle Log and result-screen Combat log offer chronological, turn-grouped history with You/Foe labels, roll thresholds, actual damage/healing and action filters. Scrolling back suspends live following; Follow latest resumes it. Reviewing does not pause play or the online timer. Up to 2,000 events are retained until leaving the battle, with an explicit notice if older entries are trimmed.

The set now has 122 cards, including eight additions and two low-cost Legendary creatures. Existing cards, starters and saved collections remain intact. Gold rewards and spare-card prices are reduced; packs remain 100 gold and starters 400. Four original procedural battle tracks shuffle without immediate repeats.

Ranked searches prioritize compatible humans, then automatically match a clearly labelled, rated bot after 20 seconds. Six rank tiers use themed legal decks and different strategy strengths. Bot results and leaving count toward rating; bots never get leaderboard accounts. Friend games remain unranked and human-only. Ratings are still experimental and client-authoritative, not server-verified. Online features require acceptance of the updated [privacy policy](PRIVACY.md).

## Build the APK

Requires `aapt`, `apksigner`, `zipalign`, `smali`, `zip`, a JDK, and the Android API 23 `android.jar`:

```
./build-apk.sh
```

Output: `app/build/outputs/apk/debug/app-debug.apk` (debug-signed with a locally generated keystore).

## First Adventures (Set 1, 130 pack cards + 78 event promos)
Creatures, spells, weapons, armour and magic items. Play on a 4×5 grid, use abilities like haste, poison, paralysis and backstab, move with **initiative**, and use **reach** to hit foes from range. Reach the enemy's side to attack their hero.
Download the latest APK from the [android-latest release](../../releases/tag/android-latest).

## World & campaign
Set in **Vaelmark** during the Long Dusk: the Emberheart is failing and the Hollow is leaking in. 60 encounters (40 skirmishes and 20 named bosses) across nine acts, each with a story briefing; read the Lore tab. Packs are 🪙100 each, and you choose how many to buy.

## Android build & Google sign-in (cloud save)

The Android app is a Gradle project built by GitHub Actions (`.github/workflows/android.yml`) and published to the [android-latest release](../../releases/tag/android-latest). Main-branch release builds use the protected signing secrets documented in [CLOUD_SETUP.md](CLOUD_SETUP.md#release-signing-key-migration-2214). Pull requests use a temporary debug key. The legacy `build-apk.sh` also requires the protected release signing environment variables.

Google sign-in uses Android Credential Manager, then Firebase Auth and Firestore over REST, to cross-save progress. See [CLOUD_SETUP.md](CLOUD_SETUP.md). Sign-in is Android-only.

Every app launch opens the original pixel-art Delvers title scene with its own synthesized theme and ember chime. Begin offline or Continue is immediately available, without waiting for the animation. Returning players keep their progress, privacy consent and audio preferences. Google sign-in is optional, and privacy consent is required before online features.

After the title, new players without story progress get a dedicated Learn to play / Skip welcome screen. Tutorial lessons and practice objectives open as focused pop-ups; confirm each objective to clear the board, and reopen it from battle controls whenever needed. Completing or skipping the tutorial keeps it from interrupting later launches; it remains replayable from Guide. Set details appear only on Collection, Deck and Packs.

## Regression checks

Run Node suites with `for f in tests/*.test.js; do node "$f" || exit; done`.
Focused browser checks for this pass are `tests/story-index-ui.js`, `tests/story-progress-ui.js`, `tests/pack-opening-ui.js`, `tests/tutorial-abilities-ui.js`, `tests/battle-cosmetics-ui.js`, `tests/battle-feedback-ui.js` and `tests/set-cohesion-ui.js`. They use the same local-server setup below.
For landscape, zoom, tutorial, save, retry and simulated online UI checks, serve the repository locally with `python3 -m http.server 8765 --bind 127.0.0.1`, then run `tests/ui224.js`, `tests/card-cosmetics-ui.js`, `tests/practice-ui.js`, `tests/cloud-ui224.js`, `tests/campaign-ui224.js` and `tests/online-ui224.js` sequentially with Node. Set `PLAYWRIGHT_MODULE` to an installed Playwright module and `CHROME_BIN` if Chrome is not at `/usr/bin/google-chrome`. Cosmetic checks exercise per-copy purchases, menus, previews, persistence, pack rewards and salvage. Practice checks cover one-time objectives, manual review and replay. Campaign checks play real turns with shortened presentation delays and cosmetic-equipped decks at all difficulties; cloud-reset and online checks use simulated services, not production Firebase. Online checks verify both players' finishes in human ranked, friendly and bot battles.

## Legal & privacy
See [PRIVACY.md](PRIVACY.md) and [LEGAL.md](LEGAL.md) (IP notes, SRD 5.1 attribution).
