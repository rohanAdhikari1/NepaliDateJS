---
description: Convert between Bikram Sambat (BS) and Gregorian (AD) dates.
---

# AD ⇄ BS conversion

## From a Nepali date

```js
d.toAd();                     // JS Date (local time)
d.toAdObject();               // { year: 2025, month: 10, day: 2 }
d.valueOf();                  // timestamp in ms
d.unix();                     // timestamp in seconds
d.toObject();                 // { year, month, day, dayOfWeek, hour, minute, second, millisecond }
d.toArray();                  // ["2082", "6", "16", "0", "0", "0"]  (digits localised)
```

## Without creating a date

```js
nepalidayjs.adToBs(2025, 10, 2);   // { year: 2082, month: 6, day: 16 }
nepalidayjs.bsToAd(2082, 6, 16);   // { year: 2025, month: 10, day: 2 }
```

## From AD

```js
nepalidayjs(new Date());           // from a Date
nepalidayjs.fromAd("2025-10-02");  // from an AD string
```

Conversion works for 1900–2100 BS. See [Supported range](range.md).
