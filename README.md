# 🗓 nepali-day-js

[![npm version](https://img.shields.io/npm/v/nepali-day-js.svg?color=blue)](https://www.npmjs.com/package/nepali-day-js)
[![license](https://img.shields.io/npm/l/nepali-day-js.svg?color=green)](./LICENSE.md)
[![types](https://img.shields.io/badge/TypeScript-Ready-blue)](https://www.typescriptlang.org/)

An immutable **Bikram Sambat (BS)** date library with a [dayjs](https://day.js.org/)-style API:
AD ⇄ BS conversion, parsing, formatting, arithmetic, comparison, locales, fiscal years and Nepali
number helpers. No dependencies; the browser build is ~38 KB minified.

- **1900–2100 BS** (1843–2044 AD). The calendar table is shared with the PHP package
  [`rohanadhikari/nepali-date`](https://github.com/rohanAdhikari1/NepalIDatePHP).
- **Fast**: conversion is a table lookup, not a day-by-day loop.
- **Immutable**: every operation returns a new instance.

## Install

```bash
npm install nepali-day-js
```

```js
import nepalidayjs from "nepali-day-js";          // ESM
const nepalidayjs = require("nepali-day-js");      // CommonJS
```

```html
<script src="https://unpkg.com/nepali-day-js/dist/nepali-day-js.min.js"></script>
<script>nepalidayjs().format("YYYY-MM-DD");</script>
```

## Quick tour

```js
const d = nepalidayjs("2082-06-16");

d.format("dddd, D MMMM YYYY");          // "Thursday, 16 Ashwin 2082"
d.locale("np").format("D MMMM YYYY");   // "१६ आश्विन २०८२"
d.toAd();                               // Date: Thu Oct 02 2025
nepalidayjs.fromAd(new Date());         // today in BS

d.add(1, "month").endOf("month").format();   // "2082-07-30"
d.diff("2082-01-01", "day");                 // 171
d.isBetween("2082-06-01", "2082-06-30");     // true
d.fiscalYearLabel();                         // "2082/83"
```

## Creating dates

```js
nepalidayjs();                                   // now (local time)
nepalidayjs("2082-06-16 14:30");                 // BS string
nepalidayjs("16 Ashwin 2082", "D MMMM YYYY");    // with a format
nepalidayjs({ year: 2082, month: 6, day: 16 });  // BS parts
nepalidayjs(new Date());                         // from an AD Date
nepalidayjs(Date.now());                         // from a timestamp (ms)
nepalidayjs(otherNepaliDate);                    // copy

nepalidayjs.fromAd("2025-10-02");                // AD string, read as a local date
nepalidayjs.nowInNepal();                        // Nepal wall clock (UTC+05:45), anywhere
nepalidayjs.fromTimestamp(ms, 345);              // wall clock at a UTC offset in minutes
nepalidayjs.tryParse("2082-13-01");              // null instead of throwing
nepalidayjs.isValid("2082-06-32");               // false, never throws
```

Invalid or out-of-range dates throw a `RangeError` (`nepalidayjs("x")` throws
`Invalid Date String`). `new NepaliDate({ year, month, day, hour?, minute?, second?, millisecond?, locale? })`
works too.

### Parsing without a format

Devanagari digits are accepted everywhere. Separators: `-` `/` `.` or a space.

| Shape | Examples |
| --- | --- |
| `YYYY-MM-DD` | `2082-06-16`, `2082/6/16`, `२०८२-०६-१६` |
| `DD-MM-YYYY` | `16-06-2082`, `16.06.2082` |
| `YYYYMMDD` | `20820616` |
| + time | `2082-06-16 14:30`, `…T14:30:15`, `…14:30:15.250`, `… 2:30 PM` |

### Parsing with a format

Use any [format token](#formatting) except `Q X x Z`. Month and weekday names match English or
Nepali, case-insensitively.

```js
nepalidayjs("१६ आश्विन २०८२", "D MMMM YYYY");
nepalidayjs("06/16/82 2:05 pm", "MM/DD/YY h:mm a");   // YY -> 20YY
```

## Formatting

```js
d.format("YYYY-MM-DD [at] h:mm A");
```

| Token | Output | Token | Output |
| --- | --- | --- | --- |
| `YYYY` `YYY` `YY` | 2082, 082, 82 | `H` `HH` | 0-23, 00-23 |
| `M` `MM` | 1-12, 01-12 | `h` `hh` | 1-12, 01-12 |
| `MMM` `MMMM` | Asw, Ashwin | `m` `mm` | 0-59, 00-59 |
| `D` `DD` | 1-32, 01-32 | `s` `ss` | 0-59, 00-59 |
| `d` | 1-7 (Sunday = 1) | `SSS` | 000-999 |
| `dd` | Thu | `A` `a` | AM PM, am pm |
| `ddd` `dddd` | Thursday | `Q` | quarter 1-4 |
| `[text]` | literal text | `X` `x` | Unix seconds, ms |
| `\c` | literal character | `Z` `ZZ` | +05:45, +0545 (AD offset) |

Digits follow the locale (`np` prints ०-९). `toString()` gives `YYYY-MM-DD HH:mm:ss`, `toJSON()`
gives `YYYY-MM-DDTHH:mm:ss` (BS, ASCII digits), and `toISOString()` gives the AD instant in UTC.

> `dd` and `ddd` keep their 0.0.x meanings (short / full weekday), unlike dayjs.

## Get and set

A unit method without an argument gets the value; with an argument it returns a **new** date.

```js
d.year();          d.year(2080);
d.month();         d.month(12);       // 1-12 (not 0-11 like dayjs)
d.date();          d.date(32);        // day of month; overflows into the next month
d.day();                              // same as date() (0.0.x name)
d.hour(); d.minute(); d.second(); d.millisecond();
d.dayOfWeek();     // 1-7, Sunday = 1
d.weekday();       // 0-6, Sunday = 0
d.quarter();  d.dayOfYear();  d.daysInMonth();  d.daysInYear();
d.get("month");  d.set("year", 2080);
```

Changing the year or month keeps the day inside the month: `nepalidayjs("2082-03-32").month(4)`
gives `2082-04-31`.

## Manipulation

```js
d.add(7, "day");  d.subtract(1, "year");  d.add(2, "w");  d.add(90, "minute");
d.startOf("month");   d.endOf("week");    d.startOf("week", 1); // week starting Monday
d.startOf("fiscalYear");  d.endOf("fiscalQuarter");
```

Units: `year` `quarter` `month` `week` `day` `hour` `minute` `second` `millisecond`, their plurals,
and the short forms `y Q M w d D h m s ms`. Adding months or years clamps the day: Ashadh 32 plus one
month is Shrawan 31.

## Comparison and difference

```js
a.isBefore(b);  a.isAfter(b, "month");  a.isSame(b, "day");
a.isSameOrBefore(b);  a.isSameOrAfter(b, "year");
a.isBetween(from, to, "day", "[]");   // "()" default, "[]", "[)", "(]"
a.isToday();  a.isWeekend();          // weekend = Saturday by default

a.diff(b, "day");          // whole days, truncated
a.diff(b, "month", true);  // fractional, calendar-aware
nepalidayjs.min(a, b, c);  nepalidayjs.max(a, b);  list.sort(nepalidayjs.compare);
```

Comparisons use millisecond precision by default. Pass a unit such as `"day"` to ignore the time.

## Conversion

```js
d.toAd();                     // JS Date (local time)
d.toAdObject();               // { year: 2025, month: 10, day: 2 }
d.valueOf();  d.unix();       // timestamps
d.toObject();                 // { year, month, day, dayOfWeek, hour, minute, second, millisecond }
d.toArray();                  // ["2082", "6", "16", "0", "0", "0"]  (digits localised)

nepalidayjs.adToBs(2025, 10, 2);   // { year: 2082, month: 6, day: 16 }
nepalidayjs.bsToAd(2082, 6, 16);   // { year: 2025, month: 10, day: 2 }
```

## Fiscal year

The Nepali fiscal year runs from 1 Shrawan to the end of Ashadh.

```js
nepalidayjs("2082-03-15").fiscalYear();      // 2081
nepalidayjs("2082-06-16").fiscalYearLabel(); // "2082/83" ("२०८२/८३" in np)
nepalidayjs("2082-06-16").fiscalQuarter();   // 1 (Shrawan-Ashwin)
```

## Locales

```js
nepalidayjs.locale("np");            // global default for new dates
d.locale("np");                      // copy with another locale ("ne" and "nep" are aliases)
d.locale();                          // "np"

nepalidayjs.months("np");            // ["बैशाख", …]
nepalidayjs.weekdaysShort("en");     // ["Sun", …]   also monthsShort, weekdays, weekdaysMin

// Register your own; missing fields come from the parent.
nepalidayjs.registerLocale({ name: "np-latn", numerals: "latn" }, { parent: "np" });
nepalidayjs("2082-06-16").locale("np-latn").format("D MMMM YYYY"); // "16 आश्विन 2082"
```

## Nepali numbers

```js
import { toNepaliDigits, toEnglishDigits, formatNepaliNumber, toCurrency, toWords } from "nepali-day-js";

toNepaliDigits(2082);                 // "२०८२"
toEnglishDigits("१२३");               // "123"
formatNepaliNumber(1234567);          // "12,34,567"
toCurrency(1234567);                  // "रू १२,३४,५६७"
toWords(1234567.5);                   // "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Rupees and Fifty Paisa"
toWords(150, { locale: "np" });       // "एक सय पचास रुपैंया"
```

These are also available from `nepali-day-js/numbers` and as `nepalidayjs.numbers`.

## Plugins

```js
nepalidayjs.extend((option, NepaliDate, factory) => {
  NepaliDate.prototype.isNewYear = function () {
    return this.month() === 1 && this.date() === 1;
  };
});
```

## Bounds

```js
nepalidayjs.minDate();  nepalidayjs.maxDate();   // 1900-01-01, 2100-12-31
nepalidayjs.minYear();  nepalidayjs.maxYear();   // 1900, 2100
nepalidayjs.daysInMonth(2082, 6);                // 31
nepalidayjs.isValidDate(2082, 6, 32);            // false
```

## Upgrading from 0.0.x

Most code keeps working. The differences:

- **Range**: 1900–2100 BS (was 2000–2099), using the corrected table from the PHP package.
- **Validation**: invalid dates throw a `RangeError` when created, instead of producing a broken instance.
- **Comparison precision**: `isBefore`, `isAfter` and `isSame` compare to the millisecond by default (they ignored the time before). Pass `"day"` for the old behaviour.
- **`add` / `subtract`** keep seconds, milliseconds and the locale, and handle every unit correctly. Year arithmetic and some `subtract` cases were wrong before.
- **Format**: `H`, `h`, `m` and `s` are now unpadded, as documented (they were padded). `toString()` no longer appends AM/PM.
- **`toObject()`** also returns `millisecond`.
- **Numbers**: `nepalidayjs(123)` is read as a timestamp (it threw before).
- **Package**: ships ESM, CommonJS and a browser bundle. `nepali-day-js/locale` still exports `localenumber`, `localeMonth`, `localeShortMonth`, `localeday` and `localeShortday`.
- The mutating helpers (`setYear`, `addDays`, `subMonths` …) still mutate, but are deprecated in favour of the immutable API.

## Development

```bash
npm install
npm test           # vitest
npm run build      # tsup -> dist/
```

## Credits

- [Rohan Adhikari](https://github.com/rohanAdhikari1)

## License

The MIT License (MIT). Please see [License File](LICENSE.md) for more information.
