---
description: Add and subtract time, and move to the start or end of a unit.
---

# Manipulation

Every method returns a new date.

## Add and subtract

```js
d.add(7, "day");
d.subtract(1, "year");
d.add(2, "w");
d.add(90, "minute");
```

Adding months or years clamps the day to the end of the target month: Ashadh 32 plus one month is Shrawan 31.

## Start and end of a unit

```js
d.startOf("month");
d.endOf("week");
d.startOf("week", 1);          // week starting Monday
d.startOf("fiscalYear");
d.endOf("fiscalQuarter");
```

See [Fiscal year](fiscal-year.md) for the fiscal units.

## Units

| Unit | Short form |
| --- | --- |
| `year` | `y` |
| `quarter` | `Q` |
| `month` | `M` |
| `week` | `w` |
| `day` | `d` or `D` |
| `hour` | `h` |
| `minute` | `m` |
| `second` | `s` |
| `millisecond` | `ms` |

Plurals (`days`, `months` …) work too.
