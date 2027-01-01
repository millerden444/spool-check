# Spool Check 2.0

A bilingual, offline-first filament planner for multi-colour 3D printing. Check a batch against **each spool**, import sliced Bambu Studio estimates, record completed jobs and export a cost breakdown. No build, account or printer connection required for the local version.

[Download the source ZIP](https://github.com/millerden444/spool-check/archive/refs/heads/main.zip), extract it and open **index.html** in a modern browser. Use RU / EN to switch languages.

## First batch

1. Replace the sample numbers. Enter net filament weight (exclude the empty spool), price per kg and usage per plate. Include support and purge in the slicer estimate. Tap a spool to change its colour and edit the name below the slot ID.
2. Alternatively, import sliced output and map filament IDs to physical slots. Check your target plate, colours and weights before applying. First import clears the sample stock. Subsequent imports keep your inventory, replace usage and zero unassigned usage.
3. Set the number of identical plates and a margin. Prices use the selected currency without conversion.
4. After a successful batch, choose **Record completed print**. Review the projected weights and confirm. Undo remains available until the next edit. For partial batches, change the plate count first.
5. Export a CSV report. English uses commas, Russian uses semicolons and decimal commas.

## Example

Four plates at 65 g and 15 g per plate, 10% margin and two spools with 350 g and 60 g remaining.

| Slot | Required | Balance | Price/kg | Planned cost |
|---|---:|---:|---:|---:|
| A1 | 286 g | +64 g | ₽1,500 | ₽429.00 |
| A2 | 66 g | −6 g | ₽1,800 | ₽118.80 |

Only **three** plates fit. The full four-plate budget is ₽547.80. Recording four completed plates uses the estimates without the contingency margin (260 g and 60 g). Weigh the spools to correct for actual waste.

## Bambu Studio file support

- Sliced .gcode.3mf or .3mf containing Metadata/slice_info.config with plate and filament elements (id and used_g). ZIP methods store and deflate, metadata up to 2 MB. Select one plate per import. Unsliced design files have no reliable gram estimate.
- Plain .gcode with a filament used [g] list or total filament weight [g] in the first or last MiB. A total alone cannot identify multiple spools. Only use that fallback for a single material.
- No G-code execution. The planner reads metadata locally. Slicer filament numbers do not guarantee physical AMS positions. Check mapping before recording.
- Use up to 16 independent manual slots, A1–D4. Removing a slot renumbers later slots. Zero usage excludes a slot. No automatic refill or AMS telemetry.
- The browser stores one inventory in localStorage. Private mode, clearing site data or moving a local file can affect persistence. No cross-device sync. Export reports before clearing storage.

## Быстрый старт

Скачайте архив по ссылке выше, распакуйте и откройте index.html в браузере. Нажмите RU, если интерфейс открылся на английском.

Введите остатки без веса пустой катушки и цену за килограмм. В Bambu Studio нарежьте стол и экспортируйте файл печати. Загрузите его через «Импорт из Bambu Studio», выберите стол и сопоставьте материалы со слотами. Если экспорт содержит только общий вес, используйте его лишь для одноцветной печати. Обычная модель без нарезки не подходит.

Запас увеличивает плановый расход и стоимость. Списание после печати вычитает расход без запаса. Проверяйте показания по весам. Учёт ручной, хранится в текущем браузере. Смена валюты не пересчитывает цены.

## Development

Run `node test.cjs` with Node.js 22+. The suite uses synthetic inputs (including a small compressed ZIP fixture). To report an import issue, include slicer version, expected weights and a minimal anonymised metadata sample. Do not upload proprietary model geometry.

Apache-2.0
