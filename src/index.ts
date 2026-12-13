import {
  adToBs as adToBsTuple,
  bsToAd as bsToAdTuple,
  getDaysInBSMonth,
  getDaysInBSYear,
  isValidBsDate,
} from "./calendar";
import { MAX_YEAR_BS, MIN_YEAR_BS } from "./constant";
import {
  getAvailableLocales,
  getLocaleData,
  globalLocaleName,
  registerLocale as registerLocaleData,
} from "./locale";
import NepaliDate, { type NepaliDateInput } from "./NepaliDate";
import { formatNepaliNumber, toCurrency, toEnglishDigits, toNepaliDigits, toWords } from "./numbers";
import { clearParseCache } from "./parse";
import type { Locale, LocaleData } from "./types";

export { NepaliDate };
export type { NepaliDateInput };
export type * from "./types";
export {
  toNepaliDigits,
  toEnglishDigits,
  formatNepaliNumber,
  toCurrency,
  toWords,
} from "./numbers";
export type { ToWordsOptions, CurrencyOptions } from "./numbers";
export { MIN_YEAR_BS, MAX_YEAR_BS } from "./constant";

/** A plugin receives the option, the NepaliDate class and the factory. */
export type NepaliDayjsPlugin<T = unknown> = (
  option: T,
  dateClass: typeof NepaliDate,
  factory: typeof nepalidayjs,
) => void;

const installed = new Set<NepaliDayjsPlugin<never>>();

const isPlainDateString = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/;

/**
 * Create a NepaliDate.
 *
 * @example
 * nepalidayjs()                          // now
 * nepalidayjs("2082-06-16")              // parse BS
 * nepalidayjs("16 Ashwin 2082", "D MMMM YYYY")
 * nepalidayjs({ year: 2082, month: 6, day: 16 })
 * nepalidayjs(new Date())                // from AD
 * nepalidayjs(1735689600000)             // from timestamp
 */
function nepalidayjs(input?: NepaliDateInput, format?: string, locale?: Locale): NepaliDate {
  const date = NepaliDate.from(input, format);
  return locale === undefined ? date : date.locale(locale);
}

namespace nepalidayjs {
  /** The NepaliDate class. */
  export const Class = NepaliDate;

  /**
   * From an AD date. Accepts a Date, a timestamp, or a string; a plain
   * "YYYY-MM-DD" string is read as a local calendar date (not UTC midnight).
   */
  export function fromAd(date: Date | string | number, locale?: Locale): NepaliDate {
    if (date instanceof Date) return NepaliDate.fromAd(date, locale);
    if (typeof date === "number") return NepaliDate.fromTimestamp(date, undefined, locale);
    if (typeof date === "string") {
      const m = isPlainDateString.exec(date);
      const ad = m ? new Date(+m[1]!, +m[2]! - 1, +m[3]!) : new Date(date);
      if (m) ad.setFullYear(+m[1]!);
      if (Number.isNaN(ad.getTime())) throw new RangeError(`Invalid AD date string: "${date}".`);
      return NepaliDate.fromAd(ad, locale);
    }
    throw new TypeError("Unsupported date");
  }

  /** Current date-time. */
  export const now = (utcOffsetMinutes?: number): NepaliDate => NepaliDate.now(utcOffsetMinutes);
  /** Current date-time in Nepal (UTC+05:45). */
  export const nowInNepal = (): NepaliDate => NepaliDate.nowInNepal();
  /** From a Unix timestamp in ms; see {@link NepaliDate.fromTimestamp}. */
  export const fromTimestamp = (ms: number, utcOffsetMinutes?: number): NepaliDate =>
    NepaliDate.fromTimestamp(ms, utcOffsetMinutes);
  /** Parse a BS string (throws on failure). */
  export const parse = (input: string, format?: string, locale?: Locale): NepaliDate =>
    NepaliDate.parse(input, format, locale);
  /** Parse a BS string, or null. */
  export const tryParse = (input: string, format?: string, locale?: Locale): NepaliDate | null =>
    NepaliDate.tryParse(input, format, locale);
  /** Whether a value is a NepaliDate. */
  export const isNepaliDate = (value: unknown): value is NepaliDate => value instanceof NepaliDate;

  /** Whether the input describes a valid, supported BS date. Never throws. */
  export function isValid(input: NepaliDateInput, format?: string): boolean {
    if (input instanceof NepaliDate) return input.isValid();
    try {
      return NepaliDate.from(input, format).isValid();
    } catch {
      return false;
    }
  }

  /** Get or set the global locale used by new instances. */
  export const locale = (name?: Locale): string => globalLocaleName(name);

  /**
   * Register a locale. Fields not given come from `parent` (default "en").
   * @example nepalidayjs.registerLocale({ name: "np-latn", numerals: "latn" }, { parent: "np" })
   */
  export function registerLocale(
    data: Partial<LocaleData> & { name: string },
    options?: { parent?: string; aliases?: string[] },
  ): LocaleData {
    const result = registerLocaleData(data, options);
    clearParseCache();
    return result;
  }

  /** Locale data (names, numerals) for a locale. */
  export const localeData = (name?: Locale): LocaleData => getLocaleData(name);
  /** Registered locale names. */
  export const locales = (): string[] => getAvailableLocales();

  export const months = (name?: Locale): string[] => [...getLocaleData(name).months];
  export const monthsShort = (name?: Locale): string[] => [...getLocaleData(name).monthsShort];
  export const weekdays = (name?: Locale): string[] => [...getLocaleData(name).weekdays];
  export const weekdaysShort = (name?: Locale): string[] => [...getLocaleData(name).weekdaysShort];
  export const weekdaysMin = (name?: Locale): string[] => [...getLocaleData(name).weekdaysMin];

  /** First supported date, 1900-01-01 BS. */
  export const minDate = (name?: Locale): NepaliDate =>
    new NepaliDate({ year: MIN_YEAR_BS, month: 1, day: 1, ...(name ? { locale: name } : {}) });
  /** Last supported date, 2100-12-last BS. */
  export const maxDate = (name?: Locale): NepaliDate =>
    new NepaliDate({
      year: MAX_YEAR_BS,
      month: 12,
      day: getDaysInBSMonth(MAX_YEAR_BS, 12),
      ...(name ? { locale: name } : {}),
    });
  export const minYear = (): number => MIN_YEAR_BS;
  export const maxYear = (): number => MAX_YEAR_BS;

  /** Days in a BS month. */
  export const daysInMonth = (year: number, month: number): number => getDaysInBSMonth(year, month);
  /** Days in a BS year. */
  export const daysInYear = (year: number): number => getDaysInBSYear(year);
  /** Whether year/month/day is a supported BS date. */
  export const isValidDate = (year: number, month: number, day: number): boolean =>
    isValidBsDate(year, month, day);

  /** Convert AD numbers to BS numbers without creating an instance. */
  export function adToBs(year: number, month: number, day: number): { year: number; month: number; day: number } {
    const [y, m, d] = adToBsTuple(year, month, day);
    return { year: y, month: m, day: d };
  }
  /** Convert BS numbers to AD numbers without creating an instance. */
  export function bsToAd(year: number, month: number, day: number): { year: number; month: number; day: number } {
    const [y, m, d] = bsToAdTuple(year, month, day);
    return { year: y, month: m, day: d };
  }

  /** Earliest of the given dates. */
  export function min(...dates: NepaliDateInput[]): NepaliDate {
    return dates.map((d) => NepaliDate.from(d)).reduce((a, b) => (b.isBefore(a) ? b : a));
  }
  /** Latest of the given dates. */
  export function max(...dates: NepaliDateInput[]): NepaliDate {
    return dates.map((d) => NepaliDate.from(d)).reduce((a, b) => (b.isAfter(a) ? b : a));
  }
  /** Comparator for Array#sort: -1, 0 or 1. */
  export function compare(a: NepaliDateInput, b: NepaliDateInput): number {
    const x = NepaliDate.from(a);
    const y = NepaliDate.from(b);
    return x.isBefore(y) ? -1 : x.isAfter(y) ? 1 : 0;
  }

  /** Install a plugin once. */
  export function extend<T>(plugin: NepaliDayjsPlugin<T>, option?: T): typeof nepalidayjs {
    if (!installed.has(plugin as NepaliDayjsPlugin<never>)) {
      plugin(option as T, NepaliDate, nepalidayjs);
      installed.add(plugin as NepaliDayjsPlugin<never>);
    }
    return nepalidayjs;
  }

  export const numbers = { toNepaliDigits, toEnglishDigits, formatNepaliNumber, toCurrency, toWords };
}

export default nepalidayjs;
