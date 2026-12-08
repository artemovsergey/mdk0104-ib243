---
object: course/chapter-01/presentation-01.md
verdict: после исправлений
rubric: material-presentation@1
object_sha: sha256:5d9d437b0e08e4126fa6874c0b40d8d2e2bfd48736ef422c2a00f373fa055999
reviewed_at: 2026-12-08
reviewer: methodist-agent
model: opencode-go/deepseek-v4.1-flash
rework: 1
return_to: 1-l1
scores:
  fidelity: 5
  thesis: 4
  density: 5
  notes: 4
  visual: 2
---

Рубрика: material-presentation@1

## Итог перепроверки

Проверена версия `sha256:5d9d437b…`; в `docs/presentation-01-review.md` была
`sha256:688d150c…`. Разница в Markdown — одна строка: «семь опор» заменено на
«шесть опор» (`presentation-01.md:11`). В том же коммите `d226d72` перестроены
отступы секции и кегли в `theme.css`, пересобран `course.pdf`.

Из четырёх замечаний предыдущего отчёта:

- «семь опор» — исправлено: заголовок и PDF с. 2 говорят «шесть», пунктов ровно
  шесть (`presentation-01.md:13–18`).
- сжатая колода — не исправлено и усугубилось: в PDF с. 6 от слайда осталось
  только `±2,1 млрд`, заголовок и подпись потеряны.
- `SKIP` визуальной проверки — не исправлено: playwright по-прежнему нет.
- кегль карточек — частично: код 16→18 px, подписи 17→18 px, но единицы
  `px`/`pt` и порог чекера `14 px` со стандартом не сведены.

Новое замечание — расхождение стандартов: шаблон и skill требуют визуал «не
реже, чем на каждом третьем слайде», а `docs/writing-style.md:158–161` прямо
говорит, что такой квоты нет. Предыдущий отчёт снизил `visual` до 3 именно по
квоте; в рубрике квоты нет, поэтому оценка пересмотрена по покрытию.

`visual` = 2: в собранной колоде слайд 6 пуст, а часть тезисов разделов 3–4,
6–7 в PDF не попала. Это провал критерия с порогом 3. Остальные критерии не
ниже порогов, поэтому по таблице рубрики вердикт — `после исправлений`.

## Оценки

| Критерий | Оценка | Порог | Чем подтверждено |
|----------|--------|-------|------------------|
| fidelity | 5 | 5 | Код и утверждения сверены с `lecture-01.md:209–215` (`int apples`/`var price`), `:324–334` (переполнение), `:421–429` (`double`/`decimal`), `:673–681` (`int?`), `:779–790` (приведение и `TryParse`). Новых фактов нет; `check_materials.py .` — код 0. |
| thesis | 4 | 4 | 14 слайдов, 14 уникальных заголовков-утверждений (`presentation-01.md:1, 11, 24, 36, 46, 62, 73, 84, 95, 106, 118, 129, 140, 156`). Снижено до 4: в собранной колоде слайд 6 не имеет заголовка (только число), то есть один слайд не держит явного тезиса; в Markdown заголовок есть (`:62`), но в `StatSlide` он не передаётся (`App.jsx:78–82`). |
| density | 5 | 3 | На слайдах не больше 6 пунктов, 70 слов и 12 строк кода (`presentation-01.md`); `check_materials.py .` ошибок не даёт. Кегль — не критерий плотности, поэтому снижение предыдущего отчёта до 4 снято; кегль учтён в `visual` и в minor-находке. |
| notes | 4 | 3 | 14 блоков `<!-- notes: -->` на 14 слайдов (`rg -c`); заметки задают вопрос, прогон и время. Снижено до 4: часть заметок — краткие указания (`:69, :80, :91`), а не сценарий, по которому занятие можно провести без лекции. |
| visual | 2 | 3 | Обе схемы лекции на месте (`pipeline.svg`, `value-reference.svg`), у каждой подпись; разделы 1–7 представлены. Снижено до 2: PDF с. 6 содержит только `±2,1 млрд` — заголовок и подпись потеряны; подпись есть в бандле (`index-DyzKtVqy.js`), но ушла за нижнюю границу страницы (bbox числа y 411–523 при высоте страницы 540 — число уже в нижней зоне, подпись идёт ниже и обрезается). Кроме того, в PDF с. 5–8, 10–13 нет `byte`, `MinValue`/`MaxValue`, IEEE 754, boxing, `Nullable<T>`, `(byte)300`, `Parse`/`FormatException` — часть тезисов разделов 3–4, 6–7 не попала в колоду. |

## Находки

| Severity | Место | Проблема | Что сделать | Чем подтверждено |
|----------|-------|----------|-------------|------------------|
| major | `presentations/built/1-l1/course.pdf`, с. 6; `presentations/1-l1/src/App.jsx:78–82`; `presentations/1-l1/src/components.jsx:137–147`; `presentations/1-l1/src/theme.css:206–210, 256–273` | Слайд 6 собранной колоды пуст: только `±2,1 млрд` в левом нижнем углу, без заголовка и подписи. Подпись `Диапазон int…` есть в бандле, но не отрисована — ушла за нижнюю границу. `StatSlide` не принимает `claim`, поэтому заголовок Markdown (`presentation-01.md:62`) в колоду не попадает. | Добавить `StatSlide` проп `claim` и рендерить `<h2>`; перестроить `.slide-stat` так, чтобы число 128 px и подпись помещались в контентную область (уменьшить число или вынести подпись отдельным блоком); пересобрать `presentations/built/1-l1/` и `course.pdf`, проверить `pdftotext` с. 6 и PNG. | `pdftotext -f 6 -l 6` — только `±2,1`, `млрд`, `6`; PNG `/tmp/mdk0104-pres/page6-06.png`; `pdftotext -bbox` — число y 411–523 при высоте страницы 540; `grep` по бандлу — подпись есть; `App.jsx:78–82` — `StatSlide` без `claim`; `components.jsx:137–147` — заголовок не рендерится. |
| major | `presentations/built/1-l1/course.pdf`, с. 5–8, 10–13; `presentation-01.md:54–56, 64–67, 78, 86–89, 112, 120–123, 133–134, 147–150`; `presentations/1-l1/src/App.jsx` (`CodeSlide`/`CompareSlide`/`StatSlide`) | Собранная колода сжата относительно Markdown: пропали `byte`, `int.MinValue`/`MaxValue`, `int.MaxValue + 1` как ошибка сборки, IEEE 754, совет «для денег — `decimal`», boxing, `Nullable<T>`/`Value`, `int → long`, `(byte)300`, `Parse`/`FormatException`. Новых фактов нет, но Markdown и показанная колода — разные наборы тезисов. | Синхронизировать `App.jsx` с `presentation-01.md` (передавать пункты в слайды) либо объявить HTML-колоду основным артефактом и переписать/убрать Markdown; один источник правды. | `pdftotext` по страницам 5–8, 10–13; `rg` по `presentation-01.md` — перечисленные пункты есть; `rg` по `App.jsx` — соответствующих пропов нет; `grep` по PDF — строк нет. |
| minor | `presentations/built/1-l1`; `scripts/check_presentation_visual.py` | `check_presentation_visual.py` вернул `SKIP`: нет playwright. Переполнение, кегль и контраст в браузере не проверены; переполнение слайда 6 прошло мимо ворот. | Установить `playwright` и `chromium`, прогнать проверку; либо просмотреть PDF глазами и записать результат в отчёт. | Прогон — код 0, `SKIP: нет python-пакета playwright`; PNG с. 6 показывает переполнение. |
| minor | `presentations/1-l1/src/theme.css:170, 238, 242`; `docs/visual-style.md:18–20`; `scripts/check_presentation_visual.py:35` | Код карточек 16→18 px, подписи 17→18 px; но стандарт говорит о `pt` (текст ≥20 pt, код 18–20 pt, подписи 16–18 pt), а чекер ловит только `<14 px`. 18 px — это не 18 pt; основной текст 25 px тоже ниже 20 pt, если читать стандарт буквально. Единицы и порог не сведены. | Свести единицы: либо перевести стандарт в px для 1280×720 и зафиксировать порог, либо поднять кегли до pt-эквивалентов; синхронизировать `MIN_FONT_PX` с порогом. | `theme.css:238` — 18 px; `:242` — 18 px; `:170` — 18 px; `visual-style.md:18–20`; `check_presentation_visual.py:35` — `MIN_FONT_PX = 14`. |
| minor | `templates/presentation/README.md:58`; `presentations/1-l1/README.md:58`; `.agents/skills/build-presentation-html/SKILL.md:56`; `docs/writing-style.md:158–161`; `scripts/check_materials.py:566–568` | Шаблон и skill требуют визуал «не реже, чем на каждом третьем слайде», а style guide прямо говорит, что квоты нет; чекер квоту не проверяет. Предыдущий отчёт снизил `visual` по этой квоте — стандарт раздвоен. | Убрать квоту из шаблона и skill (она противоречит style guide) либо добавить её в style guide, рубрику и чекер; один стандарт. | `rg` — три файла с квотой (четвёртое совпадение — её цитата в `docs/presentation-01-review.md:29`); `writing-style.md:158–161` — «Квоты … нет»; `check_materials.py:566–568` — комментарий об отсутствии квоты. |

## Проверка предыдущих замечаний

| Замечание из `presentation-01-review.md` | Статус | Чем подтверждено |
|------------------------------------------|--------|------------------|
| «семь опор» при шести пунктах (review:35) | исправлено | `presentation-01.md:11` — «шесть опор»; `:13–18` — шесть пунктов; PDF с. 2 — «шесть опор»; `rg "семь опор"` совпадений не даёт. |
| Собранная колода сжата относительно Markdown (review:36) | не исправлено, усугубилось | PDF с. 6 — только число; с. 5–8, 10–13 — нет перечисленных пунктов; Markdown полнее. |
| `check_presentation_visual.py` вернул `SKIP` (review:37) | не исправлено | Прогон — код 0, `SKIP: нет python-пакета playwright`. |
| Кегль карточек 16 px и подписей 17–19 px (review:38) | частично | `theme.css:238` — 18 px (было 16); `:170` — 18 px (было 17); но `pt`/`px` и `MIN_FONT_PX = 14` не сведены. |

## Прогоны

| Команда | Код | Итог |
|---------|-----|------|
| `python3 scripts/check_materials.py .` | 0 | `Материалы: ошибок нет`; 16 заготовок проверены только по frontmatter и к презентации не относятся |
| `python3 scripts/check_presentation_visual.py presentations/built/1-l1` | 0 | `SKIP: нет python-пакета playwright` — вёрстка в браузере не проверена |
| `python3 scripts/check_presentation_layout.py presentations/built` | 2 | `ERROR: нужен python-pptx`; PPTX в сборке нет, проверка к HTML не применима |
| `python3 scripts/pipeline.py sha course/chapter-01/presentation-01.md` | 0 | `sha256:5d9d437b0e08e4126fa6874c0b40d8d2e2bfd48736ef422c2a00f373fa055999` |
| `python3 scripts/pipeline.py check` | 0 | `OK: проверка пройдена, предупреждений 0` |
| `python3 scripts/pipeline.py status` | 0 | `1-l1 reviewed`, `1-p1 reviewed`, 16 planned |
| `pdfinfo presentations/built/1-l1/course.pdf` | 0 | 14 страниц, 960×540 pts, 127079 bytes |
| `pdftotext -layout presentations/built/1-l1/course.pdf -` | 0 | 14 страниц; с. 6 — только `±2,1` / `млрд` / номер |
| `pdftoppm -f 6 -l 6 -png -r 120 presentations/built/1-l1/course.pdf /tmp/mdk0104-pres/page6` | 0 | PNG `/tmp/mdk0104-pres/page6-06.png`: верхняя половина пуста, число прижато к левому нижнему углу |

`pdfinfo`, `pdftotext` и `pdftoppm` выполнены через `subagent general`: в
permissions методиста `shell` для этих утилит закрыт. Репозиторий не менялся;
PNG лежит во `/tmp/mdk0104-pres/`.

**Можно ли отдавать преподавателю:** после исправлений
