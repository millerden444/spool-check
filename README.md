# Spool Check 2.2

[**Open the live planner**](https://spool-check-3d.contentbiscuit6.chatgpt.site/) · [Русский](#быстрый-старт) · [Report an import problem](https://github.com/millerden444/spool-check/issues/new?template=import.md) · [Automated checks](https://github.com/millerden444/spool-check/actions/workflows/checks.yml)

**Can a 21 g leftover save a four-plate batch?** A2 is short by 6 g. With a 10% margin the final plate needs 16.5 g, so a 6 g backup would not be enough. In the example, use A2 for plates 1–3 and switch to A3 for plate 4. Set A3 stock to 6 g to compare the purchase estimate. Choose **Start with empty spools** to enter your own stock.

A bilingual, offline-first filament planner for multi-colour 3D printing. Check a batch against **each spool**, import sliced Bambu Studio estimates, record completed jobs and export a cost breakdown. No build, account or printer connection required for the local version.

[Download the source ZIP](https://github.com/millerden444/spool-check/archive/refs/heads/main.zip), extract it and open **index.html** in a modern browser. Use RU / EN to switch languages.

## First batch

1. Replace the sample numbers. Enter net filament weight (exclude the empty spool), price per kg and usage per plate. Include support and purge in the slicer estimate. Tap a spool to change its colour and edit the name below the slot ID.
2. Alternatively, import sliced output and map filament IDs to physical slots. Check your target plate, colours and weights before applying. First import clears the sample stock. Subsequent imports keep your inventory, replace usage and zero unassigned usage.
3. Set the number of identical plates and a margin. Prices use the selected currency without conversion.
4. After a successful batch, choose **Record with swaps** if you followed the full suggested schedule, or **Record without swaps** for the original assignment. Review the projected weights and confirm. Undo remains available until the next edit. For partial batches, change the plate count first.
5. Export a CSV report. English uses commas, Russian uses semicolons and decimal commas.

## Example

Four plates at 65 g and 15 g per plate, 10% margin and two spools with 350 g and 60 g remaining.

| Slot | Required | Balance | Price/kg | Planned cost |
|---|---:|---:|---:|---:|
| A1 | 286 g | +64 g | ₽1,500 | ₽429.00 |
| A2 | 66 g | −6 g | ₽1,800 | ₽118.80 |

Only **three** plates fit without a swap. The full four-plate budget is ₽547.80. Recording the example with swaps deducts 260 g from A1, 45 g from A2 and 15 g from A3 before waste. The top budget and CSV are always for the original assignment. Weigh the spools to correct for actual waste.

## Swap & shopping plan

Set unused spools to zero usage and enter their actual stock. Give interchangeable spools the same material name and colour. Check compatibility, diameter, print profile and actual shade yourself before switching. The planner never drives the printer.

- The planner schedules whole plates, starting with the assigned spool. It prioritises channels by grams per plate, then takes the smallest matching spool that can cover the remaining plates or the largest available match. One spare serves one channel only. This conservative heuristic can overestimate purchases when channels share a material.
- Choose a replacement weight from 250 g to 5 kg. The list rounds to full spools per channel using the number of whole plates each spool covers. Zero price means the purchase estimate is unavailable. Actual retail prices may differ.
- Use **Download plan** for a text checklist. Only record swaps if you followed the displayed schedule. Undo restores all affected balances.

## Bambu Studio file support

- Sliced .gcode.3mf or .3mf containing Metadata/slice_info.config with plate and filament elements (id and used_g). ZIP methods store and deflate, metadata up to 2 MB. Select one plate per import. Unsliced design files have no reliable gram estimate.
- Plain .gcode with a filament used [g] list or total filament weight [g] in the first or last MiB. A total alone cannot identify multiple spools. Only use that fallback for a single material.
- No G-code execution. The planner reads metadata locally. Slicer filament numbers do not guarantee physical AMS positions. Check mapping before recording.
- Use up to 16 independent manual slots, A1–D4. Removing a slot renumbers later slots. Zero usage excludes a slot. No automatic refill or AMS telemetry.
- The browser stores one inventory in localStorage. Private mode, clearing site data or moving a local file can affect persistence. No cross-device sync. Export reports before clearing storage.

## Быстрый старт

[Откройте планировщик](https://spool-check-3d.contentbiscuit6.chatgpt.site/) или скачайте архив по ссылке выше, распакуйте и откройте index.html в браузере. Нажмите RU, если интерфейс открылся на английском.

Введите остатки без веса пустой катушки и цену за килограмм. В Bambu Studio нарежьте стол и экспортируйте файл печати. Загрузите его через «Импорт из Bambu Studio», выберите стол и сопоставьте материалы со слотами. Если экспорт содержит только общий вес, используйте его лишь для одноцветной печати. Обычная модель без нарезки не подходит.

Запас увеличивает плановый расход и стоимость. Списание после печати вычитает расход без запаса. Проверяйте показания по весам. Учёт ручной, хранится в текущем браузере. Смена валюты не пересчитывает цены.

### Как использовать остатки

Поставьте расход запасной катушки на ноль, укажите её остаток и задайте то же название и цвет, что у основной. В примере для четвёртого стола достаточно переставить A3 вместо A2. Сверьте материал и профиль вручную. Вариант «Списать с заменами» подходит, если вы напечатали весь тираж в указанном порядке. Кнопка «Скачать план» сохраняет список замен и покупок. Расчёт закупки раздельный для каждого канала, без переключений в середине печати.

## Verify an import

Use [this test file](examples/two-colours.gcode) with the planner only. It contains two synthetic weight comments and no printer commands. Download it as raw text, import it, keep A1 and A2 and enter the stock and prices shown above. Check the per-slot weights against the table.

## Changes in 2.1

- Fixed a partial-line read that could turn 14.36 g into 1 g when an estimate crossed a file read boundary.
- Added an explicit way to clear sample stock. Changing only the batch size, margin or currency keeps the sample marked as a demo.
- Reject malformed 3MF weight values instead of accepting a numeric prefix.
- Added an import report template and regression tests on push and pull request.

## Development

Run `node test.cjs` with Node.js 22+. The suite uses synthetic inputs (including a small compressed ZIP fixture). To report an import issue, include slicer version, expected weights and a minimal anonymised metadata sample. Do not upload proprietary model geometry.

For a parser change, include a minimal failing example, a test with expected grams, and any compatibility limits. Keep both interface languages in sync. See [the test suite](test.cjs) for the file format examples.

Apache-2.0
