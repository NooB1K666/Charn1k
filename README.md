# Charn1k — D&D 5e (2014)

## Phase 18 · 2026.12.14.21

- Rebranded the visible site name and browser title from MyChar to Charn1k. Internal storage keys, database table names, and compatibility identifiers remain unchanged to preserve existing user data and deployments.
- Added a Settings section named “Отзывы и предложения” with a mailto link to afanasevaleksey007@gmail.com.
- Added local search fields in the spell compendium/grimoire, item compendium, and bestiary. The existing shop search remains available inside the character sheet.
- Bestiary now supports alphabetical sorting in both directions (А–Я and Я–А), alongside challenge rating and hit-point sorting, and retains filters for challenge rating, creature type, size, NPC status, and alignment.
- Replaced the rich magic-item cards with the supplied `dnd5e_items_full.json` dataset (901 magic items), retaining the existing catalog schema and preserving 884 matching legacy rich-item IDs for compatibility. Existing inventory records, item references, saved-item IDs, and custom items remain supported.
- Embedded spell metadata is now carried from the item catalogue into inventory records. Item-granted spells appear in the character’s Magic tab and printable spell list only while the item is equipped and, when required, attuned. Such spells are marked as provided by the item and do not consume spell slots. Bard instrument variant-specific spell lists continue to follow the selected instrument variant.

## Notes

No database schema migration is required. Existing Supabase keys and internal `mychar_*` identifiers were intentionally not renamed. JavaScript syntax and archive integrity checks are performed on the release build. A full authenticated browser/Supabase session test is not claimed.


## Phase 19 — подтверждение попадания и бросок урона
- Для атак оружием добавлен выбор «Попал» / «Не попал» после броска атаки.
- Для атакующих заклинаний добавлены те же кнопки; урон не бросается до подтверждения попадания.
- При промахе урон не бросается. При натуральной 20 кости урона удваиваются по правилу критического попадания. Натуральная 1 для атак оружием автоматически отмечается как промах.
- Бросок атаки и результат попадания/урона фиксируются в журнале боя.
- Остальные типы заклинаний со спасброском или эффектом сохраняют прежний порядок.


## Phase 20 — обычные доспехи и магические варианты
- В магазин добавлен полный набор доспехов и щит из D&D 5e (2014): стёганый, кожаный, проклёпанный кожаный, шкурный, кольчужная рубаха, чешуйчатый, кираса, полулаты, колечный доспех, кольчуга, наборный доспех, латы и щит.
- Для каждого типа добавлены магические версии +1, +2 и +3. Бонус к КД применяется автоматически при надетом доспехе или используемом щите; настройка не требуется, как в базовых правилах магического доспеха/щита.
- Сохранены базовые значения КД, веса, цены, требования Силы и помеха к Скрытности. Средние доспехи учитывают максимум Ловкости +2, тяжёлые не добавляют Ловкость.
- Цены магических вариантов в магазине являются ориентировочными игровыми значениями, не фиксированной ценой из таблиц правил. Редкость: +1 необычный, +2 редкий, +3 очень редкий.
- Изменения только в каталоге и вычислении характеристик; миграция Supabase не нужна.


## Phase 21: базовое снаряжение
Добавлен каталог обычного снаряжения по таблицам PHB 2014: походные принадлежности, контейнеры, освещение, одежда, инструменты ремесленников, музыкальные и игровые наборы, наборы специалистов, магические и друидические фокусировки, компоненты заклинаний, боеприпасы и расходники. Все добавленные записи доступны в магазине и инвентаре как обычные предметы; цены и вес заданы по таблицам PHB там, где они указаны. Для расходников и сложных предметов в описании оставлены основные правила применения.


## Phase 22: полный каталог базового снаряжения
Исправлена видимость базового снаряжения в фильтрах магазина. Добавлены быстрые переключатели категорий: оружие, доспехи и щиты, снаряжение приключенца, магические предметы. Добавлен полный стандартный список 5e 2014: простое и воинское рукопашное/дальнобойное оружие, свойства, урон, стоимость и вес; добавлен щит с +2 КД. Существующие записи совпадающих предметов обновляются без дублирования и с сохранением ID.


## Phase 23 — weapon ability selection, attack animation, and creation audit

- Combat weapon rows now expose a Strength/Dexterity selector for finesse weapons. The same choice is available for base monk weapons under the 2014 Monk weapon rule. Ranged weapons use Dexterity; ordinary melee weapons use Strength; thrown melee weapons retain the melee weapon ability unless finesse allows Dexterity.
- The selected ability is used consistently for attack bonus and weapon damage modifier. Existing weapon proficiency, proficiency bonus, magic bonus, fighting styles, rage, and feat modifiers remain in the formula.
- Attack resolution now animates the d20 result using the same rolling-value animation used by other rolls, and includes a Repeat Attack button that makes a fresh attack roll with the same mode and modifiers.
- Bard 2014 starting equipment choice corrected to Diplomat's Pack or Entertainer's Pack. The builder now asks for one starting musical instrument and three distinct musical-instrument proficiencies.
- Race creation review added explicit choices for Half-Elf's two skill proficiencies, Dwarf's artisan tool proficiency, Rock Gnome's tinker's tools, and Elf weapon proficiencies. Half-Elf's two skills and Bard's three instruments are validated before creation.
- No Supabase schema changes. Existing character save format remains compatible; weapon ability overrides are stored in app state.
- Validation: JavaScript syntax checked; ZIP integrity checked. Full interactive browser testing against Supabase was not performed.


### Race review scope note
The attached race dataset contains 39 races. This phase implements the explicit selectable proficiency choices identified in the PHB 2014 data (Half-Elf skills, Dwarf artisan tool, Elf subrace weapon proficiencies, Rock Gnome tinker's tools). The full trait list was reviewed for gaps, but this phase does not yet convert every passive/activated racial trait across all 39 races into automation (for example, Dragonborn ancestry selection/breath weapon, Halfling Lucky reroll, Variant Human feat choice, and several source-specific race traits remain separate follow-up work).

## Phase 24 — аудит создания персонажа и фильтры существ
- Проверен шаг 6 для всех 12 базовых классов PHB 2014, а также изобретателя (Tasha's) и дополнительного класса охотника на монстров, который не относится к базовому PHB 2014.
- Исправлены варианты стартового снаряжения и недостающие боеприпасы: болты и стрелы выдаются соответствующими наборами; наборы священника/учёного приведены к вариантам соответствующих классов; у колдуна добавлен выбор дополнительного гарантированного простого оружия.
- Добавлены классовые выборы владения инструментами на шаге 6: бард выбирает три разных музыкальных инструмента, изобретатель — один тип ремесленных инструментов. Существующие расовые и фоновые владения сохраняются; плут получает владение воровскими инструментами, изобретатель — воровскими и жестянщика.
- В модальном окне добавления существ из бестиария появились фильтры по КО и типу существа, а также переключатель «Для моего класса / Все». В режиме класса список ограничивается типами существ, соответствующими призывным возможностям класса; ограничения конкретного заклинания (тип и максимальный КО) продолжают действовать.
- Изменения хранятся в данных персонажа и локальном приложении; миграция Supabase не требуется.


## Phase 25 (2026-12-14)
- Владения на листе персонажа: удаление создаёт явное исключение для автоматических источников, повторное добавление снимает исключение; одинаковое владение не остаётся активным из-за класса/расы/черты.
- Исправлена проверка владения оружием по полным названиям категорий («Простое оружие», «Воинское оружие») и по отдельным видам оружия, включая формы множественного числа расовых владений.
- Добавлена каноническая таблица всех 37 видов обычного оружия PHB 2014: категория simple/martial, рукопашное/дальнобойное, урон, свойства и базовые цена/вес. Существующие ID четырёх старых записей сохранены.
- Кинжал распознаётся как простое рукопашное оружие со свойствами лёгкое, метательное и фехтовальное; владение простым оружием корректно даёт бонус мастерства.
- Метательное/фехтовальное/лёгкое/тяжёлое/двуручное/досягаемость/особое не подменяют категории простого и воинского оружия. Фехтовальность остаётся свойством оружия, а не стандартной категорией владения PHB.
- Миграция Supabase не требуется.

## Phase 26
Unified summon cards in combat, individual HP and action rolls, additional spell pickers, Mordenkainen sword. Partial coverage: item-specific summons and scalable Tasha spirit blocks not automated.

## Phase 27
Group conjuration options by slot level; same-spell concentration cleanup; independent animated objects. Mixed creature groups, Tasha spirits and direct item summons remain pending.

## Phase 28
Nine TCE summon spells with form selection, slot-based AC/HP/attack and concentration-linked cards. Partial special traits; item audit pending.

Phase 29: direct item summon cards for 12 catalog entries. Manual adjudication of recharge, duration, special variants and random tables; elemental gem consumption and concentration link. Full audit not complete.

Phase 30: game-time controls, item summon use limits, dawn reset and timed expiration for selected items. Other item variants and class companions remain manual.

Phase 31: class companion cards, primal beasts, steel defender, homunculus, eldritch cannon and wild companion. Manual command and replacement conditions; no browser test.

Phase 32: PHB beast companion, chain familiar, wildfire spirit, combat-render companion scaling. Manual command economy, component payment, revival and repair; classic beast damage text parsing requires further verification. No browser test.

Phase 33: команды, лимит ремонта защитника, Починка с ручным подтверждением, оживление с ячейкой. Смешанные группы и полная экономика атак не завершены.

Phase 36.2: subclass scaling and Land recovery fixes.

Phase 36.4: invocation prerequisites and descriptions; maneuver selection correction.

Phase 36.5: see AUDIT.md and tests/mechanics365.js.

Phase 36.6: feat choices and restricted metamagic resources.

Phase 36.7: Flash of Genius and infusion summary fixes.

Phase 36.8: cannon detonation, cover guidance and steel defender stat details. Existing saved cards are not migrated.

Phase 36.10: elixir inventory and Soul of Artifice save bonus; see AUDIT.md.

Phase 36.11: death saves and voluntary infusion sacrifice.

Phase 36.12: модели бронника и броски оружия.

Phase 36.13: Armorer passive speed and stealth, Perfected Armor guidance.

Phase 36.14: учёт реакции Идеальной брони Стража.

Phase 36.15: исправление применения инфузий; дополнительные инфузии бронника остаются в работе.

Phase 36.16: armor component targets and shield compatibility; partial implementation.

Phase 36.17: хранящий заклинания предмет.


### Phase 36.18
Native Charn1k snapshot embedded in LSS export; restored on import with new character ID, preserving inventory IDs and resources. Fixed duplicate first character on bulk import. Tightened stored spell target filter. LSS third-party compatibility and full browser workflow not verified.

Phase 38.5a: charge accounting corrections.

Phase 38 revision 10: infusion bonus corrections.

Phase 38.15: replica charge controls and regression.

Phase 39.2a: temporary HP controls for summons.

Phase 39.3: spell summon duration and uncontrolled elemental/fey handling.

Phase 39.4a: companion HP, saving throws and resource corrections.

Phase 39.4b: companion temporary HP persistence and protector roll.

Phase 39 revision 14: shared summon cards and regression checks.

Phase 40.1: combat navigation and HP input improvements.

Phase 40.4: tabletop class resource handling.

Phase 40 revision 5: simplified combat guards and mobile navigation.

Phase 40 revision 6: legacy tracker action/reaction regression; 64 automated test files passed. Browser verification pending.

Mobile drawer: navigation, account, JSON and PDF below 768px.

Phase 41.1: local backup and recovery.

Phase 42.2: armor eligibility regression fix.

Phase 42 revision 3: LSS prepared spell separation.

Phase 42.4: PDF derived stats and pact slots corrected.

Revision 5: class movement bonuses and zero-quantity weapon AC fix.

Phase 42 revision 6: derived rules audit; see AUDIT.md.

### Phase 42 · revision 7
Continued 2014 rules audit: multiclass proficiencies, sorcery-created slots, Champion and monk bonuses, paladin aura, death saves, damage/concentration, dragonborn ancestry and Divine Smite. 72 automated test files pass. See AUDIT.md for scope and outstanding verification. This is a development checkpoint, not a final release for user acceptance testing.

### Phase 42 · revision 8
Unified wizard recovery, Pact Magic conversion to sorcery points, cast-specific summon/object statistics, raw ability checks and initiative, attunement corrections. 74 automated test files, including full-script VM smoke and resource-flow tests. Development checkpoint; browser and final acceptance pending. See AUDIT.md.

### Phase 42 revision 9 (control build)
Core rules and spell source validation, class resource rollback and rest, Favored Foe progression, one-pass item-spell rendering. 76 Node test files passed, including 300 class/level and 3990 representative multiclass slot cases. See AUDIT.md for scope and open limitations. No manual user testing required for this control build.

### Phase 42 revision 10 (control build)
Feat/ASI submission safeguards, Constitution and Tough HP accounting, active Defense style and alternative natural AC, unified Moon druid healing with Pact Magic. 77 Node test files pass. See AUDIT.md for scope, legacy feat and repeatable-selection limitations. Not a final release.

### Phase 42 revision 11
Repeatable Elemental Adept, feat choice validation and grant tracking, bear totem resistance, air genasi and two passive magic item corrections. 79 Node test files passed. See AUDIT.md for limitations.

### Phase 42, revision 12 — summons and LSS projection
Shared summon eligibility, PHB familiar forms and undead creation limits; stale picker and item summon guards; separate replica charge handling. LSS outer JSON now preserves aggregate hit-dice pools and links uniquely named inventory to the catalog, without guessing ambiguous names. 81 Node regression test files passed. See AUDIT.md for remaining manual mechanics and interoperability limitations. This is an audit checkpoint, not a final release.

### Phase 42 revision 13
Rest hit-die commit, final HP after infusions, valid attunement counts, zero-quantity charge/infusion guards, expanded character print markup and large-inventory passive lookup. 83 Node test files passed. See AUDIT.md for scope and remaining limitations; this is a development checkpoint, not a certified final release.

### Phase 42 revision 14
Death-save commit and exhaustion, subclass unlock gates, Desert aura thresholds, Beast natural attacks and tail defense, Starry Archer attack and atomic constellation choice, monk healing and critical dice syntax. 84 Node test files passed. See AUDIT.md for remaining tabletop/manual interactions and unverified external/browser checks. Development checkpoint.

### Phase 42 revision 15
Stars druid Dragon/Chalice, manual constellation switching, physical resistance, Archdruid use handling, Reliable Talent, Slippery Mind and Silver Tongue. 85 Node test files passed. See AUDIT.md for manual and unverified cases. Control build, not final release.

### Phase 42 revision 16
Wizard mastery/signature spells, atomic Second Wind, Pact Magic feature payment, manual tabletop inspiration and sneak attack critical dice, actual subclass aliases, and 16 missing PHB spell entries. Added live catalogue reference checks. See AUDIT.md for test coverage and remaining limitations.

Phase 42 revision 17: expanded domain/oath spell tables, LSS spell-source and ID fallback fixes, Moon healing correction, isolated Chromium PDF test. See AUDIT.md for outstanding limits.

Phase 42 revision 18: corrected wearable equipment state; giant-strength belt and resistance ring variants; selected dwarven belt, thievery gloves and archmagi robe bonuses; 88 Node test files and isolated Chromium interaction checks passed. See AUDIT.md for limits and remaining work.

## Итоговая сборка Phase 42, ревизия 19

Подробный статус, покрытие, ограничения и инструкция проверки: [FINAL_AUDIT.md](FINAL_AUDIT.md). Сборка для приёмочного тестирования; Supabase и структура сохранений не изменены.
