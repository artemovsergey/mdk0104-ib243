import React from 'react';
import { Deck } from '@revealjs/react';
import 'reveal.js/dist/reveal.css';
import './theme.css';
import {
  TitleSlide,
  PlanSlide,
  ThesisSlide,
  CodeSlide,
  CompareSlide,
  StatSlide,
  RecapSlide,
  Notes,
} from './components.jsx';

const config = { width: 1280, height: 720, margin: 0, hash: true, slideNumber: true, controls: true, progress: true, pdfSeparateFragments: false };

export default function App() {
  return (
    <Deck config={config}>
      <section>
        <TitleSlide
          title="Основы C# и .NET: от исходника до типа данных"
          subtitle="МДК 01.04 «Системное программирование» · занятие 1"
          meta="Группа ИБ-243 · 5 семестр · 2 часа · ПК 1.2, ОК 2"
        />
        <Notes>Представиться и назвать результат занятия одной фразой: создать консольный проект, объяснить путь до процессора, выбрать тип и преобразовать значение. 1 минута.</Notes>
      </section>

      <section>
        <PlanSlide
          claim="Маршрут занятия: шесть опор"
          items={[
            'От исходного файла к машинному коду',
            'Переменная, тип и ключевое слово var',
            'Целые числа и переполнение',
            'Дробные числа: double и decimal',
            'Строки, символы и логический тип',
            'Значимые и ссылочные типы, null и преобразования',
          ]}
        />
        <Notes>Показать маршрут, а не пересказывать его. Сказать, что каждый раздел заканчивается вопросом «проверьте себя». 1 минута.</Notes>
      </section>

      <section>
        <ThesisSlide
          claim="Машинный код появляется при запуске, а не при сборке"
          visual="assets/pipeline.svg"
          caption="Roslyn создаёт сборку с IL, CLR загружает её, JIT переводит методы в машинный код"
          points={[
            'Roslyn компилирует все файлы .cs в сборку с IL и метаданными',
            'CLR загружает сборку и передаёт методы JIT-компилятору',
            'Один и тот же .dll работает на Windows и Linux при наличии runtime',
          ]}
        />
        <Notes>Показать стрелками, что машинный код создаётся в момент запуска, а не при сборке. Спросить, почему сборка переносима между платформами. 3 минуты.</Notes>
      </section>

      <section>
        <ThesisSlide
          claim="SDK собирает программу, runtime её запускает"
          points={[
            'SDK — комплект разработчика: CLI, компилятор, шаблоны и среда выполнения',
            'Runtime нужен, чтобы запустить уже готовую сборку',
            'На учебной машине ставят SDK, на рабочем сервере может быть только runtime',
          ]}
        />
        <Notes>Разобрать ошибку «framework не найден»: на машине нет runtime. Спросить, чем отличается сборка от запуска. 2 минуты.</Notes>
      </section>

      <section>
        <CodeSlide
          claim="Тип фиксируется при объявлении, var лишь сокращает запись"
          lang="csharp"
          code={'int apples = 3;\nvar price = 42.50m;\nConsole.WriteLine(price.GetType().Name);'}
          note="Суффикс m делает литерал decimal; GetType().Name печатает Decimal"
          points={[
            'Тип — множество значений, набор операций и объём памяти',
            'var выводит тип из правой части и фиксирует его навсегда',
          ]}
        />
        <Notes>Спросить до запуска, какой тип у price. Показать, что var x; без значения не компилируется (CS0818). 4 минуты.</Notes>
      </section>

      <section>
        <StatSlide
          claim="int покрывает примерно ±2,1 млрд значений"
          value="±2,1"
          unit="млрд"
          caption="int: 32 бита, −2 147 483 648..2 147 483 647; long: 64 бита; byte: 8 бит, 0..255; границы — int.MinValue и int.MaxValue"
        />
        <Notes>Спросить, сколько значений хранит byte и почему 2^8 = 256. Связать число бит с диапазоном. 3 минуты.</Notes>
      </section>

      <section>
        <CompareSlide
          claim="Переполнение заворачивает значение, checked бросает исключение"
          bad={{
            code: 'int max = int.MaxValue;\nConsole.WriteLine(max + 1);\n// -2147483648',
            why: 'unchecked по умолчанию: старшие биты отбрасываются, число заворачивается',
          }}
          good={{
            code: 'try\n{\n    Console.WriteLine(checked(max + 1));\n}\ncatch (OverflowException)\n{\n    Console.WriteLine("OverflowException");\n}',
            why: 'checked включает проверку и бросает OverflowException',
          }}
          points={['int.MaxValue + 1 не компилируется: константы проверяются при сборке']}
        />
        <Notes>Показать оба вывода из прогона samples/integers. Объяснить, почему литералы ловит компилятор, а переменную — среда выполнения. 4 минуты.</Notes>
      </section>

      <section>
        <CompareSlide
          claim="decimal хранит десятичную дробь точно, double — приближённо"
          bad={{
            code: 'double a = 0.1, b = 0.2;\nConsole.WriteLine(a + b == 0.3);\n// False',
            why: '0.1 + 0.2 = 0.30000000000000004: двоичная дробь хранится приближённо',
          }}
          good={{
            code: 'decimal c = 0.1m, d = 0.2m;\nConsole.WriteLine(c + d == 0.3m);\n// True',
            why: 'decimal хранит десятичные цифры, сумма равна ровно 0.3',
          }}
          points={[
            'double и float хранят двоичную дробь по стандарту IEEE 754',
            'Для денег берут decimal, для измерений — double',
          ]}
        />
        <Notes>Показать прогон samples/numbers: False для double и True для decimal. Спросить, какой тип выбрать для цены товара. 4 минуты.</Notes>
      </section>

      <section>
        <ThesisSlide
          claim="Строка — ссылочный и неизменяемый тип"
          points={[
            'string — последовательность char, char — один символ UTF-16',
            'ToUpper, Replace и Trim возвращают новую строку',
            'Оператор == сравнивает содержимое, ReferenceEquals — ссылки',
            'В цикле из тысяч склеек нужен StringBuilder',
          ]}
        />
        <Notes>Показать samples/strings: a == b даёт True, ReferenceEquals — False. Спросить, что станет с исходной строкой после Trim. 4 минуты.</Notes>
      </section>

      <section>
        <ThesisSlide
          claim="Значимый тип копирует значение, ссылочный — ссылку"
          visual="assets/value-reference.svg"
          caption="Слева две независимые ячейки int, справа две ссылки на один массив"
          points={[
            'int y = x создаёт вторую независимую ячейку',
            'int[] second = first копирует ссылку на один массив',
            'Упаковка (boxing) копирует значение в объект в куче',
          ]}
        />
        <Notes>Показать samples/references: y = 20 не меняет x, а second[0] = 99 видно через first[0]. Связать вывод со схемой. 4 минуты.</Notes>
      </section>

      <section>
        <CodeSlide
          claim="int? добавляет к числу состояние «значения нет»"
          lang="csharp"
          code={'int? maybe = null;\nConsole.WriteLine(maybe.HasValue);\nConsole.WriteLine(maybe.GetValueOrDefault());\n\nmaybe = 42;\nif (maybe is int value)\n{\n    Console.WriteLine(value * 2);\n}'}
          note="HasValue = False, GetValueOrDefault = 0, затем 84"
          points={['null допустим для ссылочных типов; для значимых нужна обёртка Nullable<T>']}
        />
        <Notes>Показать samples/references: HasValue False, GetValueOrDefault 0, затем 84. Предупредить: Value без проверки бросает InvalidOperationException. 3 минуты.</Notes>
      </section>

      <section>
        <CompareSlide
          claim="Приведение отбрасывает дробь, Convert округляет"
          bad={{
            code: 'double d = 3.9;\nint truncated = (int)d;\nConsole.WriteLine(truncated); // 3',
            why: 'Явное приведение отбрасывает дробную часть',
          }}
          good={{
            code: 'Console.WriteLine(Convert.ToInt32(2.5)); // 2\nConsole.WriteLine(Convert.ToInt32(3.5)); // 4',
            why: 'Convert округляет к ближайшему целому, при равенстве — к чётному',
          }}
          points={[
            'Неявное int → long расширяет диапазон без потерь',
            '(byte)300 в unchecked даёт 44, в checked бросает OverflowException',
          ]}
        />
        <Notes>Показать прогон samples/conversions. Спросить, чем (int)3.9 отличается от Convert.ToInt32(3.9). 4 минуты.</Notes>
      </section>

      <section>
        <CodeSlide
          claim="TryParse превращает ошибку ввода в обычный сценарий"
          lang="csharp"
          code={'bool ok = int.TryParse("сорок", out int bad);\nConsole.WriteLine($"{ok} {bad}");'}
          note="TryParse возвращает false и не бросает исключение; bad получает 0"
          points={[
            'Parse бросает FormatException на нечисловом вводе',
            'Для ввода с клавиатуры выбирайте TryParse',
          ]}
        />
        <Notes>Показать вывод False 0. Спросить, почему ввод от человека — ожидаемая ошибка, а не авария. 3 минуты.</Notes>
      </section>

      <section>
        <RecapSlide
          points={[
            'C# компилируется в IL, машинный код создаёт CLR при запуске',
            'SDK нужен для сборки, runtime — для запуска',
            'Тип фиксируется при объявлении, var выводит его из правой части',
            'double приближённый, decimal — для денег',
            'Значимый тип копирует значение, ссылочный — ссылку',
            'Для ввода используют TryParse',
          ]}
        />
        <Notes>Связать с практикой: там эти же темы проверяются запуском. Дать контрольные вопросы из лекции. 2 минуты.</Notes>
      </section>
    </Deck>
  );
}
