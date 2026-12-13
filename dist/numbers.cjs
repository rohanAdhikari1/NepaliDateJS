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

// src/numbers.ts
var numbers_exports = {};
__export(numbers_exports, {
  convertToDigit: () => convertToDigit,
  convertToUnicode: () => convertToUnicode,
  formatNepaliNumber: () => formatNepaliNumber,
  toCurrency: () => toCurrency,
  toEnglishDigits: () => toEnglishDigits,
  toNepaliDigits: () => toNepaliDigits,
  toWords: () => toWords
});
module.exports = __toCommonJS(numbers_exports);

// src/constant.ts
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
var MS_PER_SECOND = 1e3;
var MS_PER_MINUTE = 60 * MS_PER_SECOND;
var MS_PER_HOUR = 60 * MS_PER_MINUTE;
var MS_PER_DAY = 24 * MS_PER_HOUR;

// src/numbers.ts
var NP_DIGIT_RE = /[०-९]/g;
var EN_DIGIT_RE = /[0-9]/g;
var toNepaliDigits = (value) => String(value).replace(EN_DIGIT_RE, (d) => NUM_NP[+d]);
var toEnglishDigits = (value) => String(value).replace(NP_DIGIT_RE, (d) => String(d.charCodeAt(0) - 2406));
var convertToUnicode = toNepaliDigits;
var convertToDigit = toEnglishDigits;
var formatNepaliNumber = (value) => {
  const text = toEnglishDigits(String(value)).trim();
  const negative = text.startsWith("-");
  const [intPart = "", decPart] = (negative ? text.slice(1) : text).split(".");
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  const grouped = rest ? `${rest},${last3}` : last3;
  const decimals = decPart && Number(decPart) > 0 ? `.${decPart}` : "";
  return `${negative ? "-" : ""}${grouped}${decimals}`;
};
var EN_WORDS = {
  0: "Zero",
  1: "One",
  2: "Two",
  3: "Three",
  4: "Four",
  5: "Five",
  6: "Six",
  7: "Seven",
  8: "Eight",
  9: "Nine",
  10: "Ten",
  11: "Eleven",
  12: "Twelve",
  13: "Thirteen",
  14: "Fourteen",
  15: "Fifteen",
  16: "Sixteen",
  17: "Seventeen",
  18: "Eighteen",
  19: "Nineteen",
  20: "Twenty",
  30: "Thirty",
  40: "Forty",
  50: "Fifty",
  60: "Sixty",
  70: "Seventy",
  80: "Eighty",
  90: "Ninety"
};
var NP_WORDS = [
  "",
  "\u090F\u0915",
  "\u0926\u0941\u0908",
  "\u0924\u0940\u0928",
  "\u091A\u093E\u0930",
  "\u092A\u093E\u0901\u091A",
  "\u091B",
  "\u0938\u093E\u0924",
  "\u0906\u0920",
  "\u0928\u094C",
  "\u0926\u0938",
  "\u090F\u0918\u093E\u0930",
  "\u092C\u093E\u0939\u094D\u0930",
  "\u0924\u0947\u0939\u094D\u0930",
  "\u091A\u094C\u0927",
  "\u092A\u0928\u094D\u0927\u094D\u0930",
  "\u0938\u094B\u0939\u094D\u0930",
  "\u0938\u0924\u094D\u0930",
  "\u0905\u0920\u093E\u0939\u094D\u0930",
  "\u0909\u0928\u094D\u0928\u093E\u0907\u0938",
  "\u092C\u0940\u0938",
  "\u090F\u0915\u093E\u0907\u0938",
  "\u092C\u093E\u0907\u0938",
  "\u0924\u0947\u0907\u0938",
  "\u091A\u094C\u092C\u0940\u0938",
  "\u092A\u091A\u0940\u0938",
  "\u091B\u092C\u094D\u092C\u0940\u0938",
  "\u0938\u0924\u094D\u0924\u093E\u0907\u0938",
  "\u0905\u0920\u094D\u0920\u093E\u0907\u0938",
  "\u0909\u0928\u0928\u094D\u0924\u0940\u0938",
  "\u0924\u0940\u0938",
  "\u090F\u0915\u0924\u0940\u0938",
  "\u092C\u0924\u0940\u0938",
  "\u0924\u0947\u0924\u0940\u0938",
  "\u091A\u094C\u0924\u0940\u0938",
  "\u092A\u0948\u0924\u0940\u0938",
  "\u091B\u0924\u0940\u0938",
  "\u0938\u0930\u0924\u0940\u0938",
  "\u0905\u0930\u0924\u0940\u0938",
  "\u0909\u0928\u0928\u091A\u093E\u0932\u0940\u0938",
  "\u091A\u093E\u0932\u0940\u0938",
  "\u090F\u0915\u091A\u093E\u0932\u0940\u0938",
  "\u092C\u092F\u093E\u0932\u093F\u0938",
  "\u0924\u0940\u0930\u091A\u093E\u0932\u0940\u0938",
  "\u091A\u094C\u0935\u093E\u0932\u093F\u0938",
  "\u092A\u0948\u0902\u0924\u093E\u0932\u093F\u0938",
  "\u091B\u092F\u093E\u0932\u093F\u0938",
  "\u0938\u0930\u091A\u093E\u0932\u0940\u0938",
  "\u0905\u0930\u091A\u093E\u0932\u0940\u0938",
  "\u0909\u0928\u0928\u091A\u093E\u0938",
  "\u092A\u091A\u093E\u0938",
  "\u090F\u0915\u093E\u0909\u0928\u094D\u0928",
  "\u092C\u093E\u0909\u0928\u094D\u0928",
  "\u0924\u094D\u0930\u093F\u092A\u0928\u094D\u0928",
  "\u091A\u094C\u0935\u0928\u094D\u0928",
  "\u092A\u091A\u094D\u092A\u0928\u094D\u0928",
  "\u091B\u092A\u0928\u094D\u0928",
  "\u0938\u0928\u094D\u0924\u093E\u0909\u0928\u094D\u0928",
  "\u0905\u0928\u094D\u0920\u093E\u0909\u0901\u0928\u094D\u0928",
  "\u0909\u0928\u093E\u0928\u094D\u0928\u094D\u0938\u093E\u0920\u0940",
  "\u0938\u093E\u0920\u0940",
  "\u090F\u0915\u0938\u093E\u0920\u0940",
  "\u092C\u093E\u0938\u093E\u0920\u0940",
  "\u0924\u0940\u0930\u0938\u093E\u0920\u0940",
  "\u091A\u094C\u0902\u0938\u093E\u0920\u0940",
  "\u092A\u0948\u0938\u093E\u0920\u0940",
  "\u091B\u0948\u0938\u0920\u0940",
  "\u0938\u0924\u094D\u0938\u0920\u094D\u0920\u0940",
  "\u0905\u0930\u094D\u0938\u0920\u094D\u0920\u0940",
  "\u0909\u0928\u0928\u094D\u0938\u0924\u094D\u0924\u0930\u0940",
  "\u0938\u0924\u0930\u0940",
  "\u090F\u0915\u0939\u0924\u094D\u0924\u0930",
  "\u092C\u0939\u0924\u094D\u0924\u0930",
  "\u0924\u094D\u0930\u093F\u0939\u0924\u094D\u0924\u0930",
  "\u091A\u094C\u0939\u0924\u094D\u0924\u0930",
  "\u092A\u091A\u0939\u0924\u094D\u0924\u0930",
  "\u091B\u0939\u0924\u094D\u0924\u0930",
  "\u0938\u0924\u094D\u0939\u0924\u094D\u0924\u0930",
  "\u0905\u0920\u094D\u0939\u0924\u094D\u0924\u0930",
  "\u0909\u0928\u093E\u0938\u094D\u0938\u0940",
  "\u0905\u0938\u094D\u0938\u0940",
  "\u090F\u0915\u093E\u0938\u0940",
  "\u092C\u092F\u093E\u0938\u0940",
  "\u0924\u094D\u0930\u0940\u092F\u093E\u0938\u0940",
  "\u091A\u094C\u0930\u093E\u0938\u0940",
  "\u092A\u091A\u093E\u0938\u0940",
  "\u091B\u092F\u093E\u0938\u0940",
  "\u0938\u0924\u093E\u0938\u0940",
  "\u0905\u0920\u093E\u0938\u0940",
  "\u0909\u0928\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0928\u092C\u094D\u092C\u0947",
  "\u090F\u0915\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u092C\u092F\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0924\u094D\u0930\u093F\u092F\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u091A\u094C\u0930\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u092A\u0902\u091A\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u091B\u092F\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0938\u0928\u094D\u0924\u093E\u0928\u094D\u200D\u0928\u092C\u094D\u092C\u0947",
  "\u0905\u0928\u094D\u0920\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0909\u0928\u093E\u0928\u094D\u0938\u092F"
];
var UNITS_EN = ["", "Hundred", "Thousand", "Lakh", "Crore", "Arab", "Kharab", "Neel", "Padma", "Shankh"];
var UNITS_NP = ["", "\u0938\u092F", "\u0939\u091C\u093E\u0930", "\u0932\u093E\u0916", "\u0915\u0930\u094B\u0921", "\u0905\u0930\u092C", "\u0916\u0930\u092C", "\u0928\u0940\u0932", "\u092A\u0926\u094D\u092E", "\u0936\u0902\u0916"];
var twoDigitEn = (n) => {
  if (n < 20) return EN_WORDS[n];
  const ones = n % 10;
  return EN_WORDS[n - ones] + (ones ? ` ${EN_WORDS[ones]}` : "");
};
var integerToWords = (digits, nepali) => {
  const n = digits.replace(/^0+(?=\d)/, "");
  if (n === "0") return nepali ? "\u0936\u0942\u0928\u094D\u092F" : EN_WORDS[0];
  const parts = [n.slice(-2)];
  let rest = n.slice(0, -2);
  if (rest) {
    parts.push(rest.slice(-1));
    rest = rest.slice(0, -1);
  }
  while (rest) {
    parts.push(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (parts.length > 10) {
    throw new RangeError(`Numbers larger than ${nepali ? "\u0936\u0902\u0916" : "Shankh"} are not supported.`);
  }
  const units = nepali ? UNITS_NP : UNITS_EN;
  const words = [];
  for (let i = parts.length - 1; i >= 0; i--) {
    const num = Number(parts[i]);
    if (num > 0) {
      words.push(nepali ? NP_WORDS[num] : twoDigitEn(num));
      if (units[i]) words.push(units[i]);
    }
  }
  return words.join(" ");
};
var isNp = (locale) => !!locale && /^(np|ne|nep)/i.test(locale);
var toWords = (amount, options = {}) => {
  const { currency = true, only = false } = options;
  const nepali = isNp(options.locale);
  const text = toEnglishDigits(String(amount)).trim();
  if (!/^\d+(\.\d+)?$/.test(text)) {
    throw new TypeError(`Expected a non-negative number, received "${amount}".`);
  }
  const [intPart = "0", decPart = ""] = text.split(".");
  let result = integerToWords(intPart, nepali);
  if (currency && result) result += nepali ? " \u0930\u0941\u092A\u0948\u0902\u092F\u093E" : " Rupees";
  const paisa = decPart ? Number(decPart.slice(0, 2).padEnd(2, "0")) : 0;
  if (paisa > 0) {
    const paisaWords = integerToWords(String(paisa), nepali);
    if (currency) {
      result += nepali ? `, ${paisaWords} \u092A\u0948\u0938\u093E` : ` and ${paisaWords} Paisa`;
    } else {
      result += nepali ? ` \u0926\u0936\u092E\u0932\u0935 ${paisaWords}` : ` Point ${paisaWords}`;
    }
  }
  if (only) result += nepali ? " \u092E\u093E\u0924\u094D\u0930" : " Only";
  return result;
};
var toCurrency = (amount, options = {}) => {
  const { symbol = true, group = true, only = false } = options;
  const nepali = options.locale === void 0 ? true : isNp(options.locale);
  let text = group ? formatNepaliNumber(amount) : toEnglishDigits(String(amount));
  if (nepali) text = toNepaliDigits(text);
  if (symbol) text = `${typeof symbol === "string" ? symbol : "\u0930\u0942"} ${text}`;
  if (only) text += nepali ? " \u092E\u093E\u0924\u094D\u0930" : " /-";
  return text;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  convertToDigit,
  convertToUnicode,
  formatNepaliNumber,
  toCurrency,
  toEnglishDigits,
  toNepaliDigits,
  toWords
});
//# sourceMappingURL=numbers.cjs.map