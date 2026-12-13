---
description: Compare Nepali dates, check ranges and measure the difference between them.
---

# Comparison & difference

## Comparing

```js
a.isBefore(b);
a.isAfter(b, "month");
a.isSame(b, "day");
a.isSameOrBefore(b);
a.isSameOrAfter(b, "year");
```

Comparisons use millisecond precision by default. Pass a unit such as `"day"` to ignore the time.

Every method also accepts a string, a `Date` or anything else [`nepalidayjs()`](creating-dates.md) accepts.

## Ranges

```js
a.isBetween(from, to);                // exclusive by default
a.isBetween(from, to, "day", "[]");   // "()" default, "[]", "[)", "(]"
```

## Today and weekends

```js
a.isToday();
a.isWeekend();                        // weekend = Saturday by default
```

## Difference

```js
a.diff(b, "day");          // whole days, truncated
a.diff(b, "month", true);  // fractional, calendar-aware
```

## Sorting and extremes

```js
nepalidayjs.min(a, b, c);
nepalidayjs.max(a, b);
list.sort(nepalidayjs.compare);
```
