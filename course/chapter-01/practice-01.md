---
id: "1-p1"
kind: practice
number: 2
title: "Работа с типами данных и преобразованиями"
hours: 2
prerequisites: ["1-l1"]
outcomes: ["ПК 1.2", "ОК 2"]
sources:
- csharp-numeric-conversions
- csharp-checked
- csharp-floating-point-types
- csharp-string-to-number
- dotnet-math-round
file: "course/chapter-01/practice-01.md"
presentation: "course/chapter-01/presentation-02.md"
planned: false
---

# Практическая работа 1. Работа с типами данных и преобразованиями

**Тема:** разбор строк, денежные вычисления, nullable-значения и защита от
переполнения в C#.  
**Аудитория:** группа ИБ-243, специальность 09.02.07.  
**Время:** 2 часа.  
**Номер занятия:** 2. **Номер практической работы:** 1.  
**Среда:** .NET SDK 10.0, терминал.  
**Пререквизиты:** [лекция 1 «Основы C# и .NET, типы данных»](lecture-01.md).

## Цель работы

Собрать консольное приложение для расчёта стоимости заказа и библиотеку
расчётов к нему. Научиться отличать разбор строки от преобразования типа,
считать деньги в `decimal`, представлять отсутствующую скидку через `decimal?`
и обнаруживать переполнение через `checked`. Результат проверяется
xUnit-тестами и кодами возврата консольного приложения.

## Что должно получиться

К концу занятия в каталоге `order-app/` лежит решение `CatalogOrder.slnx`
из трёх проектов и скрипта проверки:

- `src/CatalogOrder` — библиотека с классом `OrderCalculator`;
- `src/OrderApp` — консольное приложение с контрактом `OK`/`ERR`;
- `tests/CatalogOrder.Tests` — приёмочные тесты;
- `check-variants.sh` — прогон пятнадцати наборов данных.

Команда `dotnet test CatalogOrder.slnx --nologo` показывает 51 пройденный
тест, а консольное приложение возвращает код 0 при корректном вводе и коды
2 или 3 при ошибке.

## Теоретическая часть

В лекции разобраны пять инструментов, на которых держится эта работа.
`int.TryParse` и `decimal.TryParse` не выбрасывают исключение, а возвращают
`bool` и записывают результат в параметр `out`: это позволяет отличить
неверный ввод от нулевого значения. Деньги считаются в `decimal`, потому что
`double` хранит двоичную дробь и накапливает ошибку округления. `Math.Round`
по умолчанию использует банковское округление `ToEven`, поэтому для чеков
явно указывают `MidpointRounding.AwayFromZero`. Наконец, `checked` превращает
тихое переполнение в `OverflowException`, а `decimal?` отличает скидку
«0 процентов» от скидки «не указана».

`ToEven` округляет половину к ближайшему чётному: `10.005` превращается в
`10.00`, а не в `10.01`. У `double` та же десятичная дробь хранится
приближённо: `0.1 + 0.2` даёт `0.30000000000000004`, поэтому деньги в нём не
считают. Тесты написаны на xUnit: `[Fact]` — один тест, `[Theory]` с
`[InlineData]` — один метод с несколькими наборами, `Assert.*` сравнивает
фактическое значение с ожидаемым.

Подробный разбор типов, преобразований и `checked` — в
[лекции 1](lecture-01.md), разделы 3–6.

## Пошаговая реализация

### Шаг 1. Создайте решение и три проекта

**Зачем:** разделить библиотеку расчётов, консольный интерфейс и тесты.
Библиотеку можно будет подключить к другому приложению, не копируя код.

**Выполните:**

```bash
mkdir order-app
cd order-app
dotnet new sln -n CatalogOrder
dotnet new classlib -n CatalogOrder -o src/CatalogOrder -f net10.0 --no-restore
dotnet new console -n OrderApp -o src/OrderApp -f net10.0 --no-restore
dotnet new xunit -n CatalogOrder.Tests \
  -o tests/CatalogOrder.Tests -f net10.0 --no-restore
dotnet sln add src/CatalogOrder/CatalogOrder.csproj \
  src/OrderApp/OrderApp.csproj \
  tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj
dotnet add src/OrderApp/OrderApp.csproj \
  reference src/CatalogOrder/CatalogOrder.csproj
dotnet add tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj \
  reference src/CatalogOrder/CatalogOrder.csproj
rm src/CatalogOrder/Class1.cs
dotnet build CatalogOrder.slnx --nologo -v q
```

**Ожидаемый вывод:**

```text
The template "Solution File" was created successfully.
The template "Class Library" was created successfully.
The template "Console App" was created successfully.
The template "xUnit Test Project" was created successfully.
Project `src/CatalogOrder/CatalogOrder.csproj` added to the solution.
Project `src/OrderApp/OrderApp.csproj` added to the solution.
Project `tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj` added to the
solution.
Reference `..\CatalogOrder\CatalogOrder.csproj` added to the project.
Reference `..\..\src\CatalogOrder\CatalogOrder.csproj` added to the project.
Build succeeded.
    0 Warning(s)
    0 Error(s)

Time Elapsed 00:00:02.08
```

Длинная строка о проекте тестов перенесена по границе страницы. Значение
`Time Elapsed` зависит от машины: сверяйте `0 Warning(s)` и `0 Error(s)`.

**Проверка:** команда `dotnet build` завершилась кодом 0, в каталоге
`tests/CatalogOrder.Tests` есть файл `UnitTest1.cs`, а в
`src/CatalogOrder` не осталось `Class1.cs`. Файл `UnitTest1.cs` пока
оставьте: его заменит файл тестов на следующем шаге.

**Скриншот:** ![Создание решения и трёх проектов](assets/screenshots/1-p1/step01-create-projects.png) —
фактический прогон создания решения, проектов и добавления ссылок.

**Если пошло не так:** в .NET 10 команда `dotnet new sln` создаёт
`CatalogOrder.slnx`, а не `CatalogOrder.sln`. Если вы указали старое имя
файла, `dotnet build` не найдёт решение. Проверьте имя командой `ls`.

### Шаг 2. Разберите количество и цену без исключений

**Зачем:** пользователь вводит строки, а не числа. `Parse` на неверной строке
завершает программу исключением, `TryParse` возвращает `false`, и приложение
само решает, что показать.

**Выполните:** удалите `tests/CatalogOrder.Tests/UnitTest1.cs` и создайте
файл `tests/CatalogOrder.Tests/OrderCalculatorTests.cs`:

```csharp
using System.Globalization;
using CatalogOrder;

namespace CatalogOrder.Tests;

public class OrderCalculatorTests
{
    private static readonly CultureInfo Inv = CultureInfo.InvariantCulture;

    [Theory]
    [InlineData("1", 1)]
    [InlineData("42", 42)]
    [InlineData("1000", 1000)]
    public void TryParseQuantity_accepts_valid(string text, int expected)
    {
        bool ok = OrderCalculator.TryParseQuantity(text, out int actual);

        Assert.True(ok);
        Assert.Equal(expected, actual);
    }

    [Theory]
    [InlineData("0")]
    [InlineData("1001")]
    [InlineData("-3")]
    [InlineData("2.5")]
    [InlineData("много")]
    [InlineData("")]
    [InlineData(null)]
    public void TryParseQuantity_rejects_invalid(string? text)
    {
        Assert.False(OrderCalculator.TryParseQuantity(text, out _));
    }

    [Theory]
    [InlineData("0", "0")]
    [InlineData("199.90", "199.90")]
    [InlineData("1250.5", "1250.5")]
    public void TryParsePrice_accepts_valid(string text, string expected)
    {
        bool ok = OrderCalculator.TryParsePrice(text, out decimal actual);

        Assert.True(ok);
        Assert.Equal(decimal.Parse(expected, Inv), actual);
    }

    [Theory]
    [InlineData("-1")]
    [InlineData("1,5")]
    [InlineData("abc")]
    [InlineData("")]
    public void TryParsePrice_rejects_invalid(string text)
    {
        Assert.False(OrderCalculator.TryParsePrice(text, out _));
    }
}
```

Теперь создайте `src/CatalogOrder/OrderCalculator.cs`:

```csharp
using System.Globalization;

namespace CatalogOrder;

public static class OrderCalculator
{
    public const int MaxQuantity = 1000;

    public static bool TryParseQuantity(string? text, out int quantity)
    {
        bool parsed = int.TryParse(
            text,
            NumberStyles.AllowLeadingSign,
            CultureInfo.InvariantCulture,
            out quantity);

        return parsed && quantity is >= 1 and <= MaxQuantity;
    }

    public static bool TryParsePrice(string? text, out decimal price)
    {
        bool parsed = decimal.TryParse(
            text,
            NumberStyles.AllowLeadingSign | NumberStyles.AllowDecimalPoint,
            CultureInfo.InvariantCulture,
            out price);

        return parsed && price >= 0m;
    }
}
```

**Ожидаемый вывод:**

```text
Passed! - Failed: 0, Passed: 17, Skipped: 0, Total: 17, Duration: 65 ms
```

В блоках вывода `dotnet test` несколько пробелов между колонками сжаты до
одного, чтобы строки помещались на странице. Перед строкой `Passed!`
печатаются `Test run for ...` и `A total of 1 test files ...`, а после неё —
имя сборки; эти строки зависят от машины и версии SDK. Сверяйте строку
`Passed!` и счётчики, а не весь блок.

**Проверка:** запустите тесты только по разбору:

```bash
dotnet test tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj \
  --nologo -v q --filter "FullyQualifiedName~TryParse"
```

Счётчик `Passed` равен 17. Фильтр `FullyQualifiedName~TryParse` выбирает
тесты, в полном имени которых встречается `TryParse`: знак `~` означает
подстроку. Число миллисекунд зависит от машины, остальные поля совпадают.

**Скриншот:** ![Разбор количества и цены, 17 тестов](assets/screenshots/1-p1/step02-parse.png) — фактический
прогон с `Passed: 17`.

**Если пошло не так:** цена `1,5` не проходит, потому что разбор идёт с
`CultureInfo.InvariantCulture`, где десятичный разделитель — точка.
Запятая в этой работе считается ошибкой ввода: так каталог не зависит от
языка системы. Верхняя граница `1000` включается, а `1001` — нет: проверьте
условие `quantity <= MaxQuantity`.

### Шаг 3. Посчитайте стоимость со скидкой и округлите до копеек

**Зачем:** итог заказа — денежная величина. Ошибка в округлении на копейку
в одном заказе превращается в расхождение в отчёте за месяц.

**Выполните:** добавьте в класс `OrderCalculatorTests` три метода тестов:

```csharp
    [Theory]
    [InlineData(3, "199.90", "10", "539.73")]
    [InlineData(1, "10.005", "0", "10.01")]
    [InlineData(2, "100", "50", "100.00")]
    public void CalculateTotal_applies_discount_and_rounds(
        int quantity, string price, string discount, string expected)
    {
        decimal total = OrderCalculator.CalculateTotal(
            quantity,
            decimal.Parse(price, Inv),
            decimal.Parse(discount, Inv));

        Assert.Equal(decimal.Parse(expected, Inv), total);
    }

    [Theory]
    [InlineData(0, "10", "0")]
    [InlineData(1001, "10", "0")]
    [InlineData(1, "-1", "0")]
    [InlineData(1, "10", "101")]
    public void CalculateTotal_rejects_out_of_range(
        int quantity, string price, string discount)
    {
        Assert.Throws<ArgumentOutOfRangeException>(() =>
            OrderCalculator.CalculateTotal(
                quantity,
                decimal.Parse(price, Inv),
                decimal.Parse(discount, Inv)));
    }

    [Theory]
    [InlineData("1234.5", "1234.50")]
    [InlineData("0", "0.00")]
    public void FormatTotal_uses_two_decimals(string value, string expected)
    {
        Assert.Equal(
            expected,
            OrderCalculator.FormatTotal(decimal.Parse(value, Inv)));
    }
```

Добавьте в `OrderCalculator` методы расчёта и форматирования:

```csharp
    public static decimal CalculateTotal(
        int quantity, decimal unitPrice, decimal discountPercent)
    {
        if (quantity is < 1 or > MaxQuantity)
        {
            throw new ArgumentOutOfRangeException(nameof(quantity));
        }

        if (unitPrice < 0m)
        {
            throw new ArgumentOutOfRangeException(nameof(unitPrice));
        }

        if (discountPercent is < 0m or > 100m)
        {
            throw new ArgumentOutOfRangeException(nameof(discountPercent));
        }

        decimal gross = quantity * unitPrice;
        decimal total = gross * (100m - discountPercent) / 100m;

        return Math.Round(total, 2, MidpointRounding.AwayFromZero);
    }

    public static string FormatTotal(decimal total)
    {
        return total.ToString("0.00", CultureInfo.InvariantCulture);
    }
```

**Ожидаемый вывод:**

```text
Passed! - Failed: 0, Passed: 9, Skipped: 0, Total: 9, Duration: 48 ms
```

**Проверка:** запустите тесты расчёта и формата:

```bash
dotnet test tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj \
  --nologo -v q \
  --filter "FullyQualifiedName~CalculateTotal|FullyQualifiedName~FormatTotal"
```

Счётчик `Passed` равен 9: семь проверок `CalculateTotal` и две
`FormatTotal`.

**Скриншот:** ![Расчёт стоимости и формата, 9 тестов](assets/screenshots/1-p1/step03-total.png) — фактический
прогон с `Passed: 9`.

**Если пошло не так:** если `1 × 10.005` даёт `10.00`, вы оставили
округление по умолчанию. `Math.Round(10.005m, 2)` использует `ToEven` и
округляет к чётному; нужен третий аргумент `MidpointRounding.AwayFromZero`.

### Шаг 4. Отделите отсутствующую скидку от нулевой

**Зачем:** скидка `0` — это решение магазина, а `null` — отсутствие данных.
Если вернуть `0` в обоих случаях, программа не сможет сообщить об ошибке
ввода и молча посчитает заказ без скидки.

**Выполните:** добавьте в `OrderCalculatorTests` восемь проверок скидки:

```csharp
    [Theory]
    [InlineData("0", "0")]
    [InlineData("12.5", "12.5")]
    [InlineData("100", "100")]
    public void ParseDiscount_returns_value(string text, string expected)
    {
        Assert.Equal(
            decimal.Parse(expected, Inv),
            OrderCalculator.ParseDiscount(text));
    }

    [Theory]
    [InlineData("-1")]
    [InlineData("100.01")]
    [InlineData("abc")]
    [InlineData("")]
    [InlineData(null)]
    public void ParseDiscount_returns_null_for_invalid(string? text)
    {
        Assert.Null(OrderCalculator.ParseDiscount(text));
    }
```

Добавьте метод в `OrderCalculator`:

```csharp
    public static decimal? ParseDiscount(string? text)
    {
        bool parsed = decimal.TryParse(
            text,
            NumberStyles.AllowLeadingSign | NumberStyles.AllowDecimalPoint,
            CultureInfo.InvariantCulture,
            out decimal discount);

        if (!parsed || discount < 0m || discount > 100m)
        {
            return null;
        }

        return discount;
    }
```

**Ожидаемый вывод:**

```text
Passed! - Failed: 0, Passed: 8, Skipped: 0, Total: 8, Duration: 41 ms
```

**Проверка:** запустите тесты скидки:

```bash
dotnet test tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj \
  --nologo -v q --filter "FullyQualifiedName~ParseDiscount"
```

Счётчик `Passed` равен 8.

**Скриншот:** ![Разбор скидки, 8 тестов](assets/screenshots/1-p1/step04-discount.png) — фактический
прогон с `Passed: 8`.

**Если пошло не так:** `Assert.Null` падает, если метод возвращает `0m`:
`0m` — значимый тип, он никогда не равен `null`. Возвращайте `decimal?` и
`null` в ветке ошибки. Если `100.01` проходит, проверьте верхнюю границу:
она включает ровно `100`.

### Шаг 5. Защитите сложение количеств от переполнения

**Зачем:** `int` хранит примерно два миллиарда. При сложении двух больших
чисел результат молча «заворачивается», и заказ получает отрицательное
количество. `checked` превращает это в исключение, которое видно в тестах.

**Выполните:** добавьте два теста:

```csharp
    [Fact]
    public void AddQuantities_sums_values()
    {
        Assert.Equal(5, OrderCalculator.AddQuantities(2, 3));
    }

    [Fact]
    public void AddQuantities_throws_on_overflow()
    {
        Assert.Throws<OverflowException>(() =>
            OrderCalculator.AddQuantities(int.MaxValue, 1));
    }
```

Добавьте метод:

```csharp
    public static int AddQuantities(int first, int second)
    {
        return checked(first + second);
    }
```

**Ожидаемый вывод:**

```text
Passed! - Failed: 0, Passed: 2, Skipped: 0, Total: 2, Duration: 31 ms
```

**Проверка:** запустите тесты сложения:

```bash
dotnet test tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj \
  --nologo -v q --filter "FullyQualifiedName~AddQuantities"
```

Счётчик `Passed` равен 2.

**Скриншот:** ![Сложение с проверкой переполнения, 2 теста](assets/screenshots/1-p1/step05-checked.png) — фактический
прогон с `Passed: 2`.

**Если пошло не так:** без `checked` второй тест падает на `Assert.Throws`:
исключения нет, а сумма равна `int.MinValue`. Не ловите `OverflowException`
внутри метода: по контракту ошибка должна дойти до вызывающего кода.

### Шаг 6. Соберите консольный контракт

**Зачем:** тесты проверяют методы, но пользователь запускает программу.
Коды возврата позволяют скрипту отличить успешный расчёт от неверного ввода
без разбора текста.

**Выполните:** замените `src/OrderApp/Program.cs`:

```csharp
using CatalogOrder;

if (args.Length != 3)
{
    Console.WriteLine("ERR args");
    return 3;
}

if (!OrderCalculator.TryParseQuantity(args[0], out int quantity))
{
    Console.WriteLine("ERR quantity");
    return 2;
}

if (!OrderCalculator.TryParsePrice(args[1], out decimal price))
{
    Console.WriteLine("ERR price");
    return 2;
}

decimal? discount = OrderCalculator.ParseDiscount(args[2]);
if (discount is null)
{
    Console.WriteLine("ERR discount");
    return 2;
}

decimal total = OrderCalculator.CalculateTotal(
    quantity, price, discount.Value);
Console.WriteLine($"OK {OrderCalculator.FormatTotal(total)}");
return 0;
```

**Ожидаемый вывод:**

```text
OK 539.73
ERR quantity
exit=2
ERR price
exit=2
ERR discount
exit=2
ERR args
exit=3
```

**Проверка:** выполните пять запусков и сравните текст и коды возврата:

```bash
dotnet run --project src/OrderApp -- 3 199.90 10
dotnet run --project src/OrderApp -- 0 10 0; echo "exit=$?"
dotnet run --project src/OrderApp -- 2 abc 0; echo "exit=$?"
dotnet run --project src/OrderApp -- 2 10 101; echo "exit=$?"
dotnet run --project src/OrderApp --; echo "exit=$?"
```

Первый запуск печатает `OK 539.73` и завершается кодом 0. Три запуска с
неверными аргументами печатают `ERR` и `exit=2`. Запуск без аргументов
печатает `ERR args` и `exit=3`.

**Скриншот:** ![Консольный контракт и коды возврата](assets/screenshots/1-p1/step06-console.png) — фактический
прогон пяти команд с сообщениями и кодами возврата.

**Если пошло не так:** `dotnet run` возвращает код 1, если не собрался
проект. Сначала выполните `dotnet build`. Если `exit=0` при неверном вводе,
проверьте, что `return` стоит после каждого `Console.WriteLine`, а не только
в конце файла.

### Шаг 7. Прогоните полный набор и пятнадцать наборов данных

**Зачем:** отдельные фильтры не видят конфликтов между методами. Полный
прогон проверяет весь контракт, а скрипт — пятнадцать вариантов задания,
чтобы расчёт не зависел от одного удачного примера.

**Выполните:** добавьте в `OrderCalculatorTests` последний тест с пятнадцатью
наборами:

```csharp
    [Theory]
    [InlineData("3", "199.90", "10", "539.73")]
    [InlineData("2", "4500.00", "5", "8550.00")]
    [InlineData("12", "45.50", "0", "546.00")]
    [InlineData("7", "89.99", "15", "535.44")]
    [InlineData("1", "12999.99", "20", "10399.99")]
    [InlineData("4", "1250.50", "12.5", "4376.75")]
    [InlineData("5", "640.00", "7", "2976.00")]
    [InlineData("25", "380.40", "10", "8559.00")]
    [InlineData("9", "275.00", "0", "2475.00")]
    [InlineData("3", "99.99", "33", "200.98")]
    [InlineData("2", "3499.00", "25", "5248.50")]
    [InlineData("6", "780.25", "15", "3979.28")]
    [InlineData("10", "59.90", "5", "569.05")]
    [InlineData("1", "24999.00", "30", "17499.30")]
    [InlineData("8", "420.75", "20", "2692.80")]
    public void Variant_fixture_matches_contract(
        string quantityText, string priceText,
        string discountText, string expected)
    {
        Assert.True(OrderCalculator.TryParseQuantity(
            quantityText, out int quantity));
        Assert.True(OrderCalculator.TryParsePrice(
            priceText, out decimal price));

        decimal? discount = OrderCalculator.ParseDiscount(discountText);
        Assert.NotNull(discount);

        decimal total = OrderCalculator.CalculateTotal(
            quantity, price, discount.Value);

        Assert.Equal(expected, OrderCalculator.FormatTotal(total));
    }
```

Создайте в корне `order-app/` файл `check-variants.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

while read -r quantity price discount expected; do
    actual=$(dotnet run --project src/OrderApp --no-build -- \
        "$quantity" "$price" "$discount")
    if [ "$actual" != "OK $expected" ]; then
        echo "FAIL $quantity $price $discount: $actual"
        exit 1
    fi
    printf '%-3s %-8s %-4s -> %s\n' \
        "$quantity" "$price" "$discount" "$actual"
done <<'EOF'
3 199.90 10 539.73
2 4500.00 5 8550.00
12 45.50 0 546.00
7 89.99 15 535.44
1 12999.99 20 10399.99
4 1250.50 12.5 4376.75
5 640.00 7 2976.00
25 380.40 10 8559.00
9 275.00 0 2475.00
3 99.99 33 200.98
2 3499.00 25 5248.50
6 780.25 15 3979.28
10 59.90 5 569.05
1 24999.00 30 17499.30
8 420.75 20 2692.80
EOF
```

**Ожидаемый вывод:**

```text
Passed! - Failed: 0, Passed: 51, Skipped: 0, Total: 51, Duration: 130 ms
3   199.90   10   -> OK 539.73
2   4500.00  5    -> OK 8550.00
12  45.50    0    -> OK 546.00
7   89.99    15   -> OK 535.44
1   12999.99 20   -> OK 10399.99
4   1250.50  12.5 -> OK 4376.75
5   640.00   7    -> OK 2976.00
25  380.40   10   -> OK 8559.00
9   275.00   0    -> OK 2475.00
3   99.99    33   -> OK 200.98
2   3499.00  25   -> OK 5248.50
6   780.25   15   -> OK 3979.28
10  59.90    5    -> OK 569.05
1   24999.00 30   -> OK 17499.30
8   420.75   20   -> OK 2692.80
```

**Проверка:** выполните полный прогон и скрипт:

```bash
dotnet build CatalogOrder.slnx --nologo -v q
dotnet test CatalogOrder.slnx --nologo -v q
bash check-variants.sh
```

Сборка нужна скрипту: он запускает приложение с `--no-build`. Все 51 тест
зелёные, скрипт печатает пятнадцать строк `OK` и завершается кодом 0.

**Скриншот:** ![Полный прогон и пятнадцать наборов](assets/screenshots/1-p1/step07-full.png) — фактический
прогон полного набора и всех пятнадцати наборов данных.

**Если пошло не так:** `check-variants.sh` использует `--no-build`, поэтому
сначала должен пройти `dotnet build`. Если одна строка расходится,
сравните её с таблицей вариантов ниже: ввод и ожидаемый итог должны
совпадать до копейки.

### Шаг 8. Оформите репозиторий и README

**Зачем:** преподаватель проверяет работу по репозиторию, а не по папке на
рабочем столе. `.gitignore` не даёт попасть в историю каталогам сборки, а
README фиксирует команды запуска и ответы на контрольные вопросы.

**Выполните:** в каталоге `order-app/`:

```bash
git init -b main
printf 'bin/\nobj/\n' > .gitignore
cat > README.md <<'EOF'
# Расчёт заказа

## Команды

dotnet build CatalogOrder.slnx
dotnet test CatalogOrder.slnx --nologo
dotnet run --project src/OrderApp -- 3 199.90 10
EOF
git add .
git status --short
```

**Ожидаемый вывод:**

```text
A  .gitignore
A  CatalogOrder.slnx
A  README.md
A  check-variants.sh
A  src/CatalogOrder/CatalogOrder.csproj
A  src/CatalogOrder/OrderCalculator.cs
A  src/OrderApp/OrderApp.csproj
A  src/OrderApp/Program.cs
A  tests/CatalogOrder.Tests/CatalogOrder.Tests.csproj
A  tests/CatalogOrder.Tests/OrderCalculatorTests.cs
```

Команда `git init` печатает путь к созданному каталогу `.git`, в списке
`git status` его нет.

**Проверка:** в выводе `git status --short` нет строк с `bin/` и `obj/`.
Команда `cat README.md` показывает три команды запуска. Допишите в README
раздел «Контрольные вопросы» и ответы на шесть вопросов списком 1–6, затем
выполните `git add README.md`: статус снова станет `A  README.md`.

**Скриншот:** ![Репозиторий, .gitignore и README](assets/screenshots/1-p1/step08-repo.png) — фактический
прогон инициализации репозитория и списка файлов после `git add`.

**Если пошло не так:** сообщение `fatal: not a git repository` означает, что
команда выполнена вне `order-app/`. Если в `git status` появились `bin/` или
`obj/`, проверьте имя файла `.gitignore` и правило `bin/` без ведущего
слеша: оно действует на все каталоги проекта.

## Варианты заданий

Номер варианта соответствует бригаде. Ввод — три аргумента командной
строки: количество, цена за единицу, скидка в процентах. Ожидаемый вывод —
то, что печатает `OrderApp` при корректном вводе.

| № | Ввод: количество цена скидка | Ожидаемый вывод | Предметная область | Что дополнительно проверить |
|---|---|---|---|---|
| 1 | 3 199.90 10 | OK 539.73 | Канцелярия | Скидка 10 процентов, ровный итог |
| 2 | 2 4500.00 5 | OK 8550.00 | Компьютерная техника | Нулевые копейки в итоге |
| 3 | 12 45.50 0 | OK 546.00 | Расходные материалы | Скидка 0 не равна отсутствию скидки |
| 4 | 7 89.99 15 | OK 535.44 | Учебные пособия | Округление до копеек |
| 5 | 1 12999.99 20 | OK 10399.99 | Монитор | Крупная цена, скидка 20 |
| 6 | 4 1250.50 12.5 | OK 4376.75 | Мебель | Дробная скидка |
| 7 | 5 640.00 7 | OK 2976.00 | Клавиатуры | Скидка 7 процентов |
| 8 | 25 380.40 10 | OK 8559.00 | Кабели | Большое количество |
| 9 | 9 275.00 0 | OK 2475.00 | Роутеры | Скидка 0 |
| 10 | 3 99.99 33 | OK 200.98 | Чехлы | Округление вверх |
| 11 | 2 3499.00 25 | OK 5248.50 | Планшеты | Итог с 50 копейками |
| 12 | 6 780.25 15 | OK 3979.28 | Принтеры | Половина копейки округляется вверх |
| 13 | 10 59.90 5 | OK 569.05 | Мыши | Малая цена |
| 14 | 1 24999.00 30 | OK 17499.30 | Ноутбук | Максимальная скидка варианта |
| 15 | 8 420.75 20 | OK 2692.80 | Проекторы | Дробная цена и скидка |

Для каждого варианта дополнительно проверьте отказ: количество `0`,
цена `abc`, скидка `101` и два аргумента вместо трёх. Программа должна
напечатать `ERR quantity`, `ERR price`, `ERR discount` и `ERR args`
соответственно.

## Критерии оценки

| Критерий | Баллы | Что проверяется |
|---|---|---|
| Сборка, структура и репозиторий | 10 | Три проекта, ссылки, `.gitignore`, README |
| Разбор количества и цены | 15 | `TryParse` без исключений, диапазон 1–1000, цена неотрицательна |
| Расчёт стоимости и округление | 20 | `decimal`, скидка, `AwayFromZero`, формат `0.00` |
| Скидка как nullable-значение | 10 | `decimal?`, `null` при ошибке, границы 0 и 100 |
| Защита от переполнения | 10 | `checked`, `OverflowException` на границе `int` |
| Консольный контракт и коды возврата | 15 | `OK`/`ERR`, коды 0, 2, 3 |
| Полный набор тестов | 10 | 51 тест зелёный |
| Пятнадцать наборов данных | 5 | `check-variants.sh` без расхождений |
| Ответы на контрольные вопросы | 5 | Точные определения и объяснение выбора типов |
| **Итого** | **100** | |

## Контрольные вопросы

1. Чем `int.Parse` отличается от `int.TryParse` и почему в этой работе
   выбран второй?
2. Почему цена хранится в `decimal`, а не в `double`? Приведите пример
   ошибки `double` на десятичной дроби.
3. Что вернёт `Math.Round(10.005m, 2)` без третьего аргумента и почему?
   Как получить `10.01`?
4. Зачем скидке тип `decimal?`, если `0` уже означает отсутствие скидки?
5. Что произойдёт при `int.MaxValue + 1` без `checked` и с `checked`?
6. Почему при `CultureInfo.InvariantCulture` запятая не считается десятичным
   разделителем и как сделать разбор независимым от языка системы?

## Требования к репозиторию

- Каталог `order-app/` с решением `CatalogOrder.slnx` и тремя проектами.
- Исходники только в `src/` и `tests/`; каталоги `bin/` и `obj/` не
  коммитятся.
- `dotnet test CatalogOrder.slnx --nologo` завершается кодом 0.
- `bash check-variants.sh` печатает пятнадцать строк `OK` и завершается
  кодом 0.
- `dotnet run --project src/OrderApp -- 3 199.90 10` печатает `OK 539.73`.
- В README репозитория указаны команды сборки, тестов и один пример запуска,
  а также ответы на шесть контрольных вопросов списком.
- Свои скриншоты прикладывать не нужно: проверка идёт по командам и выводу.

## Материалы

- [Лекция 1 «Основы C# и .NET, типы данных»](lecture-01.md).
- [Microsoft Learn: встроенные числовые преобразования C#](https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/numeric-conversions).
- [Microsoft Learn: операторы checked и unchecked](https://learn.microsoft.com/dotnet/csharp/language-reference/statements/checked-and-unchecked).
- [Microsoft Learn: типы с плавающей точкой C#](https://learn.microsoft.com/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types).
- [Microsoft Learn: преобразование строки в число](https://learn.microsoft.com/dotnet/csharp/programming-guide/types/how-to-convert-a-string-to-a-number).
- [Microsoft Learn: Math.Round](https://learn.microsoft.com/dotnet/api/system.math.round).
