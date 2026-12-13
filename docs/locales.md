---
description: Show dates in English or Nepali, and register your own locales.
---

# Locales

Two locales are built in: `en` (default) and `np`. `ne` and `nep` are aliases of `np`.

```js
nepalidayjs.locale("np");            // global default for new dates
d.locale("np");                      // copy with another locale
d.locale();                          // "np"

d.locale("np").format("D MMMM YYYY"); // "१६ आश्विन २०८२"
```

## Month and weekday names

```js
nepalidayjs.months("np");            // ["बैशाख", …]
nepalidayjs.monthsShort("en");
nepalidayjs.weekdays("np");
nepalidayjs.weekdaysShort("en");     // ["Sun", …]
nepalidayjs.weekdaysMin("en");
```

## Custom locales

Missing fields come from the parent locale.

```js
nepalidayjs.registerLocale({ name: "np-latn", numerals: "latn" }, { parent: "np" });

nepalidayjs("2082-06-16").locale("np-latn").format("D MMMM YYYY"); // "16 आश्विन 2082"
```
