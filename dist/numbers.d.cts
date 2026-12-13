/** Replace ASCII digits with Devanagari digits. Other characters are kept. */
declare const toNepaliDigits: (value: string | number) => string;
/** Replace Devanagari digits with ASCII digits. Other characters are kept. */
declare const toEnglishDigits: (value: string | number) => string;
/** @deprecated Use {@link toNepaliDigits}. */
declare const convertToUnicode: (value: string | number) => string;
/** @deprecated Use {@link toEnglishDigits}. */
declare const convertToDigit: (value: string | number) => string;
/** Group an amount the Nepali way: 12,34,567.89 */
declare const formatNepaliNumber: (value: string | number) => string;
interface ToWordsOptions {
    /** "en" (default) or "np". */
    locale?: string;
    /** Append Rupees / Paisa (रुपैंया / पैसा). Default true. */
    currency?: boolean;
    /** Append "Only" / "मात्र". Default false. */
    only?: boolean;
}
/**
 * Amount in words, Nepali numbering system (lakh, crore, arab ...).
 *
 * @example toWords(1234567.5) // "Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Rupees and Fifty Paisa"
 * @example toWords(150, { locale: "np" }) // "एक सय पचास रुपैंया"
 */
declare const toWords: (amount: string | number, options?: ToWordsOptions) => string;
interface CurrencyOptions {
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
declare const toCurrency: (amount: string | number, options?: CurrencyOptions) => string;

export { type CurrencyOptions, type ToWordsOptions, convertToDigit, convertToUnicode, formatNepaliNumber, toCurrency, toEnglishDigits, toNepaliDigits, toWords };
