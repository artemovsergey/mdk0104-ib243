# Отчёт о прогоне пайплайна МДК 01.04

Дата: 8 декабря 2026. Объём прогона ограничен: одна лекция, одна практика,
одна презентация. Все агенты запускались на бесплатной тестовой модели
OpenCode Go `opencode-go/deepseek-v4.1-flash`.

## Модели по агентам

| Агент | Роль в пайплайне | Модель |
|---|---|---|
| `course-architect-agent` | репозиторий, РП, КТП | `opencode-go/deepseek-v4.1-flash` |
| `course-planner-agent` | `plan.yml`, README | `opencode-go/deepseek-v4.1-flash` |
| `lecturer-agent` | лекции | `opencode-go/deepseek-v4.1-flash` |
| `practitioner-agent` | практики и самостоятельные | `opencode-go/deepseek-v4.1-flash` |
| `presenter-agent` | сценарий презентации `presentation-NN.md` | `opencode-go/deepseek-v4.1-flash` |
| `presentation-html-agent` | HTML/PDF-колода | `opencode-go/deepseek-v4.1-flash` |
| `presentation-board-agent` | доска Excalidraw | `opencode-go/deepseek-v4.1-flash` |
| `student-agent` | слепой прогон практики | `opencode-go/deepseek-v4.1-flash` |
| `methodist-agent` | независимая проверка по рубрикам | `opencode-go/deepseek-v4.1-flash` |
| `umk-agent` | сборка УМК | `opencode-go/deepseek-v4.1-flash` |

Модель каждого агента явно записана в его файле `.opencode/agents/*.md`;
дополнительно таблица продублирована в `docs/pipeline.md`.

Профили моделей лежат в `.agents/model-profiles.yml`; сейчас в нём четыре
профиля (deepseek, now, quality, hybrid), но все агенты запускаются на одной
модели. Следующий этап — развести модели по ролям: сильную модель поставить на
лекции, практики и методиста, а планирование, сборку и служебные проверки
оставить на быстрой дешёвой модели. Решение принимать по `pipeline.py status`
(число переделок) и `cost.py report` (стоимость), а не по общему впечатлению.

## Что сделано

| Этап | Результат | Ворота |
|---|---|---|
| 0. Репозиторий | `course.yaml`, структура, нормативная база | `check_repo.py` — OK |
| 1. РП | `syllabus/rp.md`, `rp.yml`, `rp.docx` | отчёт методиста — `да` |
| 2. КТП | `syllabus/ktp.md`, `ktp.yml`, 18 заготовок | `check_ktp.py` — OK, 1 WARN о названии раздела |
| 3. План | `plan.yml`, `README.md` | `build_plan.py --check` — OK |
| 4. Лекция 1-l1 | `course/chapter-01/lecture-01.md`, 7 схем | `check_materials.py .` — 0 ошибок; `exec_examples.py` — 0 ошибок; методист — `да` |
| 4. Практика 1-p1 | `course/chapter-01/practice-01.md`, эталон, 15 вариантов | студент — `да`, 51 тест; методист — `да` |
| 4. Презентация 1-l1 | PDF, 14 слайдов; Excalidraw-доска, 14 фреймов; HTML — экспериментально | визуальный чекер — 14 слайдов, 0 ошибок; методист — `да` |

## Наглядность и форматы презентации

- В лекцию добавлены пять схем: диапазон `int` и переполнение, `double` против
  `decimal`, неизменяемость строк, два состояния `int?`, четыре пути
  преобразования типов. Вместе с двумя прежними схемами их семь; у каждой есть
  подпись-утверждение и поясняющий абзац.
- Жалоба на доску «текст разъезжается при увеличении» относилась к растровому
  предпросмотру `board.png` шириной 954 px, а не к `.excalidraw`: сам холст
  Excalidraw масштабируется векторно. Предпросмотр пересобран из 14 кадров
  1600×900 в PNG 1600×12600, ссылка в README обновлена.
- HTML-колода на GitHub Pages работает, но для студента она неудобна: это
  отдельное React-приложение, а не страница курса. Поэтому Pages используется
  как сайт курса, а презентацию представляют PDF и доска Excalidraw. HTML-сборка
  остаётся по адресу `/presentations/1-l1/` как экспериментальная и в README и
  индексе сайта не рекламируется.

## Как устроен пайплайн

`scripts/pipeline.py` — диспетчер этапов. Он не пишет материалы сам, а вызывает
агента, затем проверяет результат воротами и передаёт его методисту.

| Этап | Что делает | Ворота |
|---|---|---|
| 0. Репозиторий | создаёт структуру курса и `course.yaml` | `check_repo.py` |
| 1. Рабочая программа | собирает РП из ФГОС, учебного плана и шаблона | `check_repo.py`, отчёт методиста |
| 2. КТП | раскладывает часы и занятия по разделам | `check_ktp.py` |
| 3. План | собирает `plan.yml` и README | `build_plan.py --check` |
| 4. Материалы | лекции, практики, презентации | `check_materials.py`, `exec_examples.py`, `student-agent`, `methodist-agent` |

Команды: `pipeline.py next` показывает следующий шаг, `run --yes` запускает
агента и ворота, `status` — состояние занятий, `audit` — сверяет отчёты с
отпечатками файлов. Этапы 0–3 закрываются после проверки преподавателем;
этап 4 идёт по занятиям. После проверенной лекции пайплайн сам вызывает
`presenter-agent`, затем `presentation-html-agent` и `presentation-board-agent`,
проверяет оба формата и отправляет сценарий методисту.

## Как устроен CI/CD

В GitHub Actions два workflow:

- **`quality`** — проверяет, что курс не разваливается: тесты ворот, `pipeline.py
  check/status/audit`, `check_materials.py`, исполняемые примеры, preflight,
  ссылки lychee, визуальную проверку HTML/PDF и сборку УМК/сайта. Это защита
  от дрейфа: материал, который
  разошёлся с планом или лекцией, не проходит.
- **`pages`** — собирает `dist/site` и публикует его на GitHub Pages. Корень
  сайта — страница курса со ссылками на лекции, практики, PDF и доску; HTML-колода
  остаётся экспериментальной и в студенческом README не рекламируется.

CI нужен не «для галочки»: он ловит ровно те дефекты, которые иначе находит
преподаватель — битые ссылки, неисполняемые примеры, расхождение README с
планом, сломанную сборку сайта. Pages нужен, чтобы студент открывал курс с
телефона, а не скачивал репозиторий.

## Ссылки

- Репозиторий: <https://github.com/artemovsergey/mdk0104-ib243>
- README с оглавлением: <https://github.com/artemovsergey/mdk0104-ib243#readme>
- Лекция 1: <https://github.com/artemovsergey/mdk0104-ib243/blob/master/course/chapter-01/lecture-01.md>
- Практика 1: <https://github.com/artemovsergey/mdk0104-ib243/blob/master/course/chapter-01/practice-01.md>
- Сайт курса: <https://artemovsergey.github.io/mdk0104-ib243/>
- Презентация PDF: <https://artemovsergey.github.io/mdk0104-ib243/presentations/1-l1/course.pdf>
- Доска Excalidraw: <https://excalidraw.com/#json=YsDZdTgMEP7WVIT3mGxp_,COvYlf2nz5Bp1jwfToM3JA>
- Предпросмотр доски 1600 px: <https://artemovsergey.github.io/mdk0104-ib243/presentations/1-l1/board.png>
- HTML-колода (экспериментально): <https://artemovsergey.github.io/mdk0104-ib243/presentations/1-l1/>
- CI: <https://github.com/artemovsergey/mdk0104-ib243/actions>

## Что проверено

- `python3 scripts/pipeline.py check` — OK, 0 предупреждений.
- `python3 scripts/pipeline.py audit --no-strict` — все написанные материалы
  проверены и привязаны к версии.
- `python3 scripts/check_materials.py .` — ошибок нет, 16 заготовок.
- `python3 scripts/exec_examples.py . --only course/chapter-01/lecture-01.md` — 0 ошибок.
- `python3 scripts/exec_examples.py . --only course/chapter-01/practice-01.md` — эталон
  `solutions/practice-01`, 51 тест, 0 ошибок.
- `python3 scripts/test_pipeline_state.py` — 22 теста OK, включая презентацию после лекции.
- `python3 scripts/test_exec_examples.py` — практика без эталона не даёт зелёный.
- `python3 scripts/test_presentation_visual.py` — 4 теста сверки PDF со слайдами.
- `python3 scripts/build_readme.py --check` — README совпадает с планом.
- `python3 scripts/check_presentation_visual.py presentations/built/1-l1` — 14 слайдов,
  0 ошибок, 0 предупреждений; PDF: 14 страниц, заголовки на месте.
- PDF: 14 страниц, текст всех слайдов извлекается, слайд 6 с заголовком и подписью.
- `docs/presentation-01-recheck-2.md` — verdict `да`, scores fidelity 5, thesis 5,
  density 5, notes 4, visual 4; major-находок нет.
- `docs/lecture-01-recheck-5.md` — verdict `да`, scores topic 5, facts 5,
  mechanics 5, code 5, structure 5, sources 4; семь схем проверены, blocker
  `integer-range.svg` закрыт.
- GitHub Actions: `quality` (все 7 jobs, включая `presentation-visual`) и `pages` —
  success на `ffaf37d`.

## Проблемы, найденные прогоном

### Исправлено

1. **Заготовки валили ворота.** `check_materials.py` считал заголовок `# Название`
   содержанием и требовал полноценный материал от 17 заготовок. Исправлено в курсе
   и шаблоне.
2. **Таймаут этапа 4.** Практика не успевала за 1800 с. Таймаут поднят до 3600 с,
   при таймауте убивается вся группа процессов, чтобы не оставались orphan-агенты.
3. **Студент правил практику.** `student-agent` через shell менял проверяемый файл.
   Добавлен запрет; `pipeline.py` сравнивает sha до и после прогона и помечает
   правку как недействительный прогон.
4. **Рубрики звали скрипты с неверным интерфейсом.** `check_materials.py <файл>` и
   `exec_examples.py <файл>` заменены на `check_materials.py .` и
   `exec_examples.py . --only <файл>`.
5. **Презентация была пустой из-за высоты `#root`.** Reveal масштабировал слайды
   в 0.2 и рисовал их вне экрана. Добавлена высота 100%, исправлена структура
   слайда, проверены все 14 слайдов.
6. **PDF собирался в одну пустую страницу.** `print-pdf.mjs` переведён на Chrome
   DevTools Protocol с ожиданием готовности Reveal, шрифтов и ненулевой высоты.
   Добавлено печатное правило, прижимающее слайд к началу страницы.
7. **Ссылки сайта были битыми.** `build_site.py` не копировал схемы, не заменял
   `.md` на `.html` и всегда ссылался на отсутствующий `umk.html`. Исправлено;
   `check_links.py` — 0 битых.
8. **GitHub Actions был красным.** Причины: пример с `fmt` и разным выводом .NET,
   мёртвая ссылка Microsoft, отсутствие `dist`, гонка с деплоем Pages. Все четыре
   причины устранены, CI зелёный.
9. **Слайд 6 терял подпись в PDF.** `StatSlide` не принимал заголовок, подпись
   уходила за границу страницы. Добавлены заголовок и подпись, проверено по PDF.
10. **Схема переполнения смешивала константу и переменную.** Методист нашёл, что
    `int.MaxValue + 1` в `checked` — ошибка компиляции `CS0220`, а не runtime-
    исключение. В `integer-range.svg` заменено на `max + 1` с пояснением
    `int max = int.MaxValue;`; заодно сужены формулировки о точности `decimal`.
11. **Презентации не входили в `pipeline.py run`.** Добавлена цель
    `<id>-presentation`: после проверенной лекции пайплайн вызывает `presenter-agent`,
    затем `presentation-html-agent` и `presentation-board-agent`, проверяет оба
    собранных формата и отправляет сценарий методисту.
12. **`exec_examples` не проверял практику.** Для практик без `$`-команд добавлен
    прогон эталонного решения `solutions/<id>` через `dotnet test`; отсутствие
    эталона теперь ошибка, а не молчаливый зелёный.
13. **Визуальная проверка была необязательной.** Job `presentation-visual` теперь
    запускается на каждый push, ставит Chromium и `poppler-utils`; чекер сверяет
    число страниц PDF, пустые страницы и заголовки слайдов.
14. **Замечания методиста по лекции.** Убран `--no-build`, блок `console` стал
    `text`, после вопросов добавлены ответы, ключевые факты получили inline-ссылки
    на Microsoft Learn. Методист recheck-5 — `да`.
15. **Зависимость доски.** `rsvg-convert` (`librsvg2-bin`) описан в
    `docs/pipeline.md` и `templates/presentation-board/README.md`; без него
    генератор встраивает SVG с предупреждением.
16. **Подпись слайда 6.** Добавлен `line-height: 1.3`, PDF пересобран, проверка
    PDF проходит.

### Остаются

1. **`prd=2004` в тестовой системе не подтверждён.** Значение взято по аналогии
   с МДК 01.03 (`2003`); проверить в `prep.scc` из сети колледжа.

Портретная ориентация телефона — ограничение формата 16:9, а не дефект вёрстки:
слайд занимает ширину экрана, сверху и снизу остаются поля. Для полноэкранного
просмотра телефон лучше повернуть.

## Вывод

Пайплайн от этапа 0 до этапа 4 отработал на бесплатной модели. Лекция, практика и
презентация получены, ворота и методист их приняли, CI и Pages зелёные. Качество
для одной лекции предсказуемое: структура и проверки стабильны, основные дефекты
были в инфраструктуре (ворота, PDF, сайт, CI), а не в содержании. Разрывы
автоматизации закрыты: презентации входят в `pipeline.py run`, практика проверяется
по эталону, визуальная проверка обязательна.
