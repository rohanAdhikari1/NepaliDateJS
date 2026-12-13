---
description: Create Nepali dates from BS strings, parts, AD dates and timestamps, with or without a format.
---

# Creating & parsing

```js
nepalidayjs();                                   // now (local time)
nepalidayjs("2082-06-16 14:30");                 // BS string
nepalidayjs("16 Ashwin 2082", "D MMMM YYYY");    // with a format
nepalidayjs({ year: 2082, month: 6, day: 16 });  // BS parts
nepalidayjs(new Date());                         // from an AD Date
nepalidayjs(Date.now());                         // from a timestamp (ms)
nepalidayjs(otherNepaliDate);                    // copy
```

The class can also be used directly:

```js
new NepaliDate({ year, month, day, hour?, minute?, second?, millisecond?, locale? });
```

## From AD and other time zones

```js
nepalidayjs.fromAd("2025-10-02");      // AD string, read as a local date
nepalidayjs.nowInNepal();              // Nepal wall clock (UTC+05:45), anywhere
nepalidayjs.fromTimestamp(ms, 345);    // wall clock at a UTC offset in minutes
```

`nowInNepal()` is useful on servers and in browsers outside Nepal, where `nepalidayjs()` would use the machine's own time zone.

## Invalid input

Invalid or out-of-range dates throw a `RangeError`. `nepalidayjs("x")` throws `Invalid Date String`.

Use these when the input comes from a user:

```js
nepalidayjs.tryParse("2082-13-01");    // null instead of throwing
nepalidayjs.isValid("2082-06-32");     // false, never throws
```

## Parsing without a format

Devanagari digits are accepted everywhere. Separators can be `-`, `/`, `.` or a space.

| Shape | Examples |
| --- | --- |
| `YYYY-MM-DD` | `2082-06-16`, `2082/6/16`, `२०८२-०६-१६` |
| `DD-MM-YYYY` | `16-06-2082`, `16.06.2082` |
| `YYYYMMDD` | `20820616` |
| + time | `2082-06-16 14:30`, `…T14:30:15`, `…14:30:15.250`, `… 2:30 PM` |

## Parsing with a format

Pass a format as the second argument. Any [format token](formatting.md) works except `Q`, `X`, `x` and `Z`.
Month and weekday names match English or Nepali, case-insensitively.

```js
nepalidayjs("१६ आश्विन २०८२", "D MMMM YYYY");
nepalidayjs("06/16/82 2:05 pm", "MM/DD/YY h:mm a");   // YY -> 20YY
```
