# Spool Check

Will the last few metres of a second colour cover a whole batch? Spool Check estimates how many identical 3D print plates each spool can support and shows the shortage in grams before a job starts.

**Try it offline** — download index.html and open it in a browser. Russian interface. No installation, accounts, analytics or network calls.

## Example

Four plates at 65 g and 15 g per plate, with a 10% allowance and 350 g and 60 g remaining.

| Spool | Required | Balance |
|---|---:|---:|
| 1 | 286 g | +64 g |
| 2 | 66 g | −6 g |

There is enough total material, but the second colour limits this batch to three plates. The example prices give a planned material budget of ₽547.80 for all four plates.

## Как пользоваться

1. Откройте index.html. Замените данные примера своими.
2. Укажите число повторов одного стола и запас в процентах. Для каждой катушки введите чистый вес пластика, расход на стол из слайсера с учётом продувки и поддержек, цену за килограмм.
3. Проверьте остатки и сохраните CSV до закрытия страницы. Данные не сохраняются после перезагрузки.

## Assumptions

Each of 1–16 spools is independent. No automatic refill or printer connection. Multiply slicer grams per plate by (1 + margin / 100). Divide each remaining weight by this adjusted usage, round down and take the minimum. The cost includes the margin, excludes labour and power, and assumes the entire batch is printed. The CSV uses semicolons and decimal commas.

## Development

Run `node test.cjs` with Node.js 20+ for calculation checks. No packages required. To report a discrepancy, include the slicer, anonymised input weights, expected and actual output. Please add a regression case for calculation changes.

Potential next steps include named colours and optional grouping of interchangeable spools.

Apache-2.0
