---
description: Format tokens for nepali-day-js and the built-in string outputs.
---

# Formatting

```js
d.format("YYYY-MM-DD [at] h:mm A");
d.format();                          // "2082-06-16"
```

## Tokens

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

Digits, month names and weekday names follow the date's [locale](locales.md): with `np`, digits print as ०-९.

> [!NOTE]
> `dd` and `ddd` keep their 0.0.x meanings (short and full weekday), unlike dayjs.

## String output

| Method | Output |
| --- | --- |
| `toString()` | `YYYY-MM-DD HH:mm:ss` |
| `toJSON()` | `YYYY-MM-DDTHH:mm:ss` (BS, ASCII digits) |
| `toISOString()` | The AD instant in UTC |
