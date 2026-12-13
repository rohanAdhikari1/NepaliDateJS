/**
 * Nepali number helpers: digit conversion, lakh/crore grouping, currency and
 * amount-in-words. Ported from the PHP package's `NepaliNumbers` so both
 * produce the same strings.
 */
import { NUM_NP } from "./constant";

const NP_DIGIT_RE = /[०-९]/g;
const EN_DIGIT_RE = /[0-9]/g;

/** Replace ASCII digits with Devanagari digits. Other characters are kept. */
export const toNepaliDigits = (value: string | number): string =>
  String(value).replace(EN_DIGIT_RE, (d) => NUM_NP[+d]!);

/** Replace Devanagari digits with ASCII digits. Other characters are kept. */
export const toEnglishDigits = (value: string | number): string =>
  String(value).replace(NP_DIGIT_RE, (d) => String(d.charCodeAt(0) - 0x0966));

/** @deprecated Use {@link toNepaliDigits}. */
export const convertToUnicode = toNepaliDigits;
/** @deprecated Use {@link toEnglishDigits}. */
export const convertToDigit = toEnglishDigits;

/** Group an amount the Nepali way: 12,34,567.89 */
export const formatNepaliNumber = (value: string | number): string => {
  const text = toEnglishDigits(String(value)).trim();
  const negative = text.startsWith("-");
  const [intPart = "", decPart] = (negative ? text.slice(1) : text).split(".");
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  const grouped = rest ? `${rest},${last3}` : last3;
  const decimals = decPart && Number(decPart) > 0 ? `.${decPart}` : "";
  return `${negative ? "-" : ""}${grouped}${decimals}`;
};

const EN_WORDS: Record<number, string> = {
  0: "Zero", 1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six",
  7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten", 11: "Eleven", 12: "Twelve",
  13: "Thirteen", 14: "Fourteen", 15: "Fifteen", 16: "Sixteen",
  17: "Seventeen", 18: "Eighteen", 19: "Nineteen", 20: "Twenty",
  30: "Thirty", 40: "Forty", 50: "Fifty", 60: "Sixty", 70: "Seventy",
  80: "Eighty", 90: "Ninety",
};

// Same list as the PHP package (index = number, 0..99).
const NP_WORDS: readonly string[] = [
  "", "एक", "दुई", "तीन", "चार", "पाँच", "छ", "सात", "आठ", "नौ", "दस",
  "एघार", "बाह्र", "तेह्र", "चौध", "पन्ध्र", "सोह्र", "सत्र", "अठाह्र", "उन्नाइस", "बीस",
  "एकाइस", "बाइस", "तेइस", "चौबीस", "पचीस", "छब्बीस", "सत्ताइस", "अठ्ठाइस", "उनन्तीस", "तीस",
  "एकतीस", "बतीस", "तेतीस", "चौतीस", "पैतीस", "छतीस", "सरतीस", "अरतीस", "उननचालीस", "चालीस",
  "एकचालीस", "बयालिस", "तीरचालीस", "चौवालिस", "पैंतालिस", "छयालिस", "सरचालीस", "अरचालीस", "उननचास", "पचास",
  "एकाउन्न", "बाउन्न", "त्रिपन्न", "चौवन्न", "पच्पन्न", "छपन्न", "सन्ताउन्न", "अन्ठाउँन्न", "उनान्न्साठी", "साठी",
  "एकसाठी", "बासाठी", "तीरसाठी", "चौंसाठी", "पैसाठी", "छैसठी", "सत्सठ्ठी", "अर्सठ्ठी", "उनन्सत्तरी", "सतरी",
  "एकहत्तर", "बहत्तर", "त्रिहत्तर", "चौहत्तर", "पचहत्तर", "छहत्तर", "सत्हत्तर", "अठ्हत्तर", "उनास्सी", "अस्सी",
  "एकासी", "बयासी", "त्रीयासी", "चौरासी", "पचासी", "छयासी", "सतासी", "अठासी", "उनान्नब्बे", "नब्बे",
  "एकान्नब्बे", "बयान्नब्बे", "त्रियान्नब्बे", "चौरान्नब्बे", "पंचान्नब्बे", "छयान्नब्बे", "सन्तान्‍नब्बे", "अन्ठान्नब्बे", "उनान्सय",
];

const UNITS_EN = ["", "Hundred", "Thousand", "Lakh", "Crore", "Arab", "Kharab", "Neel", "Padma", "Shankh"];
const UNITS_NP = ["", "सय", "हजार", "लाख", "करोड", "अरब", "खरब", "नील", "पद्म", "शंख"];

const twoDigitEn = (n: number): string => {
  if (n < 20) return EN_WORDS[n]!;
  const ones = n % 10;
  return EN_WORDS[n - ones]! + (ones ? ` ${EN_WORDS[ones]}` : "");
};

/** Integer part (as digit string) to words in the Nepali numbering system. */
const integerToWords = (digits: string, nepali: boolean): string => {
  const n = digits.replace(/^0+(?=\d)/, "");
  if (n === "0") return nepali ? "शून्य" : EN_WORDS[0]!;

  // Split as [.. 2 digits] [2 digits] [1 digit (hundreds)] [2 digits]
  const parts: string[] = [n.slice(-2)];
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
    throw new RangeError(`Numbers larger than ${nepali ? "शंख" : "Shankh"} are not supported.`);
  }
  const units = nepali ? UNITS_NP : UNITS_EN;
  const words: string[] = [];
  for (let i = parts.length - 1; i >= 0; i--) {
    const num = Number(parts[i]);
    if (num > 0) {
      words.push(nepali ? NP_WORDS[num]! : twoDigitEn(num));
      if (units[i]) words.push(units[i]!);
    }
  }
  return words.join(" ");
};

export interface ToWordsOptions {
  /** "en" (default) or "np". */
  locale?: string;
  /** Append Rupees / Paisa (रुपैंया / पैसा). Default true. */
  currency?: boolean;
  /** Append "Only" / "मात्र". Default false. */
  only?: boolean;
}

const isNp = (locale?: string): boolean => !!locale && /^(np|ne|nep)/i.test(locale);

/**
 * Amount in words, Nepali numbering system (lakh, crore, arab ...).
 *
 * @example toWords(1234567.5) // "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Rupees and Fifty Paisa"
 * @example toWords(150, { locale: "np" }) // "एक सय पचास रुपैंया"
 */
export const toWords = (amount: string | number, options: ToWordsOptions = {}): string => {
  const { currency = true, only = false } = options;
  const nepali = isNp(options.locale);
  const text = toEnglishDigits(String(amount)).trim();
  if (!/^\d+(\.\d+)?$/.test(text)) {
    throw new TypeError(`Expected a non-negative number, received "${amount}".`);
  }
  const [intPart = "0", decPart = ""] = text.split(".");
  let result = integerToWords(intPart, nepali);
  if (currency && result) result += nepali ? " रुपैंया" : " Rupees";

  const paisa = decPart ? Number(decPart.slice(0, 2).padEnd(2, "0")) : 0;
  if (paisa > 0) {
    const paisaWords = integerToWords(String(paisa), nepali);
    if (currency) {
      result += nepali ? `, ${paisaWords} पैसा` : ` and ${paisaWords} Paisa`;
    } else {
      result += nepali ? ` दशमलव ${paisaWords}` : ` Point ${paisaWords}`;
    }
  }
  if (only) result += nepali ? " मात्र" : " Only";
  return result;
};

export interface CurrencyOptions {
  /** "np" (default, Devanagari digits) or "en". */
  locale?: string;
  /** Symbol to prefix, `true` for "रू", `false` for none. Default true. */
  symbol?: boolean | string;
  /** Apply lakh/crore grouping. Default true. */
  group?: boolean;
  /** Append "मात्र" / "/-". Default false. */
  only?: boolean;
}

/** Format an amount as Nepali currency, e.g. "रू १२,३४,५६७". */
export const toCurrency = (amount: string | number, options: CurrencyOptions = {}): string => {
  const { symbol = true, group = true, only = false } = options;
  const nepali = options.locale === undefined ? true : isNp(options.locale);
  let text = group ? formatNepaliNumber(amount) : toEnglishDigits(String(amount));
  if (nepali) text = toNepaliDigits(text);
  if (symbol) text = `${typeof symbol === "string" ? symbol : "रू"} ${text}`;
  if (only) text += nepali ? " मात्र" : " /-";
  return text;
};
