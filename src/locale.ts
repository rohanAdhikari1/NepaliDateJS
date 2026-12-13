/**
 * Locale registry. Two locales ship built in: "en" (English names, ASCII
 * digits) and "np" (Nepali names, Devanagari digits). "ne", "nep" and
 * "ne-NP" are aliases of "np". Register more with {@link registerLocale}.
 */
import {
  MONTHS_EN,
  MONTHS_NP,
  MONTHS_SHORT_EN,
  MONTHS_SHORT_NP,
  WEEKDAYS_LONG_EN,
  WEEKDAYS_LONG_NP,
  WEEKDAYS_MIN_EN,
  WEEKDAYS_MIN_NP,
  WEEKDAYS_SHORT_EN,
  WEEKDAYS_SHORT_NP,
} from "./constant";
import { toNepaliDigits } from "./numbers";
import type { Locale, LocaleData } from "./types";

const en: LocaleData = {
  name: "en",
  months: MONTHS_EN,
  monthsShort: MONTHS_SHORT_EN,
  weekdays: WEEKDAYS_LONG_EN,
  weekdaysShort: WEEKDAYS_SHORT_EN,
  weekdaysMin: WEEKDAYS_MIN_EN,
  numerals: "latn",
};

const np: LocaleData = {
  name: "np",
  months: MONTHS_NP,
  monthsShort: MONTHS_SHORT_NP,
  weekdays: WEEKDAYS_LONG_NP,
  weekdaysShort: WEEKDAYS_SHORT_NP,
  weekdaysMin: WEEKDAYS_MIN_NP,
  numerals: "deva",
};

const registry = new Map<string, LocaleData>([
  ["en", en],
  ["np", np],
]);

const aliases = new Map<string, string>([
  ["ne", "np"],
  ["nep", "np"],
  ["ne-np", "np"],
  ["en-us", "en"],
  ["en-gb", "en"],
  ["en-np", "en"],
]);

let globalLocale = "en";

/** Canonical name of a locale, or undefined when it is not registered. */
export const resolveLocale = (name: string | undefined | null): string | undefined => {
  if (!name) return undefined;
  const key = String(name).toLowerCase();
  const canonical = aliases.get(key) ?? key;
  return registry.has(canonical) ? canonical : undefined;
};

/** Locale data by name (aliases allowed). Falls back to the global locale. */
export const getLocaleData = (name?: string | null): LocaleData =>
  registry.get(resolveLocale(name) ?? globalLocale) ?? en;

/** Names of all registered locales. */
export const getAvailableLocales = (): string[] => [...registry.keys()];

/**
 * Register (or replace) a locale. Missing fields are taken from `parent`
 * (default "en"), so a locale may override only what it needs.
 */
export const registerLocale = (
  data: Partial<LocaleData> & { name: string },
  options: { parent?: string; aliases?: string[] } = {},
): LocaleData => {
  const parent = getLocaleData(options.parent ?? "en");
  const name = data.name.toLowerCase();
  const full: LocaleData = { ...parent, ...data, name };
  for (const key of ["months", "monthsShort"] as const) {
    if (full[key].length !== 12) throw new TypeError(`Locale "${name}": ${key} needs 12 entries.`);
  }
  for (const key of ["weekdays", "weekdaysShort", "weekdaysMin"] as const) {
    if (full[key].length !== 7) throw new TypeError(`Locale "${name}": ${key} needs 7 entries.`);
  }
  registry.set(name, full);
  for (const alias of options.aliases ?? []) aliases.set(alias.toLowerCase(), name);
  return full;
};

/** Get or set the global default locale used by new instances. */
export const globalLocaleName = (name?: string): string => {
  if (name !== undefined) {
    const resolved = resolveLocale(name);
    if (!resolved) throw new RangeError(`Unknown locale "${name}".`);
    globalLocale = resolved;
  }
  return globalLocale;
};

/** Render the digits of a number/string with the locale's numerals. */
export const localizeDigits = (value: string | number, data: LocaleData): string =>
  data.numerals === "deva" ? toNepaliDigits(value) : String(value);

/* -------------------------------------------- legacy helpers (v0.0.x API) */

const wrap = (n: number, size: number): number => (((n - 1) % size) + size) % size;

/** Convert digits to the locale's numerals. */
export const localenumber = (num: string | number, locale: Locale): string =>
  localizeDigits(num, getLocaleData(locale));

/** Short month name; `num` is 1-12 and wraps around. */
export const localeShortMonth = (num: number, locale: Locale): string =>
  getLocaleData(locale).monthsShort[wrap(num, 12)]!;

/** Full month name; `num` is 1-12 and wraps around. */
export const localeMonth = (num: number, locale: Locale): string =>
  getLocaleData(locale).months[wrap(num, 12)]!;

/** Short weekday name; `num` is 1 (Sunday) to 7 (Saturday) and wraps around. */
export const localeShortday = (num: number, locale: Locale): string =>
  getLocaleData(locale).weekdaysShort[wrap(num, 7)]!;

/** Full weekday name; `num` is 1 (Sunday) to 7 (Saturday) and wraps around. */
export const localeday = (num: number, locale: Locale): string =>
  getLocaleData(locale).weekdays[wrap(num, 7)]!;
