---
description: Devanagari digits, lakh/crore grouping, rupee formatting and amounts in words.
---

# Nepali numbers

```js
import { toNepaliDigits, toEnglishDigits, formatNepaliNumber, toCurrency, toWords } from "nepali-day-js";

toNepaliDigits(2082);                 // "२०८२"
toEnglishDigits("१२३");               // "123"
formatNepaliNumber(1234567);          // "12,34,567"
toCurrency(1234567);                  // "रू १२,३४,५६७"
toWords(1234567.5);                   // "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Rupees and Fifty Paisa"
toWords(150, { locale: "np" });       // "एक सय पचास रुपैंया"
```

`formatNepaliNumber` groups digits the Nepali way (thousand, lakh, crore), not in threes.

## Where to import them from

```js
import { toWords } from "nepali-day-js";          // main package
import { toWords } from "nepali-day-js/numbers";  // numbers only
nepalidayjs.numbers.toWords(150);                  // from the default export
```
