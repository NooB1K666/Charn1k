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

## Phase 41.1
Local previous-state backup, validated fallback and visible storage errors. 65 test files passed. Cloud conflict handling pending.

## Phase 42.1
Baseline: 65 test files passed. Fixed LSS text inventory quantity and attunement parsing; 66 test files passed. External LSS interoperability and PDF visual checks pending.

## Phase 42.2
Armor and shield selection excludes bag/belt and zero quantity; explicit armor type takes precedence. 67 test files passed; JS syntax checked. Full rules and browser audit pending.

### 42.3 LSS
Separate wizard prepared spells from spellbook on export; preserve prepared list on import. 68 test files passed. External LSS interoperability not tested.

## 42.4 PDF
Use derived ability scores, saves and speed; use actual pact slot specification; correct grid width. Browser print not verified.

## Phase 42.2 extended (revision 5)
Reviewed derived AC, saves, skills, passive checks, initiative, speed, capacity and spell limit code. Added barbarian Fast Movement and monk Unarmored Movement, excluding incompatible armor/shields; zero-quantity melee weapons excluded from Dual Wielder AC. 70 test files pass. Some legacy tests copy code rather than execute production functions; full rule/catalog and browser verification remain open.

## 42.6 — derived rules audit
Fixed zero-quantity inventory weight and focus eligibility; added Gloom Stalker and Swashbuckler initiative modifiers. Live computeDerived test with mocked dependencies checks skills, expertise, Jack of All Trades, saves, passive perception, initiative and capacity. PHB p.176 checked for capacity; full rules and browser audit remain open. 71 test files passed.

## Phase 42.2 continued (revision 7)
Reopened revision 6 archive; reviewed PHB-2014 sections Champion (p.72), Diamond Soul (p.79), Aura of Protection (p.85), Multiclass Proficiencies (p.164), damage and death saves (p.197). Implemented:
- Correct armor/weapon/tool multiclass grants for the twelve PHB classes and artificer; retain subclass and explicit manual grants. Secondary classes no longer receive the primary class's planned subclass. Automatic extra multiclass skill selection and historical manual entries still need review.
- Preserve sorcery-created slots on slot recalculation; clear them if Font of Magic removed. Spell summary does not give level-one paladin/ranger Spellcasting and recognizes Eldritch Knight/Arcane Trickster.
- Champion half PB (rounded up) for unproficient physical skills and initiative, without stacking Bard Jack of All Trades. Monk Diamond Soul and conscious paladin's own Aura of Protection in derived saves. Passive checks lose 5 under unconditional exhaustion/poisoned disadvantage. External auras and conditional checks remain tabletop/manual.
- Death save bonuses include passive saving throw items and Diamond Soul; stale zero-quantity artificer attunements no longer count. Stable state resets both counters; digital rolling guarded against already stable/dead characters. Massive damage and optional critical damage at zero HP handled. Special death-prevention features and manual overrides remain tabletop decisions.
- Damage type itself no longer auto-enables house-rule additional saves/debuffs; checkbox retained as opt-in. Nonmagical-only resistance no longer applies to magical physical damage; resistance and vulnerability applied in order. Digital concentration saves use exhaustion disadvantage and War Caster advantage cancellation; tabletop outcomes unchanged.
- Dragonborn ancestry resistance and breath share the same ancestry data; red/gold breath Dexterity save, brass line. Unselected ancestry no longer assumes fire. Legacy PHB dragonborn only; other source variants need separate review.
- Divine Smite accepts all spell slot circles and Pact Magic, respects dice cap, optional critical and improved smite. Improved Divine Smite separately available without a slot.
- 72/72 Node test files passed; live functions exercised in new rules4207.js with mocked dependencies; inline JavaScript syntax checked. No browser or external LSS verification, no visual PDF verification. Audit remains open: full catalog, class/subclass coverage, source variants, generic ability checks and interactions, resource edge cases, and performance/end-to-end checks not certified. No changes to mobile navigation or persistence/sync; no deployment.

## Phase 42.2 / 42.5 continued (revision 8)
- Consolidated three Arcane Recovery implementations into one; wizard level 1 supported, readiness after short rest and class resource synchronized, validates each selected circle and count, no repeated use or 6th+ slots. PHB wizard recovery (p.115 in supplied Russian PDF) and sorcerer Font of Magic (p.101) checked by extracted text. Long rest/day distinction remains a tabletop simplification.
- Sorcerer may convert Pact Magic slots with their actual circle; ordinary slots unaffected, sorcery cap enforced, created slot circles removed via slot recalculation on long rest. Existing behavior requiring enough room for the entire converted slot is retained.
- Combat objects and Tasha spirits use saved cast-specific attack/DC/ability modifier rather than the last class's default. Prevent duplicate creation per cast and creation after concentration has ended. Animated object counts must be positive integers within size-weighted spell limits. Mixed sizes and conditional creature traits not fully automated.
- Raw ability checks include Bard Jack of All Trades or Champion Remarkable Athlete (no stacking); initiative accounts for Feral Instinct and attuned Helm of Awareness, exhaustion, poison and armor proficiency; advantage/disadvantage cancel. Conditional tabletop sources still manual.
- Attunement enforced for enhanced arcane focus, repulsion shield, radiant weapon and repeating shot bonuses; active infusions in bag/belt excluded. Other item and infusion-specific interactions still need review.
- Added live recovery4208.js and full-script app4208.js. The latter executes the production script and real class/race/bestiary payloads in Node VM with a stub DOM and isolated in-memory storage, renders 30 route/tab combinations, and exercises short/long rest and multiclass resource flows. Not a real browser, no visual, network, account or device checks. Chromium file navigation again blocked (ERR_BLOCKED_BY_ADMINISTRATOR). No cloud/mobile/persistence edits.
- 74 Node test files passed and inline JS syntax checked. Still not a final release: full rule/catalog audit, external LSS interoperability, visual PDF, performance and real browser end-to-end testing incomplete.

## Phase 42.2 / 42.5 / 42.6 continued (revision 9)
- Removed stale managed class resource pools when levels/subclass are lost; unrelated custom/feat resources are retained. Synchronize resources before short/long rest and clamp Pact Magic spent slots after level rollback. Validate Circle of Land recovery against actual class/subclass rather than saved ready flag. Non-artificers no longer run an unnecessary derived-stat calculation during artificer resource synchronization.
- Optional TCE Favored Foe (Предпочтительный противник, labelled Избранный враг in existing UI): correct 1d4/1d6/1d8 at ranger levels 1/6/14, marking can occur on any damaging attack hit; separate mark-only vs own-turn damage button. First damaging hit on own turn is a manual tabletop decision, not enforced by combat tracker. Ends concentration after one in-game minute when game clock advances. Checked supplied TCE Russian PDF section «Предпочтительный противник».
- Validate actual cast sources: no class-slot casting of unprepared wizard/cleric/druid/paladin/artificer spells; known-only casters can cast known spells; class/race/item sources and automatic subclass spells remain distinct. Reject stale records from a removed class or excessive spell circle. Wizard ritual casting from book remains possible without preparation, and rituals respect class spell circle; Bard Magical Secrets and Cleric domain spells verified. Item spell eligibility excludes zero quantity, bag/belt and requires attunement where the item/catalogue requires it. Legacy manual free-cast setting retained; nonstandard custom class/feat/scroll cases still require separate review. No blanket certification of all item spell grant text or spell school selection restrictions.
- Magic tab resolves item-granted spells once per render, including newly registered embedded spell definitions, and reuses spell lookup map, innate set and auto-prepared map. The UI known/prepared counter excludes automatic and item-only spells and extra Lore secrets; item-only cantrips excluded from displayed limit. A synthetic full-script VM scenario with 100 known wizard spells and one equipped item counted 307 calls to getItemGrantedSpellIds in revision 8 vs 1 in revision 9, with identical generated markup length (275470 characters). Operation count only, not a browser latency claim. No persistence or mobile changes.
- Added matrix4209.js and cast4209.js. Actual production script executed with real catalogues in Node VM, stub DOM and isolated storage. 300 class/level combinations (13 base classes plus two caster subclasses) verify major resource pools, proficiency, slots and spell circle; 3990 legal two-class level splits across representative progression types verify ordinary and Pact Magic slot totals. Rollback/short and long rest/mark expiry and actual cast handler debit checks passed; ritual and item source cases verified. 76/76 Node test files passed; JS syntax checked.
- Remaining: full per-subclass/per-feat/per-item and spell catalog audit, remaining conditional/variant mechanics (manual tabletop decisions), external LSS compatibility, visual PDF, actual browser/device interactions and end-to-end performance. Not a final release. No changes to sync, storage implementation, mobile menu or GitHub.

## Phase 42.2 / 42.5 continued (revision 10)
- Base Constitution modifier changes from ASI and newly configured feat choices adjust maximum HP retroactively for levels whose HP is already applied; pending HP levels use the new modifier when resolved. Verified PHB 2014 Russian PDF section «Хиты» under Constitution. Current HP is clamped, not automatically healed by a Constitution increase. Tough counts applied levels only, its pending-level bonus is included when rolling/choosing level HP, duplicate add/remove calls are ignored, and rollback includes Tough and racial per-level HP in the existing average-HP approximation. Exact historical rolled HP and feat provenance on old imports remain unavailable.
- ASI submission checks an actual pending entry and valid ability choices/cap, consumes only one matching entry (legacy pending identifiers are class-level numbers, not unique class IDs). Feat submission verifies prerequisites and prevents duplicate application; recorded new ability grants can be reversed on removal. Fighting Initiate can qualify via one individual martial weapon proficiency; spellcasting prerequisite recognizes actual spellcasting progression, including Eldritch Knight and Arcane Trickster. Known/manual spell records are still accepted for legacy/custom characters. Existing feats' proficiency grants and old untracked stat adjustments cannot reliably be reversed; repeatable Elemental Adept still lacks independent element selection and is limited to one application in this checkpoint (Magic Initiate is not repeatable under 2014 rules). Do not treat this as full feat automation.
- Defense fighting style only applies if its class/level/subclass or feat source is currently available; no duplicate Defense bonus. Natural AC formulas are alternatives to armor calculations, never stacked; lizardfolk/loxodon may use their natural formula when it is higher than worn armor, and unarmored tortle may use an alternative eligible formula if higher. Race rules beyond PHB not exhaustively source-checked in this revision.
- Both Moon druid healing entry points now route to the same actual form-HP handler, reject use outside Wild Shape, accept ordinary and Pact Magic slots (actual pact circle), clamp to form maximum and commit before animation. This is not a spell cast. Legacy callback remains a forwarding handler; no tracker target/action enforcement introduced.
- Added feats4210.js running actual full production script with loaded catalogs in Node VM; asserts duplicate feat/ASI prevention, pending level Tough, retroactive Constitution maximum, natural armor, stale Defense, and actual ordinary/pact healing debit and HP. All 77 Node test files passed; inline JavaScript syntax checked. No browser, external LSS or visual PDF verification. No modification to mobile menu, storage or sync implementation; no deployment. Full per-feat/subclass/item/spell audit is not certified.

## Phase 42.2 / 42.5 continued (revision 11)
- PHB 2014 Russian PDF, «Стихийный адепт»: repeatable Elemental Adept tracks distinct selected damage types, no duplicate selection or ASI debit until successful confirmation. Legacy feat without an element can be configured once without another ASI. Removing a single choice preserves other selections. Actual single-type direct spell damage, critical attack damage, reroll and Scorching Ray digital dice treat 1 as 2 for selected damage types only; resistance reminder distinguishes resistance from immunity. Target resistance adjudication remains tabletop/manual, mixed/ambiguous type damage and ongoing effects are not comprehensively automated. Legacy LSS format does not have a verified mapping for elemental selections.
- Validate new feat skill, expertise, language, tool, weapon and fighting style choices before applying configurable grants. Expertise requires proficiency (including the newly chosen skill); duplicate multi-choice languages/weapons rejected. New proficiency grants recorded for removal, preserving entries present before configuration. Unfinished new configuration can be reopened. Legacy untracked grants and subsequent grants from another source that share the same manual entry still cannot reliably be reconstructed; no destructive historical migration. Duplicate class style check uses existing selected style records.
- PHB 2014 «Путь тотемного воина», «Медведь»: active valid level-3 bear totem grants resistance to all supported damage types except psychic, and stale rage after loss of barbarian class no longer grants resistance. Level-6 bear carry bonus requires totem subclass. Heavy armor interaction and manual tabletop exceptions remain outside these tests. EEPC (2015) air genasi has no innate lightning resistance; erroneous hardcoded grant removed. Custom explicit defenses unchanged.
- Catalog item text: attuned Stone of Good Luck grants +1 to saves and ability checks while possessed (including bag/belt); zero quantity and lack of attunement rejected. Worn Periapt of Proof against Poison adds poison damage and poisoned condition immunity; no benefit in bag. No broad item catalog certification.
- New full production script VM tests feats4211.js and defenses4211.js check selection, ASI debit, legacy configuration, direct spell damage, atomic configurable proficiency grants, removal, bear rage, air genasi and carried/worn item distinctions. Updated extracted combat4003.js test to load actual added damage helper. All 79 Node test files passed; JS syntax checked. Still no real browser, external LSS or visual PDF verification. No modification to mobile menu, storage or synchronization; no deployment. Phase 42 remains open.

## Phase 42.2 / 42.3 / 42.5 continued (revision 12)
- Spell-summon picker and confirmation now share the same type/name/CR predicate. Standard Find Familiar uses the PHB 2014 list with existing catalog aliases; unspecified CR is not treated as CR 0. Pact of the Chain extra forms remain available through the existing class companion interface. Find Steed and Find Greater Steed no longer leave multiple spell-created mounts simultaneously. Other DM-approved forms remain available via manual summon. Spirit type selection and steed Intelligence/languages are still manual.
- PHB 2014 Russian text, «Восставший труп» (pp.217–218), «Поиск фамильяра»/«Поиск скакуна» (p.260), «Сотворение нежити» (p.279): Animate Dead allows one new creature plus two per slot circle above third; Create Undead allows up to 3/4/5/6 ghouls at circles 6/7/8/9, up to 2/3 ghasts or wights at 8/9, up to 2 mummies at 9. New creation supports a selectable positive integer count within the limit. No automated corpse/material consumption per corpse, mixed groups, nighttime enforcement or renewal/24h command expiration; these remain tabletop decisions. Invalid count or form does not mark the cast as consumed for summon creation. Reject stale cast picker even when another cast has the same spell ID; close clears pending summon picker. Item summon verifies active character and integral count; no broad certification of all item summons.
- Replicated spell item eligibility rejects bag/belt placement, ordinary item recharge on rest skips zero quantity and separately managed infused replicas. Dawn still explicit. Item-specific charge rules remain partially implemented.
- LSS outer document: zero-quantity inventory excluded from equipment, weapon and attunement projections (native backup remains lossless); imported equipment links to catalog only on unique normalized exact name, retaining equipped status and known weight/armor/description. Attunement requirement is separate from actual imported attunement. Unknown/ambiguous names retained as manual rows. LSS pooled hit dice for classes with the same die size are distributed in class order, preserving total remaining dice, rather than counting a shared pool multiple times. External format has no confirmed per-class dice history; distribution is an explicit deterministic approximation. Unspecified item charges use the standard newly added item's default, not a reconstruction of actual charges. No actual external LSS client interoperability verified.
- New full production script VM tests summon4212.js and lss4212.js exercise the real catalogs, actual summon handler, quantity/CR restrictions, stale context, replicated-item eligibility and LSS outer document import after removing the native backup. Adjusted charges3807.js extracted test dependency stub for the production recharge change. 81/81 Node test files passed; inline JavaScript syntax checked. No browser/device or visual PDF verification. No change to mobile navigation or storage/sync implementation; no deployment. Phase 42 remains open.

## Phase 42.2 / 42.4 / 42.5 / 42.6 continued (revision 13)
- Hit Dice spending and healing now commit and save through the existing render path before animation, so closing the animation cannot cancel a completed roll. Positive HP clears death save counters/stabilization. The existing choice of class hit die is retained; conditional modifiers and eligibility for resting remain tabletop decisions.
- Attunement UI and new attunement operations count unique, currently owned positive-quantity inventory IDs. Stale IDs and duplicates no longer prevent a new valid attunement; a successful new attunement discards stale IDs. Empty item cannot be newly attuned; a valid cap is still enforced. No mass migration of old records or forced automatic un-attunement on level loss. Ordinary charge spend and direct dawn recharge reject zero-quantity items; separate replica charge pool cannot be recharged through direct ordinary dawn action.
- Long rest heals to final effective HP after pending artificer infusions, rather than calculating full HP before infusion application. Existing manual dawn button remains independent. Infusion eligibility excludes zero quantity; Armorer armor components are derived only from equipped positive-quantity armor outside bag/belt. Other conditional equipment/infusion effects are not comprehensively audited.
- PDF print handler now uses derived proficiencies/skill flags, resolves feat IDs to catalog names and descriptions, includes automatic subclass spells, innate/extra magic, active item spells, eligible arcanum and ritual book selections with source/status labels. Also emits an additional companion/mount section (when nonempty) with available stats and actions; text escaped. Existing sheet layout retained. The print modal's layout options remain legacy (not separately implemented by this handler). No actual PDF pagination or browser print verification in this revision.
- Passive item lookup uses a per-call first-match map for inventories of 16+ entries, avoiding repeated linear searches while preserving precedence; small inventories retain the original lookup. No global mutable cache. Synthetic instrumented scenario, 32 items with matching ID at end of 2,000-entry catalog: 64,000 catalog ID reads for original lookup loop vs 4,032 for the indexed passive-item function (including record spread). This is an operation-count comparison, not device performance measurement.
- Added rest4213.js and pdf4213.js using full production script and real class/race/bestiary payloads in Node VM with stub DOM, storage and timers. 83/83 Node test files passed, inline JavaScript syntax checked. Actual browser/device, visual PDF pagination, external LSS interoperability and full catalog/subclass audit remain unverified. No changes to mobile navigation or storage/synchronization implementation; no deployment. Phase 42 remains open.

## Phase 42.2 / 42.5 continued (revision 14)
- Digital death saves commit the outcome before animation; closing the modal cannot cancel a completed result. Exhaustion level 3+ rolls two d20 and uses the lower. Natural 1/20 and stabilization verified. External advantage, conditional bonuses and special revival remain tabletop decisions.
- Active subclass cards require their class's subclass unlock level; stale subclass labels after rollback do not unlock these actions. Generic subclass attack picker and confirmation exclude zero-quantity or stored weapons, and Frenzy excludes explicitly ranged weapons. Generic feature-specific weapon bonuses, custom weapons and conditional attack modifiers are not exhaustively audited.
- XGE Russian PDF, Path of the Storm Herald (p.14): corrected Desert aura description (all other creatures in aura) and damage thresholds 3/4/5/6 at levels 5/10/15/20. Other terrain choices remain outside this correction.
- Beast barbarian bite, claws and tail use natural weapon attack with Strength, proficiency and rage damage rather than an inventory weapon. Tail's defensive reaction is separate. Form choice, bite healing eligibility, extra attacks and duration are tabletop decisions; no forced target or action tracking. Starry Archer uses a ranged spell attack based on druid Wisdom and proficiency, radiant damage scaling at level 10. Critical dice expansion supports Cyrillic к and implicit single dice.
- TCE Russian PDF, Circle of Stars (pp.38–39): Starry Form spends a Wild Shape use only on valid constellation confirmation; stale, canceled and duplicate selections rejected. New forms expire when tracked game time advances 10 minutes; old imported forms without game-time start remain manual. Other termination conditions, Dragon roll floor, Chalice healing, level-10 switching, level-14 resistances and full Cosmic Omen handling not certified. Monk Wholeness of Body now actually heals up to 3 x monk level, once per long rest, respecting existing no-healing effect and maximum HP.
- Added combat4214.js using production script and real catalogs in Node VM. Checks immediate death save outcomes, exhaustion, subclass gating, all Desert aura threshold boundaries, beast natural attacks, Starry Archer, critical formula, weapon filtering, atomic Starry Form selection and expiry, monk healing. 84/84 Node test files passed; JS syntax checked. No real browser/device, visual PDF, external LSS or full item/spell/subclass audit certification. No changes to mobile navigation or storage/synchronization implementation; no deployment. Phase 42 remains open.

## Phase 42.2 / 42.5 continued (revision 15)
- Source: attached Russian Tasha's Cauldron of Everything, Circle of Stars pp. 38–39 and College of Eloquence p. 28; PHB 2014 p. 96 (Reliable Talent, Slippery Mind). Dragon constellation now floors digital Intelligence/Wisdom checks and concentration Constitution saves at 10 on the d20 only; does not floor other saves or attacks. Advantage/disadvantage retained. Other dice are unaffected. Level 10 constellation switch preserves duration and resources; user controls timing at the tabletop (start of own turn). Dragon flight/hover 20 ft is displayed separately from walking speed. Level 14 physical resistance is included in actual defenses and damage calculation. Form ends on incapacitating condition toggle, ordinary damage reducing character to zero HP, other transformation or tracked expiration. Older records with no tracked expiry and manual HP edits are not automatically expired. Archdruid does not spend finite Wild Shape uses. Manual form end is an explicit tabletop override.
- Chalice rolls 1d8+WIS (2d8+WIS at druid 10) once for an ordinary or Pact Magic slot cast from the immediate-healing spell allowlist. No trigger for free/racial/item casting, Goodberry or delayed/conditional healing; these edge cases are adjudicated manually. Result stored in last cast and shown in cast modal and battle panel. Apply to self (cap HP, respect no-healing effect) or mark external recipient without forced registration; either choice can be committed once. Does not automatically handle every possible healing spell or delayed effect. Cosmic Omen card wording clarifies a fresh d6 for each use, not the morning parity die.
- Reliable Talent floors digital sheet skill checks at rogue 11 only with skill proficiency/expertise, not untrained skills, Jack of All Trades, attacks or saves. Tool checks and other conditional proficiency checks remain manual. Slippery Mind grants derived Wisdom save proficiency at rogue 15 without permanent proficiency mutation. Eloquence's Silver Tongue floors digital Persuasion and Deception checks at bard 3, regardless of skill proficiency. Combined floors do not stack; no floor for unrelated skills.
- Added stars4215.js using full production script, real catalogs, fixed random dice, stub DOM and timers. Covers actual sheet roll and concentration paths, switching, immediate slot casting and one-time self/external Chalice application, blocked healing, unlimited Archdruid uses, 14th-level resistance, incapacitation, skill floors, and Wisdom save thresholds. Full regression 85/85 Node test files passed (parallel rerun after sequential time limit); inline JavaScript syntax checked. No real browser/device, visual PDF, external LSS or full catalog certification. Mobile navigation, storage/sync implementation and deployment unchanged. Phase 42 remains open.

## Phase 42.2 / 42.5 / catalog integrity continued (revision 16)
- PHB 2014 Russian source, wizard capstones («Мастерство заклинателя», «Фирменное заклинание»): new level-18 mastery selection from actual known wizard book spells at circles 1 and 2, free source only when prepared and at base circle. Replacement requires player confirmation of the 8 hours of study. At wizard 20, choose two distinct third-circle book spells, always prepared outside preparation cap; each gets an independent free cast until short/long rest. Upcasting must use normal slots. Both sources use wizard INT and normal component checks; rollback disables sources at lower wizard level. New fields stored in existing character state; external LSS has no verified equivalent. Legacy book records without explicit class are accepted if known and in wizard list.
- Fighter Second Wind now commits healing and spent use before animation, rejects missing fighter levels and respects existing healing prohibition; positive HP resets death-save counters. Conditions of acting in combat remain tabletop decisions.
- TCE Russian source, artificer Alchemist/Artillerist/Battle Smith: optional Pact Magic slot payment for experimental elixirs, new cannon after initial free use, and revival of a dead steel defender within one hour. Paid cannon and revival present actual available slots rather than silently debiting the first ordinary slot. The player resolves positioning, tools, timing and other components at the tabletop. Stored spell item target and use reject zero-quantity inventory entries, and uses revalidate spell eligibility. Existing behavior for manual consumption and conditional effects retained.
- Rogue Sneak Attack has normal and critical dice buttons; round/turn marker retained as an informational indicator, no forced tracker lock (player confirms legal once-per-turn use). Bard inspiration offers a manual external recipient even with combatants already registered. Dragonborn breath display uses the same ancestry data as the actual roll, including red/gold Dexterity save.
- Fixed actual catalogue aliases for Swashbuckler (Головорез/Дуэлянт), Devotion (Клятва верности/преданности) and Clockwork Soul (Заводная/Механическая душа). Completed PHB Knowledge, Nature and Trickery domain auto-preparation tables. Added 16 missing PHB spells required by already implemented domain/oath/land/summon references: gust-of-wind, sleet-storm, control-water, crusaders-mantle, sending, commune-with-nature, nondetection, legend-lore, dominate-beast, grasping-vine, dominate-person, modify-memory, commune, divination, dream, conjure-elemental. Concise spell summaries with spell circles, school, ritual/concentration/material metadata; conditional damage for mantle/dream does not roll automatically on cast. Positioning, control and delayed effects stay manual. Sources checked in attached Russian PHB sections for these spells and domain tables (pp. 59–62, wizard p.115–116, spell entries). Not a claim that every spell or every supplement has been implemented or verified.
- Full-script VM tests capstones4216.js use real class/race/bestiary payloads, validate level gating, source selection, free/paid casts, independent rest pools, Second Wind commit, Pact Magic slot spending, manual Bard recipient and rogue critical formula; also verify actual catalogue names, all implemented auto-prep references for 123 subclass/terrain variants, unique nonempty IDs and names (14 classes, 39 races, 397 spells, 1136 items, 2984 bestiary records in default state). This is structural coverage, not full semantic coverage of all catalog entries. All 86/86 Node test files passed on final revision. Chromium via Playwright file navigation returns ERR_BLOCKED_BY_ADMINISTRATOR; real browser, PDF pagination, external LSS and full source/conditional feature certification remain unverified. No mobile navigation, storage/sync implementation or deployment changes. Phase 42 remains open.

## Phase 42.2 / 42.3 / 42.4 continued (revision 17)
- Compared domain/oath spell progressions against supplied Russian XGE, TCE, SCAG and DMG tables. Added Forge, Grave, Order, Twilight, Arcana, Death domains and Crown, Conquest, Redemption, Glory, Watchers, Oathbreaker oaths; 60 threshold checks at each unlock. Split the formerly combined Arcana/Death catalog record for new characters. Existing ambiguous combined saved subclass is deliberately not auto-migrated and receives neither new list automatically. Arcana high-level chosen wizard spells, extra cantrips and other subclass effects still require audit. Added five missing spell catalog entries: creation, ray-of-enfeeblement, antilife-shell, compelled-duel, nystuls-magic-aura; all 124 subclass/terrain variants now structurally reference existing spell IDs. 402 spells, 1136 items, 2984 bestiary records. This is not full semantic verification of all entries.
- Moon druid: removed false five-die description cap; actual healing may use ninth-circle slots, and no-healing effect prevents healing and resource debit. Cosmic Omen long-rest generation uses the same subclass alias matcher as Stars features.
- LSS outer document: prepared list now based on actual eligible cast sources, including automatic subclass spells and cantrips; wizard book separated and excludes cantrips, including multiclass wizard books. Derived saving throw proficiency exported. Unknown external class/race IDs fall back to recognized names. Existing internal/native snapshot and persistence unchanged. Replaced source-string-only LSS regression with full production VM test. Official character format documentation inspected: https://longstoryshort.app/doc/developers/characters/ . Public schema/example and actual spell ID dataset not retrievable in this environment, so exact third-party schema validation, full card-ID mapping and actual import into LSS remain open; current local IDs are not certified as external IDs.
- PDF: single truthful A4 print option replaces three identical nonfunctional layout choices; existing template unchanged. In isolated real Chromium with actual HTML DOM, inline local app and catalog scripts, blocked network, mock browser storage and print stub, six routes rendered with no page errors. Generated a five-page A4 PDF via Chromium for a test Twilight cleric with a familiar; visually checked all five pages for obvious clipping/overlap, and verified automatic spells appear. This is not a full deployed-site test, external CSS/CDN, auth, real sync, mobile styling and long-content pagination are not certified. Reproducible tests/browser4217.py.
- 87/87 Node regression files passed; JS syntax parsed by Node VM and Chromium. No changes to cloud synchronization, storage implementation or deployment. Phase 42 remains open.

## Phase 42.2 / 42.5 / item audit continued (revision 18)
- Corrected actual inventory equipment transition: non-hand equipment goes to body on equip and bag on unequip; replaced armor goes to bag. Previously a newly added wearable could remain flagged as in bag even after equipping, so derived item bonuses were suppressed. Existing conflicting saved location/equipped records are deliberately not silently migrated; re-equip the item to repair the state. Weapon/shield hand controls remain separate.
- Checked DMG14-tagged descriptions in the actual supplied item catalogue (IDs 452, 783, 279, 134, 437). Belt of Giant Strength: explicit six variants with STR floors 21/23/23/25/27/29, never lowers existing STR. Ring of Resistance: explicit ten damage type variants, actual typed damage calculation, requires wearing and attunement. No guessed default variant; invalid input rejected. Choices stored per existing inventory record in passiveVariant4218; no storage or database implementation changes. No certification of external LSS mapping for new variant choices.
- Belt of Dwarvenkind: +2 to underlying CON with cap 20, never reduces an already higher score, combined with existing item minimums; derived maximum HP follows effective CON, existing base HP unchanged. Non-dwarf poison resistance included. Conditional persuasion/poison save advantage, darkvision, language and beard effects remain manual. Gloves of Thievery: +5 to actual Sleight of Hand skill, not generic DEX or all checks; special lockpicking checks remain manual. Robe of the Archmagi: alternative 15+DEX unarmored AC, +2 spell DC and spell attack while worn and attuned, including cast-source ability fallback. Magical saving throw advantage and robe alignment requirement remain manual. Full item coverage, including complex conditions and item curses, is not certified.
- Attunement UI, toggle and ordinary magic bonus check now respect catalogue requirement even if a stale inventory record explicitly says false. Existing attunement prerequisites/complex cases remain subject to tabletop judgment; no mass mutation of old attuned records. Catalogue IDs and existing character persistence preserved.
- Added items4218.js full production script VM test with real catalogues, actual equip/attune/variant handlers, six strength floors, damage type switch and rejection of invalid input, derived skills, constitution HP and robe AC/spell bonus. Updated two earlier extracted-derived test stubs to include new fields (no assertion weakening). Final 88/88 Node test files passed. Isolated Chromium browser4217.py six routes and A4 print smoke test passed; new browser4218.py actual DOM selects and buttons at 390px viewport passed with no page errors. External CSS/CDN and network blocked, so no complete visual mobile or deployed site performance verification. No change to cloud sync/storage implementation, no deployment. Phase 42 remains open.

## Phase 42.19 — итоговая регрессия

Добавлены классоспецифичные фокусировки, пассивные эффекты предметов, обработка атак заклинаниями и нормализация импорта/экспорта LSS. 90/90 Node-файлов, оба браузерных smoke-теста пройдены. Статус и оставшиеся ограничения — FINAL_AUDIT.md.
