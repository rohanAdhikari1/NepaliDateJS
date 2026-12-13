"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/locale.ts
var locale_exports = {};
__export(locale_exports, {
  getAvailableLocales: () => getAvailableLocales,
  getLocaleData: () => getLocaleData,
  globalLocaleName: () => globalLocaleName,
  localeMonth: () => localeMonth,
  localeShortMonth: () => localeShortMonth,
  localeShortday: () => localeShortday,
  localeday: () => localeday,
  localenumber: () => localenumber,
  localizeDigits: () => localizeDigits,
  registerLocale: () => registerLocale,
  resolveLocale: () => resolveLocale
});
module.exports = __toCommonJS(locale_exports);

// src/constant.ts
var MONTHS_EN = [
  "Baisakh",
  "Jestha",
  "Ashadh",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mansir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra"
];
var MONTHS_SHORT_EN = [
  "Bai",
  "Jes",
  "Ash",
  "Shr",
  "Bha",
  "Asw",
  "Kar",
  "Man",
  "Pou",
  "Mag",
  "Fal",
  "Cha"
];
var MONTHS_NP = [
  "\u092C\u0948\u0936\u093E\u0916",
  "\u091C\u094D\u092F\u0947\u0937\u094D\u0920",
  "\u0906\u0937\u093E\u0922",
  "\u0936\u094D\u0930\u093E\u0935\u0923",
  "\u092D\u093E\u0926\u094D\u0930",
  "\u0906\u0936\u094D\u0935\u093F\u0928",
  "\u0915\u093E\u0930\u094D\u0924\u093F\u0915",
  "\u092E\u0902\u0938\u093F\u0930",
  "\u092A\u094C\u0937",
  "\u092E\u093E\u0918",
  "\u092B\u093E\u0932\u094D\u0917\u0941\u0923",
  "\u091A\u0948\u0924\u094D\u0930"
];
var MONTHS_SHORT_NP = [
  "\u092C\u0948",
  "\u091C\u0947",
  "\u0905",
  "\u0936\u094D\u0930\u093E",
  "\u092D\u093E",
  "\u0906",
  "\u0915\u093E",
  "\u092E\u0902",
  "\u092A\u094C",
  "\u092E\u093E",
  "\u092B\u093E",
  "\u091A\u0948"
];
var NUM_NP = [
  "\u0966",
  "\u0967",
  "\u0968",
  "\u0969",
  "\u096A",
  "\u096B",
  "\u096C",
  "\u096D",
  "\u096E",
  "\u096F"
];
var WEEKDAYS_SHORT_EN = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat"
];
var WEEKDAYS_MIN_EN = [
  "Su",
  "Mo",
  "Tu",
  "We",
  "Th",
  "Fr",
  "Sa"
];
var WEEKDAYS_LONG_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
var WEEKDAYS_SHORT_NP = [
  "\u0906\u0907\u0924",
  "\u0938\u094B\u092E",
  "\u092E\u0902\u0917\u0932",
  "\u092C\u0941\u0927",
  "\u092C\u093F\u0939\u093F",
  "\u0936\u0941\u0915\u094D\u0930",
  "\u0936\u0928\u093F"
];
var WEEKDAYS_MIN_NP = [
  "\u0906",
  "\u0938\u094B",
  "\u092E\u0902",
  "\u092C\u0941",
  "\u092C\u093F",
  "\u0936\u0941",
  "\u0936"
];
var WEEKDAYS_LONG_NP = [
  "\u0906\u0907\u0924\u092C\u093E\u0930",
  "\u0938\u094B\u092E\u092C\u093E\u0930",
  "\u092E\u0919\u094D\u0917\u0932\u092C\u093E\u0930",
  "\u092C\u0941\u0927\u092C\u093E\u0930",
  "\u092C\u093F\u0939\u093F\u092C\u093E\u0930",
  "\u0936\u0941\u0915\u094D\u0930\u092C\u093E\u0930",
  "\u0936\u0928\u093F\u092C\u093E\u0930"
];
var MS_PER_SECOND = 1e3;
var MS_PER_MINUTE = 60 * MS_PER_SECOND;
var MS_PER_HOUR = 60 * MS_PER_MINUTE;
var MS_PER_DAY = 24 * MS_PER_HOUR;

// src/numbers.ts
var EN_DIGIT_RE = /[0-9]/g;
var toNepaliDigits = (value) => String(value).replace(EN_DIGIT_RE, (d) => NUM_NP[+d]);

// src/locale.ts
var en = {
  name: "en",
  months: MONTHS_EN,
  monthsShort: MONTHS_SHORT_EN,
  weekdays: WEEKDAYS_LONG_EN,
  weekdaysShort: WEEKDAYS_SHORT_EN,
  weekdaysMin: WEEKDAYS_MIN_EN,
  numerals: "latn"
};
var np = {
  name: "np",
  months: MONTHS_NP,
  monthsShort: MONTHS_SHORT_NP,
  weekdays: WEEKDAYS_LONG_NP,
  weekdaysShort: WEEKDAYS_SHORT_NP,
  weekdaysMin: WEEKDAYS_MIN_NP,
  numerals: "deva"
};
var registry = /* @__PURE__ */ new Map([
  ["en", en],
  ["np", np]
]);
var aliases = /* @__PURE__ */ new Map([
  ["ne", "np"],
  ["nep", "np"],
  ["ne-np", "np"],
  ["en-us", "en"],
  ["en-gb", "en"],
  ["en-np", "en"]
]);
var globalLocale = "en";
var resolveLocale = (name) => {
  if (!name) return void 0;
  const key = String(name).toLowerCase();
  const canonical = aliases.get(key) ?? key;
  return registry.has(canonical) ? canonical : void 0;
};
var getLocaleData = (name) => registry.get(resolveLocale(name) ?? globalLocale) ?? en;
var getAvailableLocales = () => [...registry.keys()];
var registerLocale = (data, options = {}) => {
  const parent = getLocaleData(options.parent ?? "en");
  const name = data.name.toLowerCase();
  const full = { ...parent, ...data, name };
  for (const key of ["months", "monthsShort"]) {
    if (full[key].length !== 12) throw new TypeError(`Locale "${name}": ${key} needs 12 entries.`);
  }
  for (const key of ["weekdays", "weekdaysShort", "weekdaysMin"]) {
    if (full[key].length !== 7) throw new TypeError(`Locale "${name}": ${key} needs 7 entries.`);
  }
  registry.set(name, full);
  for (const alias of options.aliases ?? []) aliases.set(alias.toLowerCase(), name);
  return full;
};
var globalLocaleName = (name) => {
  if (name !== void 0) {
    const resolved = resolveLocale(name);
    if (!resolved) throw new RangeError(`Unknown locale "${name}".`);
    globalLocale = resolved;
  }
  return globalLocale;
};
var localizeDigits = (value, data) => data.numerals === "deva" ? toNepaliDigits(value) : String(value);
var wrap = (n, size) => ((n - 1) % size + size) % size;
var localenumber = (num, locale) => localizeDigits(num, getLocaleData(locale));
var localeShortMonth = (num, locale) => getLocaleData(locale).monthsShort[wrap(num, 12)];
var localeMonth = (num, locale) => getLocaleData(locale).months[wrap(num, 12)];
var localeShortday = (num, locale) => getLocaleData(locale).weekdaysShort[wrap(num, 7)];
var localeday = (num, locale) => getLocaleData(locale).weekdays[wrap(num, 7)];
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getAvailableLocales,
  getLocaleData,
  globalLocaleName,
  localeMonth,
  localeShortMonth,
  localeShortday,
  localeday,
  localenumber,
  localizeDigits,
  registerLocale,
  resolveLocale
});
//# sourceMappingURL=locale.cjs.map