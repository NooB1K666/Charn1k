# Phase 34 audit
Fixed: Jack of All Trades initiative (not stacked with Hare-Trigger), first Unarmored Defense, exhaustion max HP and rest order, legacy finesse weapon AC exclusion, companion attack/repair command gates removed.
Tests: five isolated computeDerived assertions with stub dependencies; JS syntax. No browser tests.
Open: class-specific spellcasting source, carrying capacity size/traits, two-weapon hand validation, exhaustion edge cases, full integration.

## Phase 35 (partial)
- Added brass dragon ancestry, external Healing Hands target, manual end of aasimar transformation (10 game rounds, not wall time).
- Carry capacity and full class/feat audit remain open. No browser tests.

## Phase 35b
- Carry capacity: size, powerful build, bear aspect. Four isolated assertions.
- Locked subclass selection no longer writes selectedFeatures before validation. Not browser tested.
- Full class/feat audit remains open.

## Phase 36
Fixed Second Wind, paladin Channel Divinity, unlimited rage activation, effective CHA for Bardic Inspiration, game-clock Divine Intervention, Cosmic Omen uses and fresh d6, rage/concentration cleanup. Removed duplicate intervention card. Isolated resource tests and syntax only. Remaining: generic rage counter, optional ranger features, game clock manual advancement, old intervention cooldown migration, full subclass and browser tests.

## Phase 36.2
Fixed Land recovery total budget (individual slots still 1–5), confirmation validation, Star Archer scaling, Spirit Shield level and dice, Divine Fury and Radiance of Dawn modifiers, Emissary of Peace action type. Existing 142 assertions and JS syntax passed; new handlers not browser tested. Full subclass coverage remains open.

## Phase 36.3
- Bard flourishes: optional free d6 at bard 14; roll inspiration dice for flourishes, Cutting Words, Peerless Skill, Unsettling Words. Combat Inspiration informational, no second spend.
- Mercy poison without save; Thief climbing/jump description corrected. Expanded subclass handler lookup.
- Static syntax and existing isolated tests only; new UI flows not browser-tested.

## Phase 36.4
Corrected four invocation descriptions against PHB pp. 110–111, filtered existing invocation options by current warlock level, pact and Eldritch Blast known ID; preserved legacy selections. Replaced duplicate frightening maneuver option with Evasive Footwork. 17 isolated invocation assertions plus 142 existing assertions; no browser test. Full invocation catalog, maneuver execution, metamagic, artificer and feats remain open.

## Phase 36.5
PHB pp. 72–74, 101–102: superiority pool and die scaling, manual maneuver roll and DC, selected PHB metamagic point expenditure, Flexible Casting removes extra circle gate and tracker action lock. Relentless is manual on initiative. Feat pools, TCE metamagic, pact slot conversion, stale selections and browser integration remain untested or incomplete. 35 new isolated assertions, 159 previous assertions passed.

## Phase 36.6
Feat choices for Martial Adept and Metamagic Adept; separate restricted metamagic points spent first; TCE Seeking and Transmuted Spell costs; active choices filtered by current level. Existing 194 assertions and 6 new assertions passed. No browser test. Imported missing feat pools, artificer specializations and full feat audit remain open.

## Phase 36.7
- Flash of Genius: actual INT modifier, minimum one use only; no reaction gate; remove resource below level 7.
- Correct infusion known/active counts in combat summary.
- 200 existing assertions passed; browser and specialist audit pending.

## Phase 36.8
Tasha pp. 16–18: cannon detonation 3d8 and half cover guidance, steel defender saves and skills. Existing cards require recreation; browser tests not run.

## Phase 36.9–36.10
Includes prior unbundled 36.9 changes. TCE pp. 14–15: elixir inventory, paid chosen effect using ordinary slots, consumption rolls and temporary HP, expiry on long rest; Soul of Artifice bonus to ability saves for existing attuned items. Free elixirs still manually generated from daily pool; pact slots, death saves, infusion sacrifice, stored spell UI and armor models pending. 200 prior assertions and 8 new isolated assertions; no browser test.

## Phase 36.11
Death saves include Soul of Artifice bonus; manual own-infusion sacrifice at 0 HP. Timing and instant death are adjudicated at table. Browser not tested. Armor and spell storing deferred.

## Phase 36.12
Сохранение модели бронника, карточки оружия, выбор характеристики, ручной дополнительный к6. Защитное поле только для Стража. Скорость, скрытность, инфузии и хранение заклинаний пока не автоматизированы. Пять новых изолированных проверок.

## Phase 36.13
Infiltrator walking speed +5 before penalties; equipped armor assumed arcane for Armorer; Strength requirement ignored; stealth advantage and armor disadvantage combined in roll modal. Perfected Armor descriptive only. No browser tests.

Phase 36.14: ресурс Идеальной брони Стража, БМ/долгий отдых, Сл Силы; компоненты инфузий и хранение заклинаний отложены. 3 новых изолированных проверки.

## Phase 36.15
Исправлены идентификаторы целей и применение инфузий после отдыха. Компоненты брони и дополнительные лимиты пока не реализованы. 231 изолированная проверка; браузер не проверен.

## Phase 36.16
Virtual armor components, expanded capacity and shield compatibility. Enhanced weapon bonus applied to integrated weapon. Stored spells and other component effects remain open; browser tests not run.

Phase 36.17: stored spell item, long-rest configuration, persistent charges, manual effect and concentration. Target classification heuristic; browser untested.


### Phase 36.18
Native Charn1k snapshot embedded in LSS export; restored on import with new character ID, preserving inventory IDs and resources. Fixed duplicate first character on bulk import. Tightened stored spell target filter. LSS third-party compatibility and full browser workflow not verified.

## Phase 37.1
Fixed spell limit crash for two feats, inactive caster counting, negative slot usage and stale pact slots. Seven regression assertions. Browser not tested.
Phase 37.3: unified spell addition, source metadata, class circle checks and bard exceptions. Legacy ambiguous sources and preparation limits require further work.

Phase 37.4: per-class preparation check; unambiguous legacy source inference; warlock ordinary spell cap 5. Ambiguous legacy sources require manual resolution (UI pending).

## 37.5
Fixed Magical Secrets cantrip accounting, class circle guards, and legacy source selection during preparation. Added 8 extracted-source unit assertions. Browser and external LSS not tested.

Phase 37.6: Mystic Arcanum selection and casting, separate long-rest pool. Browser not tested.

Phase 37.7: automatic prepared spells for five cleric domains and three paladin oaths; six regression assertions. Other subclasses pending.

Phase 37.8: 11 additional subclass spell tables; 4 catalog entries; 10 regression assertions. Land circle and bonus cantrips remain pending.

Phase 37.9: Land terrain spell tables and default Aberrant Mind spells; replacement and innate resources pending.

Phase 37.10: configurable innate spell pools, short/long rest reset, six regression checks. Item spells excluded.

## 37.11
Explicit cast source selection; independent innate pools; item charge automation pending. 20 test files passed.

Phase 37.12: optional material component confirmation, default enabled; manual tabletop verification, no inventory deduction.

Phase 37.13: item-source charge debit, manual cost confirmation; existing recharge controls retained.

### 37.14
Automatic racial spell grants for PHB tiefling, drow, forest gnome and VGM aasimar; independent long-rest pools and racial casting ability. Other racial variants pending.

## Phase 37.15
Extended legacy racial magic: genasi, firbolg, yuan-ti, gith, duergar. Firbolg short-rest reset. Legacy variants only; spell-specific target restrictions remain manual.

Phase 37.16: Clockwork Soul bonus spells and manual same-level school-filtered sorcerer replacements. Browser and catalog completeness not verified.

Phase 37.17: concentration tabletop outcome or digital roll; invalidate stale outcomes on damage changes; clear on zero HP and polymorph failure.

Phase 37.18: class ritual casting, selected healing formulas and magic missile scaling. Ritual feat and pact book not covered; browser testing pending.

### Phase 37.19
Separate ritual books for Ritual Caster and Book of Ancient Secrets; class and level filters, first two rituals level 1, independent casting. 27 test files passed. Browser and sync round-trip not tested.

## 37.20
Prayer of Healing and Heal scaling; suppress misleading damage rolls for non-damage effects (manual resolution). Native export/import ritual books regression. Browser/cloud sync not verified.

## 37.21
Separate beam attacks for Eldritch Blast and Scorching Ray; manual damage and hit/critical/miss, one cast resource. Browser and full catalog audit pending.

## 37.22
Cantrip tier formulas, total character level, conditional Toll the Dead dice, shared area damage guidance. Weapon cantrips remain manual. Browser and full catalog not verified.

## Phase 37.23
Regression: 29 test files passed. Clamp stale item charge balance before debit; reject invalid charge maxima and fractional balances. Unknown cantrips retain catalog formula rather than guessed scaling. Six new assertions. Browser, live cloud sync and full catalog verification remain pending.

Phase 37.24: fixed undefined char in combat magic ritual button and empty-state navigation; added modal rendering regression.

## Phase 38.1
Infusion transfer capacity, pending conflicts, focus target validation.

## 38.2
Attunement limits 3/4/5/6; explicit catalog class alternatives, artificer 14 exemption, duplicate guard, dynamic counter. Complex prerequisites and tabletop timing remain manual. 32 test files passed.

### 38.3
Passive item effects for selected catalog IDs: AC, saves, checks, ability floors, cold resistance and poison immunity. Derived only; base stats unchanged. CON maximum HP adjustment and remaining catalog effects not implemented. Browser untested.

### 38.4a — Constitution item HP
Derived maximum HP includes item Constitution modifier delta per completed level, before penalties and exhaustion. Base HP unchanged; current HP clamped on render, no automatic healing. Active item abilities not yet implemented.

## 38.4b
Healing potion combat controls, manual/digital rolls, external target, consumption, blocked healing. Generic catalog potion requires strength selection. Browser not tested.

Phase 38.4c: Ring of the Ram and Ring of Regeneration, equipped/attuned gating, charge debit, manual tabletop timing. 36 test files passed. Browser not tested.

### Phase 38.5a
Charge capacity parsing, explicit dawn timing, normalized current charges and integer adjustments. 37 test files passed. Unknown capacity remains manual; browser not tested.

## 38.5b
Explicit charge/circle options for seven catalog items (IDs 739, 767, 769, 737, 795, 820, 821); fixed DC 15 for applicable wands. Last-charge warning for explicit d20 rules; manual consequences. Other items remain manual. 38 test files passed; browser not tested.

Phase 38.5c: manual dawn recharge roll, validated against formula, capped at maximum. Browser not tested.

### 38.6a
Unified infusion bonuses; only enhanced defense, weapon and focus scale at artificer 10. Focus must be equipped. 40 test files passed; browser not tested.

### 38.6b
Active infusion charges, concentration rescue, resistance selection and ordinary slot recovery. Dawn is manual; attunement for infused items may require inventory configuration. Pact slots and browser testing pending.

## Phase 38.6c
Global explicit dawn event, independent of rest and elapsed time; manual or digital recharge for recognized item formulas and active infusions, resets dawn summon uses. Infused item attunement controls added for listed infusion types. Browser testing pending; unknown formulas manual.

### 38.13
Seven replicated passive items use existing derived calculations with attunement; spell-refueling ring supports pact slots through level 3. Other replicas remain manual. Browser untested.

### 38.14
Six replica spell sources; attunement and infusion-local charges, dawn recharge. Browser untested; target restrictions manual.

### 38.15 regression
Replica inventory charge counter and manual adjustment; shared debit balance normalization; dawn skips duplicate ordinary charge pool and zero-quantity replicas. 45 test files passed. Full catalog and interactive browser verification pending.

## Phase 39.1
Corrected upcast summon counts for animals, woodland beings and minor elementals; added conjure elemental configuration; reject stale spell picker context. 46 test files passed. Mixed groups and browser verification pending.

## Phase 39.2a
Summon cards: manual temporary HP replacement, damage absorbs temporary HP first, healing capped, integer validation, steel defender revival restriction retained. Browser untested.

### Phase 39.2b
Summon saves from statblock metadata or ability modifier; separate optional damage rolls for explicitly typed dice. 48 test files passed. Browser not tested; conditional damage and special actions remain manual.

### 39.3
Spell summon duration 60 game minutes for supported spells; elemental/fey loss of concentration retains uncontrolled creature until expiry. Existing saves without expiry remain manual. 49 test files passed; browser not tested.

## Phase 39.4a
Wildfire HP corrected to 5 + 5 × druid level; structured companion saving throws; unlimited Wild Shape at level 20; homunculus removed when infusion ends. 50 test files passed. Browser and remaining companion mechanics pending.

### Phase 39.4b
Preserve temporary HP during companion stat refresh; distinguish steel repair and protector temporary HP from damage rolls; dedicated protector roll. 51 test files passed. Browser untested; familiar lifecycle remains pending.

## 39.4c
Familiar dismissal and return, zero HP healing guard, replacement on new spell. Legacy tracker and browser checks pending.

## 39.4d
Chain invocation guidance and selection; manual steel defender replacement after long rest. No automatic invocation healing/DC or legacy tracker verification.

## 39.5a
Wild Shape duration in game minutes, expiry, Moon-only healing guard, stale animation guard and integer HP input. 54 test files passed. Mental stats, form defenses and browser verification pending.

### 39.5b
Form card mental scores, form saves and typed damage defenses. Existing 54 test files pass; skills, conditional defenses and browser verification remain pending.

### 39.5c — навыки формы
Добавлены 18 проверок навыков формы, сохранение владения и компетентности дикого облика, бонусы бестиария, отдельный расчёт превращения. 55 файлов тестов. Условные защиты и браузерная проверка остаются открытыми.

### 39.6a
Polymorph expires after 60 game minutes; previous concentration cleared on activation; rage resistance excluded during polymorph. Silver/adamantine conditional defenses require manual adjudication. Browser untested.

### 39.6b
Temporary HP absorbs damage before form HP; overflow reaches original HP; concentration zero-HP check respects active form. Browser and legacy tracker unverified.

### 39.7
Unified legacy summon cards with combat cards; guard inactive summon effects; Wild Shape feature adjudication guidance. 58 test files pass. Conditional features remain manual; no full browser interaction regression.

## Phase 40.1
Combat section shortcuts, explicit positive integer HP input, active-form healing, turn header simplified. 59 Node test files passed. Browser interaction not verified.

## Phase 40.2
Miss closes attack dialog directly; natural 1 guarded in handler; closing clears pending attack. 60 test files passed. Browser untested.

### 40.3 — Атаки заклинаниями
Натуральные 1/20, защита от повторного разрешения, скрыт преждевременный переброс урона. 61 файл тестов. Браузер не проверен.

### 40.4
Shared class action handler no longer enforces tracker turn economy; Action Surge spends its actual class resource without requiring tracker; slot picker no longer pre-spends bonus action. 62 test files passed. Other tracker-specific guards remain. Browser untested.

### 40.5–40.6
Removed tracker bonus/reaction and owner-turn guards for rage, opportunity attacks and spell objects; Mending button states one minute and no redundant confirmation. Mobile combat navigation scrolls horizontally, HP controls wrap and have 44px minimum height. 63 Node test files passed; browser not verified. Other confirmations retained where consequential.

### 40.7 — Regression
Legacy action and reaction handlers no longer reject repeated use based on turn counters. Incapacitation and resource checks retained. 64 Node test files passed; JS syntax passed. Chromium navigation blocked by environment policy (ERR_BLOCKED_BY_ADMINISTRATOR); visual and end-to-end testing deferred.

## Mobile navigation
Responsive drawer below 768px; desktop unchanged; existing export handlers reused.
