---
description: What changed between nepali-day-js 0.0.x and 1.0.
---

# Upgrading from 0.0.x

Most code keeps working. The differences:

- **Range**: 1900–2100 BS (was 2000–2099), using a corrected calendar table.
- **Validation**: invalid dates throw a `RangeError` when created, instead of producing a broken instance.
- **Comparison precision**: `isBefore`, `isAfter` and `isSame` compare to the millisecond by default (they ignored the time before). Pass `"day"` for the old behaviour.
- **`add` / `subtract`** keep seconds, milliseconds and the locale, and handle every unit correctly. Year arithmetic and some `subtract` cases were wrong before.
- **Format**: `H`, `h`, `m` and `s` are now unpadded, as documented (they were padded). `toString()` no longer appends AM/PM.
- **`toObject()`** also returns `millisecond`.
- **Numbers**: `nepalidayjs(123)` is read as a timestamp (it threw before).
- **Package**: ships ESM, CommonJS and a browser bundle. `nepali-day-js/locale` still exports `localenumber`, `localeMonth`, `localeShortMonth`, `localeday` and `localeShortday`.
- **Mutating helpers** (`setYear`, `addDays`, `subMonths` …) still mutate, but are deprecated in favour of the immutable API.

## Replacing mutating helpers

```js
// 0.0.x
date.addDays(5);

// 1.0
date = date.add(5, "day");
```

See the full list of changes in the [changelog](../CHANGELOG.md).
