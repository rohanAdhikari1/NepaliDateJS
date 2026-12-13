---
description: Read and change the year, month, day and time of a Nepali date.
---

# Get & set

A unit method without an argument gets the value. With an argument it returns a **new** date; the original is never changed.

```js
d.year();          d.year(2080);
d.month();         d.month(12);       // 1-12 (not 0-11 like dayjs)
d.date();          d.date(32);        // day of month; overflows into the next month
d.day();                              // same as date() (0.0.x name)
d.hour(); d.minute(); d.second(); d.millisecond();
```

> [!IMPORTANT]
> Months are **1-12**, not 0-11 as in dayjs and `Date`.

## Generic getter and setter

```js
d.get("month");
d.set("year", 2080);
```

## Derived values

```js
d.dayOfWeek();     // 1-7, Sunday = 1
d.weekday();       // 0-6, Sunday = 0
d.quarter();
d.dayOfYear();
d.daysInMonth();
d.daysInYear();
```

## Month lengths

BS months have 29 to 32 days, and the length changes from year to year. Changing the year or month keeps the day inside the month:

```js
nepalidayjs("2082-03-32").month(4);   // 2082-04-31
```
