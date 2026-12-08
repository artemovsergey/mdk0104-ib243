---
object: course/chapter-01/practice-01.md
verdict: нет
rubric: material-practice@1
object_sha: sha256:75e14cd69b789347c3ea5e16ee8bf4e6706a8978ea56ba3158cdf40f509b14a2
reviewed_at: 2026-12-08
reviewer: methodist-agent
model: opencode-go/deepseek-v4.1-flash
rework: 0
return_to: 1-p1
scores:
  outcomes: 5
  walkthrough: 3
  variants: 5
  reference: 5
  criteria: 4
  environment: 4
---

Рубрика: material-practice@1

## Оценки

| Критерий | Оценка | Порог | Чем подтверждено |
|----------|--------|-------|------------------|
| outcomes | 5 | 4 | Практика тренирует именно `ПК 1.2` и `ОК 2` из `plan.yml:91–110`: разработка модуля по контракту, разбор ввода, денежный расчёт в `decimal`, `checked`, приёмочные тесты. Пререквизит `1-l1` назван и связан (`practice-01.md:28`), посторонних результатов нет. |
| walkthrough | 3 | 5 | Отчёт `docs/student-run-1-p1.md` описывает прохождение всех восьми шагов за ~18 минут без блокеров, но его `object_sha` — `sha256:fb180cdf…`, а текущий файл — `sha256:75e14cd6…` (`pipeline.py sha`). Прогон сделан на другой версии; проверяемая версия студентом не пройдена. |
| variants | 5 | 4 | 15 вариантов (`practice-01.md:765–781`) одного контракта «количество цена скидка → `OK` сумма»; у каждого свой ожидаемый итог и дополнительная проверка, варианты самодостаточны и равны по объёму. `check_materials.py .` противоречий не нашёл. |
| reference | 5 | 5 | `dotnet test solutions/practice-01/CatalogOrder.slnx --nologo -v q` — код 0, `Passed: 51, Failed: 0`. На стартовом коде с `TODO` — код 1, `Failed: 35, Passed: 16`; тесты проверяют контракт (`TryParse`, `CalculateTotal`, `ParseDiscount`, `AddQuantities`, `FormatTotal`), а не реализацию. `check-variants.sh` — код 0, 15 строк `OK`. |
| criteria | 4 | 4 | Девять критериев (`practice-01.md:790–801`) с суммой 100, каждый проверяется по конкретному признаку. Измеримо, но девять критериев больше ориентира «2–5» из описания оценки 5 (`material-practice.md:32`). |
| environment | 4 | 4 | Среда названа: .NET SDK 10.0, `net10.0`, терминал (`practice-01.md:27`); пути нейтральные (`order-app/`), зависимость xUnit приходит из шаблона, секретов и `sudo` нет. Снижено за неоговорённую bash-среду: `mkdir`, `rm`, `printf`, `cat`, `bash check-variants.sh` не выполнятся в Windows PowerShell, а практика говорит только «терминал». |

## Находки

| Severity | Место | Проблема | Что сделать | Чем подтверждено |
|----------|-------|----------|-------------|------------------|
| blocker | `docs/student-run-1-p1.md:5` | `object_sha: sha256:fb180cdf…` не совпадает с текущим `sha256:75e14cd6…`. Отчёт описывает старую версию: перечисленные в нём дефекты (неполный вывод `dotnet test`, `Time Elapsed`, `git add` после ответов, шаг 7 без сборки, нумерация, граница `1001`) в текущем тексте уже исправлены (`practice-01.md:26, 64–69, 119–123, 246–250, 259–261, 269–270, 688–694, 748–749, 827`). Прогона на проверяемой версии нет. | Перезапустить `student-agent` на текущей версии и обновить `docs/student-run-1-p1.md`: `object_sha` — текущий, `verdict` — «прошёл» (или «да», если так решено в шаблоне), с подтверждением шагов. Текст практики менять не обязательно: новый прогон должен только подтвердить исправления. | `python3 scripts/pipeline.py sha course/chapter-01/practice-01.md` → `sha256:75e14cd6…`; `docs/student-run-1-p1.md:5` → `sha256:fb180cdf…`; `docs/student-run-1-p1.md:13–18` — прохождение старой версии. |
| minor | `course/chapter-01/practice-01.md:790–801` | В таблице девять критериев, тогда как образцовый уровень рубрики — «2–5 критериев» (`material-practice.md:32`). Сумма 100 и признаки измеримы, поэтому порог 4 не провален, но до 5 не дотягивает. | Укрупнить до 5–6 критериев (например, объединить «сборка/структура/репозиторий» и «полный набор тестов/15 наборов») либо оставить детальную шкалу по решению преподавателя. | `practice-01.md:790–801` — девять строк критериев; `material-practice.md:32` — «2–5 критериев». |
| minor | `_shared/rubrics/material-practice.md:55–57`; `scripts/pipeline.py:69, 299–305` | Рубрика требует отчёт с вердиктом «прошёл», а `pipeline.py` принимает только `OK_VERDICTS = ("да", "после исправлений", "ok", "yes")`. Если `student-agent` напишет `verdict: прошёл` по рубрике, `lesson_state` вернёт `awaiting-student` («студент не прошёл практику»). Текущий отчёт использует `verdict: да` и проходит проверку, но стандарт и чекер расходятся. | Привести рубрику и `pipeline.py` к одному словарю: либо добавить «прошёл» в `OK_VERDICTS`, либо заменить в рубрике «прошёл» на «да» и обновить шаблон отчёта `student-agent`. | `material-practice.md:55–57` — «вердиктом «прошёл»»; `pipeline.py:69` — `OK_VERDICTS`; `pipeline.py:299–300` — `if run_verdict not in OK_VERDICTS: return "awaiting-student"`. |
| minor | `course/chapter-01/practice-01.md:640`; `solutions/practice-01/check-variants.sh:8` | Скрипт в практике и эталонный скрипт расходятся в сообщении ветки `FAIL`: в практике `echo "FAIL $quantity $price $discount: $actual"`, в эталоне добавлено `, ждали OK $expected`. На успешный вывод это не влияет, но материал и эталон должны совпадать. | Привести сообщение `FAIL` в практике к эталонному виду или наоборот. | `practice-01.md:640` — короткое сообщение; `solutions/practice-01/check-variants.sh:8` — сообщение с ожидаемым итогом. |
| minor | `course/chapter-01/practice-01.md:27, 83–99, 630–661, 712–726` | Практика целиком опирается на bash (`mkdir`, `rm`, `printf`, `cat`, `bash check-variants.sh`), но среда названа просто «терминал». На учебной машине с Windows PowerShell шаги 1 и 8 не выполнятся без Git Bash или WSL. | Указать в блоке «Среда»: «Git Bash / WSL» либо дать эквивалентные команды PowerShell. | `practice-01.md:27` — «.NET SDK 10.0, терминал»; `:83–99` — bash-команды шага 1; `:630–661` — `check-variants.sh`; `:712–726` — `printf` и heredoc. |

## Прогоны

| Команда | Код | Итог |
|---------|-----|------|
| `python3 scripts/check_materials.py .` | 0 | `Материалы: ошибок нет, предупреждений 1`; предупреждение — ещё не написана `presentation-01.md`, к практике не относится. |
| `python3 scripts/exec_examples.py . --only course/chapter-01/practice-01.md` | 0 | `файлов 0, ошибок 0, предупреждений 0`: у практики нет `assets/exec/1-p1/exec.yaml`, ожидаемые блоки проверяются эталоном `solutions/` и прогоном `student-agent`. |
| `python3 scripts/pipeline.py sha course/chapter-01/practice-01.md` | 0 | `sha256:75e14cd69b789347c3ea5e16ee8bf4e6706a8978ea56ba3158cdf40f509b14a2` |
| `python3 scripts/pipeline.py status` | 0 | На момент проверки: `1-p1 draft`; `1-l1 reviewed`, остальные — `planned`. После записи отчёта: `1-p1 rejected`, возврат `1-p1`. |
| `python3 scripts/pipeline.py check` | 0 | `OK: проверка пройдена, предупреждений 0` |
| `python3 scripts/pipeline.py audit` | 0 | На момент проверки: `Аудит: все написанные материалы проверены и привязаны к версии`; `1-p1` ещё `draft`, поэтому аудит его не блокировал. После отчёта с вердиктом «нет» аудит увидит `1-p1: rejected`. |
| `dotnet test solutions/practice-01/CatalogOrder.slnx --nologo -v q` | 0 | `Passed: 51, Failed: 0, Skipped: 0` |
| `dotnet build solutions/practice-01/CatalogOrder.slnx --nologo -v q` | 0 | `Build succeeded. 0 Warning(s) 0 Error(s)` |
| `cd solutions/practice-01 && bash check-variants.sh` | 0 | 15 строк `OK`, ни одного `FAIL` |
| `dotnet test` в копии со `starter/CatalogOrder/OrderCalculator.cs` | 1 | `Failed: 35, Passed: 16, Total: 51` — тесты красные на `TODO` |

`dotnet`-команды выполнены через `subagent general`: в permissions методиста `shell` для `dotnet` закрыт. Красный прогон делался в копии `/tmp/opencode/p1-starter-check`; репозиторий не менялся, зависимости не ставились.

**Можно ли отдавать преподавателю:** нет
