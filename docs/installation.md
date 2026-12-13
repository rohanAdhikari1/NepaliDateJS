---
description: Install nepali-day-js from npm or load it in the browser from a CDN.
---

# Installation

```bash
npm install nepali-day-js
```

## Importing

```js
import nepalidayjs from "nepali-day-js";          // ESM
const nepalidayjs = require("nepali-day-js");      // CommonJS
```

The package ships ESM and CommonJS builds with TypeScript declarations, so no `@types` package is needed.

## Browser

Load the minified bundle from a CDN. It defines a global `nepalidayjs`.

```html
<script src="https://unpkg.com/nepali-day-js/dist/nepali-day-js.min.js"></script>
<script>
  nepalidayjs().format("YYYY-MM-DD");
</script>
```

## Sub-path imports

| Import | Contents |
| --- | --- |
| `nepali-day-js` | Everything |
| `nepali-day-js/numbers` | The [Nepali number helpers](nepali-numbers.md) only |
| `nepali-day-js/locale` | The 0.0.x locale helpers (`localenumber`, `localeMonth`, …), kept for compatibility |
