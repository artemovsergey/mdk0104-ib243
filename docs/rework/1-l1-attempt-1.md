# Доработка: 1-l1

- Этап: 4 — материалы занятий
- Артефакт: `course/chapter-01/lecture-01.md`
- Попытка: 1
- Отчёт проверки: `нет`

## Причина возврата

ворота этапа не пройдены

## Что показали ворота и проверка

```text
se/chapter-02/practice-03.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-02/practice-04.md: материал написан, но planned не false
ERROR   course/chapter-02/practice-04.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-02/practice-04.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-02/practice-05.md: материал написан, но planned не false
ERROR   course/chapter-02/practice-05.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-02/practice-05.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-03/lecture-04.md: материал написан, но planned не false
ERROR   course/chapter-03/lecture-04.md: лекция короче 6 КБ (0 КБ): мало содержания
ERROR   course/chapter-03/lecture-04.md: содержательных разделов 0, норма 4–10
ERROR   course/chapter-03/lecture-04.md: нет раздела «## План лекции»
ERROR   course/chapter-03/lecture-04.md: нет раздела «## Контрольные вопросы»
ERROR   course/chapter-03/lecture-04.md: контрольных вопросов 0, нужно не меньше 5
ERROR   course/chapter-03/lecture-04.md: нет ни одного блока кода: лекция без примеров не объясняет
ERROR   course/chapter-03/practice-06.md: материал написан, но planned не false
ERROR   course/chapter-03/practice-06.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-03/practice-06.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-03/practice-07.md: материал написан, но planned не false
ERROR   course/chapter-03/practice-07.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-03/practice-07.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-03/practice-08.md: материал написан, но planned не false
ERROR   course/chapter-03/practice-08.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-03/practice-08.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-04/lecture-05.md: материал написан, но planned не false
ERROR   course/chapter-04/lecture-05.md: лекция короче 6 КБ (0 КБ): мало содержания
ERROR   course/chapter-04/lecture-05.md: содержательных разделов 0, норма 4–10
ERROR   course/chapter-04/lecture-05.md: нет раздела «## План лекции»
ERROR   course/chapter-04/lecture-05.md: нет раздела «## Контрольные вопросы»
ERROR   course/chapter-04/lecture-05.md: контрольных вопросов 0, нужно не меньше 5
ERROR   course/chapter-04/lecture-05.md: нет ни одного блока кода: лекция без примеров не объясняет
ERROR   course/chapter-04/practice-09.md: материал написан, но planned не false
ERROR   course/chapter-04/practice-09.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-04/practice-09.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-04/practice-10.md: материал написан, но planned не false
ERROR   course/chapter-04/practice-10.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-04/practice-10.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-04/practice-11.md: материал написан, но planned не false
ERROR   course/chapter-04/practice-11.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-04/practice-11.md: нет секции «## Пошаговая реализация»
ERROR   course/chapter-04/practice-12.md: материал написан, но planned не false
ERROR   course/chapter-04/practice-12.md: практика короче 4 КБ (0 КБ): мало содержания
ERROR   course/chapter-04/practice-12.md: нет секции «## Пошаговая реализация»
WARNING course/chapter-01/lecture-01.md: презентация ещё не написана: course/chapter-01/presentation-01.md
WARNING course/chapter-01/lecture-02.md: презентация ещё не написана: course/chapter-01/presentation-03.md
WARNING course/chapter-02/lecture-03.md: презентация ещё не написана: course/chapter-02/presentation-06.md
WARNING course/chapter-03/lecture-04.md: презентация ещё не написана: course/chapter-03/presentation-10.md
WARNING course/chapter-04/lecture-05.md: презентация ещё не написана: course/chapter-04/presentation-14.md
Материалы: ошибок 67, предупреждений 5
```

## Что сделать

1. Прочитай причину и замечания выше.
2. Исправь артефакт `course/chapter-01/lecture-01.md` и связанные с ним файлы.
3. Не правь `plan.yml` руками: он собирается из `ktp.yml` и frontmatter.
4. После правки запусти `python3 scripts/pipeline.py next --apply`.
