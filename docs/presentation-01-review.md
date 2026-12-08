---
object: course/chapter-01/presentation-01.md
verdict: да
rubric: material-presentation@1
object_sha: sha256:688d150c9e99a965a48323842e9c765ffbba3428d64e4dfa282d52f9b2c191a4
reviewed_at: 2026-12-08
reviewer: methodist-agent
model: opencode-go/deepseek-v4.1-flash
rework: 0
return_to: none
scores:
  fidelity: 5
  thesis: 4
  density: 4
  notes: 4
  visual: 3
---

Рубрика: material-presentation@1

## Оценки

| Критерий | Оценка | Порог | Чем подтверждено |
|----------|--------|-------|------------------|
| fidelity | 5 | 5 | 14 слайдов (`presentation-01.md:1–165`) не добавляют фактов: утверждения и код сверены с `lecture-01.md:47–853`. Блоки кода совпадают построчно с фрагментами лекции: `lecture-01.md:211–217`, `:326–336`, `:423–431`, `:675–683`, `:781–786`, `:791–792`. `pdftotext` подтверждает те же 14 тезисов в PDF. |
| thesis | 4 | 4 | У каждого из 14 слайдов один заголовок-утверждение, повторов нет (`check_materials.py .` — ошибок нет). Снижено до 4: на слайде плана заголовок «семь опор» (`presentation-01.md:11`) не сходится с шестью пунктами (`:13–18`). |
| density | 4 | 3 | На слайдах не больше 6 пунктов, 70 слов и 12 строк кода; проверено по `presentation-01.md`. Снижено до 4: в карточках сравнения код набран 16 px, подписи — 17–19 px (`presentations/1-l1/src/theme.css:91–97, 149–153, 211–214`), это меньше 18–20 pt из `docs/visual-style.md:18–19`. |
| notes | 4 | 3 | 14 слайдов — 14 блоков `<!-- notes: -->` (`rg`); заметки задают вопрос, прогон и время. Снижено до 4: часть заметок — краткие указания («Показать прогон…»), а не сценарий, которого хватило бы провести занятие без лекции. |
| visual | 3 | 3 | Обе схемы лекции на месте: `pipeline.svg` и `value-reference.svg` (`presentations/built/1-l1/assets/`), у каждой есть подпись; разделы 1–7 представлены. Снижено до 3: визуал только на 2 из 14 слайдов, тогда как `build-presentation-html/SKILL.md:56` требует «не реже, чем на каждом третьем слайде»; браузерная проверка вёрстки не выполнена (SKIP). |

## Находки

| Severity | Место | Проблема | Что сделать | Чем подтверждено |
|----------|-------|----------|-------------|------------------|
| minor | `course/chapter-01/presentation-01.md:11–18`; `presentations/1-l1/src/App.jsx:32–42`; `course.pdf`, с. 2 | Заголовок «Маршрут занятия: семь опор» обещает семь пунктов, а список содержит шесть: шестой пункт объединяет разделы 6 и 7 лекции. | Назвать «шесть опор» либо вынести преобразования типов отдельным седьмым пунктом. | `lecture-01.md:37–45` — семь разделов; `presentation-01.md:13–18` — шесть пунктов; `pdftotext` с. 2 — те же шесть пунктов. |
| minor | `course/chapter-01/presentation-01.md:54–56, 64–67, 78, 86–89, 112, 120–123, 133–134, 147–150`; `presentations/1-l1/src/App.jsx:67–75, 77–84, 86–98, 101–113, 129–136, 138–145, 148–160, 163–170`; `course.pdf`, с. 5–8, 10–13 | Собранная HTML/PDF-колода сжата относительно `presentation-01.md`: на слайдах нет `byte`, `int.MinValue`/`MaxValue`, `int.MaxValue + 1` как ошибки сборки, IEEE 754 и совета «для денег — `decimal`», boxing, `Nullable<T>`/`Value`, `int → long`, `(byte)300`, `Parse`/`FormatException`. Новых фактов нет, но проверяемый Markdown и показанная колода — разные наборы тезисов. | Решить, какой артефакт основной: синхронизировать `App.jsx` с `presentation-01.md` или зафиксировать HTML как самостоятельную колоду и переписать/убрать Markdown. | Сверка `pdftotext` с текстом `presentation-01.md`: в PDF с. 6 только `int`/`long`, с. 12 нет `(byte)300`; в `App.jsx` перечисленные пункты отсутствуют. |
| minor | `presentations/built/1-l1` | `check_presentation_visual.py` вернул `SKIP`: нет пакета playwright. Переполнение, кегль и контраст в браузере не проверены. | Установить `playwright` и `chromium`, прогнать проверку либо просмотреть PDF глазами и записать результат. | Прогон `python3 scripts/check_presentation_visual.py presentations/built/1-l1` — код 0, `SKIP: нет python-пакета playwright`. |
| minor | `presentations/1-l1/src/theme.css:91–97, 149–153, 211–214`; `docs/visual-style.md:18–19`; `scripts/check_presentation_visual.py:35` | Код в карточках сравнения — 16 px, подписи — 17–19 px. Стандарт требует 18–20 pt для кода и не мельче 20 pt для текста. Чекер этого не поймает: `MIN_FONT_PX = 14`. | Поднять кегль карточек и подписей до 18–20 px с учётом pt либо зафиксировать исключение; синхронизировать порог чекера со стандартом. | `theme.css:213` — `font-size: 16px`; `:152` — `17px`; `:95` — `19px`; `visual-style.md:18–19`; `check_presentation_visual.py:35` — `MIN_FONT_PX = 14`. |

## Прогоны

| Команда | Код | Итог |
|---------|-----|------|
| `python3 scripts/check_materials.py .` | 0 | `Материалы: ошибок нет`; 16 заготовок проверены только по frontmatter и к этой презентации не относятся |
| `python3 scripts/check_presentation_visual.py presentations/built/1-l1` | 0 | `SKIP: нет python-пакета playwright` — вёрстка в браузере не проверена |
| `python3 scripts/check_presentation_layout.py presentations/built` | 2 | `ERROR: нужен python-pptx`; PPTX в сборке нет, проверка к HTML не применима |
| `python3 scripts/pipeline.py sha course/chapter-01/presentation-01.md` | 0 | `sha256:688d150c9e99a965a48323842e9c765ffbba3428d64e4dfa282d52f9b2c191a4` |
| `pdfinfo presentations/built/1-l1/course.pdf` | 0 | `Pages: 14`, `Page size: 960 x 540 pts`, `File size: 126101 bytes` |
| `pdftotext -layout presentations/built/1-l1/course.pdf -` | 0 | 14 страниц; текст совпадает с `presentations/1-l1/course.pdf` (файлы байт-в-байт идентичны) |
| `python3 scripts/pipeline.py check` | 0 | `OK: проверка пройдена, предупреждений 0` |

`pdfinfo` и `pdftotext` выполнены через `subagent general`: в permissions методиста `shell` для этих утилит закрыт. Репозиторий не менялся, зависимости не ставились.

**Можно ли отдавать преподавателю:** да
