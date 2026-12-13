---
description: The dates nepali-day-js supports, and helpers to check them.
---

# Supported range

nepali-day-js supports **1900-01-01 to 2100-12-31 BS** (1843–2044 AD). Dates outside this range throw a `RangeError`.

```js
nepalidayjs.minDate();  nepalidayjs.maxDate();   // 1900-01-01, 2100-12-31
nepalidayjs.minYear();  nepalidayjs.maxYear();   // 1900, 2100
```

## Validation helpers

```js
nepalidayjs.daysInMonth(2082, 6);                // 31
nepalidayjs.isValidDate(2082, 6, 32);            // false
nepalidayjs.isValid("2082-06-32");               // false, never throws
nepalidayjs.tryParse("2082-13-01");              // null
```
