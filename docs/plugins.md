---
description: Add your own methods to nepali-day-js with plugins.
---

# Plugins

A plugin is a function that receives an option, the `NepaliDate` class and the `nepalidayjs` factory.

```js
nepalidayjs.extend((option, NepaliDate, factory) => {
  NepaliDate.prototype.isNewYear = function () {
    return this.month() === 1 && this.date() === 1;
  };
});

nepalidayjs("2082-01-01").isNewYear();   // true
```

Dates are immutable: a plugin method that changes a date should return a new instance instead of changing `this`.
