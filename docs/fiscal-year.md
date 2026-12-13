---
description: Nepali fiscal years and fiscal quarters, from Shrawan to Ashadh.
---

# Fiscal year

The Nepali fiscal year runs from 1 Shrawan to the end of Ashadh.

```js
nepalidayjs("2082-03-15").fiscalYear();      // 2081
nepalidayjs("2082-06-16").fiscalYearLabel(); // "2082/83" ("२०८२/८३" in np)
nepalidayjs("2082-06-16").fiscalQuarter();   // 1 (Shrawan-Ashwin)
```

## Fiscal quarters

| Quarter | Months |
| --- | --- |
| 1 | Shrawan – Ashwin |
| 2 | Kartik – Poush |
| 3 | Magh – Chaitra |
| 4 | Baisakh – Ashadh |

## Start and end

```js
d.startOf("fiscalYear");      // 1 Shrawan
d.endOf("fiscalYear");        // last day of Ashadh
d.startOf("fiscalQuarter");
d.endOf("fiscalQuarter");
```
