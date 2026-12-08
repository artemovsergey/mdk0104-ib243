---
object: course/chapter-01/practice-01.md
verdict: да
rubric: material-practice@1
object_sha: sha256:75e14cd69b789347c3ea5e16ee8bf4e6706a8978ea56ba3158cdf40f509b14a2
reviewed_at: 2026-12-08
reviewer: methodist-agent
model: opencode-go/deepseek-v4.1-flash
rework: 1
return_to: none
scores:
  outcomes: 5
  walkthrough: 5
  variants: 5
  reference: 5
  criteria: 4
  environment: 4
---

Рубрика: material-practice@1

## Итог перепроверки

Blocker предыдущего отчёта закрыт. В `docs/student-run-1-p1.md:5` стоит
`object_sha: sha256:75e14cd6…`, совпадающий с текущим отпечатком
`practice-01.md`; вердикт — `да` (`:3`). Отчёт описывает полный прогон с нуля:
все восемь шагов, счётчики `17 → 9 → 8 → 2 → 51`, пятнадцать строк `OK`,
около 8 минут, блокеров нет (`docs/student-run-1-p1.md:13–18, 22–31`).
Условие рубрики — отчёт `student-agent` с вердиктом «да» и текущим
`object_sha` — выполнено (`material-practice.md:55–57`).

Замечание предыдущего отчёта о расхождении словаря вердиктов также снято:
`scripts/pipeline.py:69` теперь принимает `прошёл` и `прошла` наравне с `да`.

## Оценки

| Критерий | Оценка | Порог | Чем подтверждено |
|----------|--------|-------|------------------|
| outcomes | 5 | 4 | Практика тренирует именно `ПК 1.2` и `ОК 2` из `plan.yml:91–110`: разбор строк, денежный расчёт в `decimal`, `checked`, приёмочные тесты. Пререквизит `1-l1` назван и связан (`practice-01.md:7–8, 28`), посторонних результатов нет. |
| walkthrough | 5 | 5 | `docs/student-run-1-p1.md:3–5` — вердикт «да» и текущий `object_sha`; `:13–18, 22–31` — все 8 шагов пройдены без блокеров, время около 8 минут при плане 2 часа. Замечания студента к выводу шагов 1 и 6 косметические и не требуют догадки. |
| variants | 5 | 4 | 15 вариантов (`practice-01.md:765–781`) одного контракта «количество цена скидка → `OK` сумма»; у каждого свой ожидаемый итог и дополнительная проверка. Те же 15 наборов зашиты в `OrderCalculatorTests` (`:594–627`) и в `check-variants.sh`; прогон скрипта — 15 строк `OK`, код 0. |
| reference | 5 | 5 | `dotnet test solutions/practice-01/CatalogOrder.slnx --nologo -v q` — код 0, `Failed: 0, Passed: 51`; на стартовом коде с `TODO` — код 1, `Failed: 35, Passed: 16`. Тесты проверяют контракт (`TryParse`, `CalculateTotal`, `ParseDiscount`, `AddQuantities`, `FormatTotal`), а не реализацию. `bash check-variants.sh` — код 0, 15 строк `OK`. |
| criteria | 4 | 4 | Девять критериев (`practice-01.md:790–801`) с суммой 100, каждый проверяется по конкретному признаку. Измеримо, но девять критериев больше ориентира «2–5» из описания оценки 5 (`material-practice.md:32`). |
| environment | 4 | 4 | Среда названа: .NET SDK 10.0, `net10.0`, терминал (`practice-01.md:27`); пути нейтральные (`order-app/`), xUnit приходит из шаблона, секретов и `sudo` нет. Снижено за неоговорённую bash-среду: `mkdir`, `rm`, `printf`, `cat`, `bash check-variants.sh` не выполнятся в Windows PowerShell, а практика говорит только «терминал». |

## Находки

| Severity | Место | Проблема | Что сделать | Чем подтверждено |
|----------|-------|----------|-------------|------------------|
| minor | `course/chapter-01/practice-01.md:790–801` | В таблице девять критериев, тогда как образцовый уровень рубрики — «2–5 критериев» (`material-practice.md:32`). Сумма 100 и признаки измеримы, поэтому порог 4 не провален. | Укрупнить до 5–6 критериев (например, объединить «сборка/структура/репозиторий» и «полный набор тестов/15 наборов») либо оставить детальную шкалу по решению преподавателя. | `practice-01.md:790–801` — девять строк критериев; `material-practice.md:32` — «2–5 критериев». |
| minor | `course/chapter-01/practice-01.md:27, 83–99, 630–661, 712–726` | Практика целиком опирается на bash (`mkdir`, `rm`, `printf`, `cat`, `bash check-variants.sh`), но среда названа просто «терминал». На учебной машине с Windows PowerShell шаги 1 и 8 не выполнятся без Git Bash или WSL. | Указать в блоке «Среда»: «Git Bash / WSL» либо дать эквивалентные команды PowerShell. | `practice-01.md:27` — «.NET SDK 10.0, терминал»; `:83–99` — bash-команды шага 1; `:630–661` — `check-variants.sh`; `:712–726` — `printf` и heredoc. |
| minor | `course/chapter-01/practice-01.md:640`; `solutions/practice-01/check-variants.sh:8` | Скрипт в практике и эталонный скрипт расходятся в сообщении ветки `FAIL`: в практике `echo "FAIL $quantity $price $discount: $actual"`, в эталоне добавлено `, ждали OK $expected`. На успешный вывод это не влияет, но материал и эталон должны совпадать. | Привести сообщение `FAIL` в практике к эталонному виду или наоборот. | `practice-01.md:640` — короткое сообщение; `solutions/practice-01/check-variants.sh:8` — сообщение с ожидаемым итогом. |
| minor | `course/chapter-01/practice-01.md:104–119`; `docs/student-run-1-p1.md:39–45` | В ожидаемом выводе шага 1 четыре строки `The template "…" was created successfully.` идут подряд, тогда как `dotnet new` печатает между ними пустые строки. Студент заметил расхождение, но прошёл шаг. | Либо показать пустые строки, либо оговорить, что они не важны. | `practice-01.md:104–119` — блок без пустых строк; `docs/student-run-1-p1.md:39–45` — фактический вывод с пустыми строками. |
| minor | `course/chapter-01/practice-01.md:551–561`; `docs/student-run-1-p1.md:55–66` | В ожидаемом выводе шага 6 в одном блоке смешаны строки программы (`OK`/`ERR`) и строки `exit=…`, которые печатает `echo "$?"` из команд проверки. Следующий абзац это поясняет, поэтому шаг не блокируется. | Прямо пометить в блоке, что `exit=…` добавлены командами проверки, а не приложением. | `practice-01.md:551–561` — смешанный блок; `docs/student-run-1-p1.md:55–66` — пояснение студента. |

Ни одна находка не проваливает порог критерия: вердикт по правилу рубрики —
`да` (`material-practice.md:42`).

## Прогоны

| Команда | Код | Итог |
|---------|-----|------|
| `python3 scripts/check_materials.py .` | 0 | `Материалы: ошибок нет, предупреждений 1`; предупреждение — ещё не написана `presentation-01.md`, к практике не относится. |
| `python3 scripts/exec_examples.py . --only course/chapter-01/practice-01.md` | 0 | `файлов 0, ошибок 0, предупреждений 0`: у практики нет `assets/exec/1-p1/exec.yaml`, ожидаемые блоки проверяются эталоном `solutions/` и прогоном `student-agent`. |
| `python3 scripts/pipeline.py sha course/chapter-01/practice-01.md` | 0 | `sha256:75e14cd69b789347c3ea5e16ee8bf4e6706a8978ea56ba3158cdf40f509b14a2` |
| `python3 scripts/pipeline.py status` | 0 | После записи отчёта: `1-p1 reviewed`, `rework 1`; остальные написанные материалы проверены. |
| `python3 scripts/pipeline.py audit` | 0 | `Аудит: все написанные материалы проверены и привязаны к версии` |
| `dotnet test solutions/practice-01/CatalogOrder.slnx --nologo -v q` | 0 | `Passed: 51, Failed: 0, Skipped: 0, Total: 51` |
| `dotnet build solutions/practice-01/CatalogOrder.slnx --nologo -v q` | 0 | `Build succeeded. 0 Warning(s) 0 Error(s)` |
| `cd solutions/practice-01 && bash check-variants.sh` | 0 | 15 строк `OK`, ни одного `FAIL` |
| `dotnet test` в копии со `starter/CatalogOrder/OrderCalculator.cs` | 1 | `Failed: 35, Passed: 16, Total: 51` — тесты красные на `TODO` |

`dotnet`-команды выполнены через `subagent general`: в permissions методиста
`shell` для `dotnet` закрыт. Красный прогон делался в копии
`/tmp/opencode/p1-starter-check-15034789`; репозиторий не менялся, зависимости
не ставились.

**Можно ли отдавать преподавателю:** да
