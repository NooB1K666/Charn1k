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
