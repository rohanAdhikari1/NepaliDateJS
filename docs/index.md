---
title: nepali-day-js
description: An immutable Bikram Sambat (BS) date library for JavaScript with a dayjs-style API.
---

# nepali-day-js

An immutable **Bikram Sambat (BS)** date library with a [dayjs](https://day.js.org/)-style API:
AD ⇄ BS conversion, parsing, formatting, arithmetic, comparison, locales, fiscal years and Nepali
number helpers.

- **1900–2100 BS** (1843–2044 AD).
- **Fast**: conversion is a table lookup, not a day-by-day loop.
- **Immutable**: every operation returns a new instance.
- **No dependencies**: the browser build is about 38 KB minified, with TypeScript types included.

## Quick tour

```js
import nepalidayjs from "nepali-day-js";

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

## Where to next

| Page | What it covers |
| --- | --- |
| [Installation](installation.md) | npm, ESM, CommonJS and the browser build |
| [Creating & parsing](creating-dates.md) | Making dates from strings, parts, `Date` objects and timestamps |
| [Formatting](formatting.md) | Format tokens and string output |
| [Get & set](get-set.md) | Reading and changing year, month, day and time |
| [Manipulation](manipulation.md) | `add`, `subtract`, `startOf`, `endOf` |
| [Comparison & difference](comparison.md) | `isBefore`, `isSame`, `isBetween`, `diff` |
| [AD ⇄ BS conversion](conversion.md) | Converting to and from the Gregorian calendar |
| [Fiscal year](fiscal-year.md) | Nepali fiscal years and quarters |
| [Locales](locales.md) | English and Nepali output, custom locales |
| [Nepali numbers](nepali-numbers.md) | Devanagari digits, lakh/crore grouping, currency, amounts in words |
| [Plugins](plugins.md) | Adding your own methods |
| [Supported range](range.md) | Minimum and maximum dates, validation helpers |
| [Upgrading from 0.0.x](upgrading.md) | What changed in 1.0 |
