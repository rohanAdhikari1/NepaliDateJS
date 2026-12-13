import { b as LocaleData, L as Locale } from './types-J1gvKmsX.cjs';

/** Canonical name of a locale, or undefined when it is not registered. */
declare const resolveLocale: (name: string | undefined | null) => string | undefined;
/** Locale data by name (aliases allowed). Falls back to the global locale. */
declare const getLocaleData: (name?: string | null) => LocaleData;
/** Names of all registered locales. */
declare const getAvailableLocales: () => string[];
/**
 * Register (or replace) a locale. Missing fields are taken from `parent`
 * (default "en"), so a locale may override only what it needs.
 */
declare const registerLocale: (data: Partial<LocaleData> & {
    name: string;
}, options?: {
    parent?: string;
    aliases?: string[];
}) => LocaleData;
/** Get or set the global default locale used by new instances. */
declare const globalLocaleName: (name?: string) => string;
/** Render the digits of a number/string with the locale's numerals. */
declare const localizeDigits: (value: string | number, data: LocaleData) => string;
/** Convert digits to the locale's numerals. */
declare const localenumber: (num: string | number, locale: Locale) => string;
/** Short month name; `num` is 1-12 and wraps around. */
declare const localeShortMonth: (num: number, locale: Locale) => string;
/** Full month name; `num` is 1-12 and wraps around. */
declare const localeMonth: (num: number, locale: Locale) => string;
/** Short weekday name; `num` is 1 (Sunday) to 7 (Saturday) and wraps around. */
declare const localeShortday: (num: number, locale: Locale) => string;
/** Full weekday name; `num` is 1 (Sunday) to 7 (Saturday) and wraps around. */
declare const localeday: (num: number, locale: Locale) => string;

export { getAvailableLocales, getLocaleData, globalLocaleName, localeMonth, localeShortMonth, localeShortday, localeday, localenumber, localizeDigits, registerLocale, resolveLocale };
