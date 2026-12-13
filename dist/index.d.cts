import { CurrencyOptions, ToWordsOptions } from './numbers.cjs';
export { formatNepaliNumber, toCurrency, toEnglishDigits, toNepaliDigits, toWords } from './numbers.cjs';
import { N as NepaliDateProps, L as Locale, D as DateUnits, S as StartOfUnit, I as Inclusivity, a as NepaliDateObj, b as LocaleData } from './types-J1gvKmsX.cjs';
export { U as UnitLong } from './types-J1gvKmsX.cjs';

/** Anything that can be turned into a NepaliDate. */
type NepaliDateInput = NepaliDate | Date | string | number | NepaliDateProps | null | undefined;
/**
 * An immutable Bikram Sambat date-time.
 *
 * All methods that return a NepaliDate return a new instance, except the
 * deprecated v0.0.x mutators (`setYear`, `addDays`, ...), which still change
 * the instance in place for backward compatibility.
 *
 * Times are wall-clock values with no time zone attached. Converting to or
 * from a JS `Date` uses the runtime's local time zone, like dayjs.
 */
declare class NepaliDate {
    private _year;
    private _month;
    private _day;
    private _hour;
    private _minute;
    private _second;
    private _millisecond;
    private _dayNumber;
    private _locale;
    constructor({ year, month, day, hour, minute, second, millisecond, locale, }: NepaliDateProps);
    /** Build from a day number (days since 1970-01-01 AD) and a time of day in ms. */
    private static _fromDayNumber;
    /** From a JS Date, using its local date and time. */
    static fromAd(date: Date, locale?: Locale): NepaliDate;
    /**
     * From a Unix timestamp in ms. With `utcOffsetMinutes` the wall clock of
     * that offset is used (345 = Nepal Time, UTC+05:45); otherwise local time.
     */
    static fromTimestamp(timestamp: number, utcOffsetMinutes?: number, locale?: Locale): NepaliDate;
    /** Current date-time (local time, or the wall clock at `utcOffsetMinutes`). */
    static now(utcOffsetMinutes?: number): NepaliDate;
    /** Current date-time in Nepal (UTC+05:45), whatever the runtime's time zone. */
    static nowInNepal(): NepaliDate;
    /**
     * Parse a BS date string, optionally with a format. Throws on failure;
     * see {@link NepaliDate.tryParse} for a non-throwing variant.
     */
    static parse(input: string, format?: string, locale?: Locale): NepaliDate;
    /** Like {@link NepaliDate.parse} but returns null instead of throwing. */
    static tryParse(input: string, format?: string, locale?: Locale): NepaliDate | null;
    private static _fromFields;
    /** Whether a value is a NepaliDate instance. */
    static isNepaliDate(value: unknown): value is NepaliDate;
    /** Coerce any supported input into a NepaliDate (used by comparison methods). */
    static from(input: NepaliDateInput, format?: string): NepaliDate;
    /** A copy of this date. */
    clone(): NepaliDate;
    private _props;
    private _with;
    /** Milliseconds since the start of the day. */
    private _timeMs;
    /** Time-zone free position on the timeline: day number * 1 day + time. Used for comparison and diff. */
    private _naive;
    /** Year; or a copy with the year changed (day clamped to the month's length). */
    year(): number;
    year(value: number): NepaliDate;
    /** Month 1-12; or a copy with the month changed (overflows into years, day clamped). */
    month(): number;
    month(value: number): NepaliDate;
    /** Day of month; or a copy with it changed (overflows into months). Same as {@link date}. */
    day(): number;
    day(value: number): NepaliDate;
    /** Day of month; or a copy with it changed (overflows into months). */
    date(): number;
    date(value: number): NepaliDate;
    hour(): number;
    hour(value: number): NepaliDate;
    minute(): number;
    minute(value: number): NepaliDate;
    second(): number;
    second(value: number): NepaliDate;
    millisecond(): number;
    millisecond(value: number): NepaliDate;
    /** Day of week: 1 = Sunday ... 7 = Saturday. */
    dayOfWeek(): number;
    /** Day of week: 0 = Sunday ... 6 = Saturday (JS `Date#getDay` convention). */
    weekday(): number;
    /** Quarter of the BS year, 1-4 (Baisakh-Ashadh = 1). */
    quarter(): number;
    /** Day of the BS year, 1-366. */
    dayOfYear(): number;
    /** Days in this date's month. */
    daysInMonth(): number;
    /** Days in this date's BS year. */
    daysInYear(): number;
    /** Fiscal year (starting 1 Shrawan) this date falls in, as its first BS year: 2082 for 2082/83. */
    fiscalYear(): number;
    /** Fiscal year label in the locale, e.g. "2082/83" or "२०८२/८३". */
    fiscalYearLabel(): string;
    /** Fiscal quarter 1-4 (Shrawan-Ashwin = 1). */
    fiscalQuarter(): number;
    /** Value of a unit. */
    get(unit: DateUnits): number;
    /**
     * A copy with one unit changed. Year and month keep the day inside the new
     * month (2081-02-32 -> month 3 -> 2081-03-31). Day and time units overflow
     * into the next unit like dayjs (date 40 rolls into the next month).
     */
    set(unit: DateUnits, value: number): NepaliDate;
    /**
     * A copy moved by `value` units. Months and years keep the day inside the
     * target month (Bhadra 31 + 1 month = Ashwin 31, or its last day).
     */
    add(value: number, unit?: DateUnits): NepaliDate;
    /** A copy moved back by `value` units. */
    subtract(value: number, unit?: DateUnits): NepaliDate;
    private _addMonths;
    /** Start of a unit: startOf("month") is the 1st at 00:00:00.000. `weekStart` 0 = Sunday. */
    startOf(unit: StartOfUnit | DateUnits, weekStart?: number): NepaliDate;
    /** End of a unit: endOf("month") is the last day at 23:59:59.999. `weekStart` 0 = Sunday. */
    endOf(unit: StartOfUnit | DateUnits, weekStart?: number): NepaliDate;
    /**
     * Difference `this - other` in a unit, truncated toward zero unless
     * `float` is true. Month, quarter and year differences follow the BS
     * calendar (dayjs algorithm); other units are exact.
     */
    diff(other: NepaliDateInput, unit?: DateUnits, float?: boolean): number;
    /** Whether this is before `other`, compared at `unit` precision (default millisecond). */
    isBefore(other: NepaliDateInput, unit?: DateUnits): boolean;
    /** Whether this is after `other`, compared at `unit` precision (default millisecond). */
    isAfter(other: NepaliDateInput, unit?: DateUnits): boolean;
    /** Whether this and `other` fall in the same `unit` (default millisecond). */
    isSame(other: NepaliDateInput, unit?: DateUnits): boolean;
    isSameOrBefore(other: NepaliDateInput, unit?: DateUnits): boolean;
    isSameOrAfter(other: NepaliDateInput, unit?: DateUnits): boolean;
    /**
     * Whether this lies between `from` and `to` (in either order).
     * `inclusivity`: "()" exclusive (default), "[]" inclusive, "[)" or "(]".
     */
    isBetween(from: NepaliDateInput, to: NepaliDateInput, unit?: DateUnits, inclusivity?: Inclusivity): boolean;
    /** Whether this is today (local time). */
    isToday(): boolean;
    /** Whether the weekday is a weekend. `weekendDays` uses 1 = Sunday ... 7 = Saturday. */
    isWeekend(weekendDays?: readonly number[]): boolean;
    /** Always true for constructed instances; checks the stored fields. */
    isValid(): boolean;
    /** Format with tokens (see README). Default "YYYY-MM-DD". */
    format(pattern?: string): string;
    /** Locale name; or a copy using another locale. */
    locale(): string;
    locale(name: Locale): NepaliDate;
    /** Equivalent AD date as a JS Date (local time). */
    toAd(): Date;
    /** Alias of {@link toAd}. */
    toDate(): Date;
    /** Equivalent AD date as numbers. */
    toAdObject(): {
        year: number;
        month: number;
        day: number;
    };
    /** Unix timestamp in milliseconds (via {@link toAd}). */
    valueOf(): number;
    /** Unix timestamp in seconds. */
    unix(): number;
    /** Days since 1970-01-01 AD. Handy as a fast, time-zone free day key. */
    dayNumber(): number;
    toObject(): NepaliDateObj;
    /** Values as an array, digits localised. Kept from v0.0.x. */
    toArray(withTime?: boolean, withoutSecond?: boolean, withDayOfWeek?: boolean): string[];
    /** "YYYY-MM-DD HH:mm:ss" in the instance's locale. */
    toString(): string;
    /** "YYYY-MM-DDTHH:mm:ss" with ASCII digits (BS). */
    toJSON(): string;
    /** ISO 8601 string of the AD equivalent, in UTC. */
    toISOString(): string;
    private _assign;
    /** @deprecated Mutates. Use `date.year(y)`. Throws if the day does not exist in that year. */
    setYear(year: number): this;
    /** @deprecated Mutates. Use `date.month(m)`. */
    setMonth(month: number): this;
    /** @deprecated Mutates. Use `date.date(d)`. */
    setDay(day: number): this;
    /** @deprecated Mutates. Use `date.hour(h)`. */
    setHour(hour: number): this;
    /** @deprecated Mutates. Use `date.minute(m)`. */
    setMinute(minute: number): this;
    /** @deprecated Mutates. Use `date.second(s)`. */
    setSecond(second: number): this;
    /** @deprecated Mutates. Use `date.locale(name)`. Unknown names fall back to "en". */
    setLocale(value?: string): this;
    /** Locale name. Same as `locale()`. */
    getLocale(): string;
    private _mutate;
    /** @deprecated Mutates. Use `add(n, "day")`. */
    addDays(days: number): this;
    /** @deprecated Mutates. */
    addDay(): this;
    /** @deprecated Mutates. Use `subtract(n, "day")`. */
    subDays(days: number): this;
    /** @deprecated Mutates. */
    subDay(): this;
    /** @deprecated Mutates. Use `add(n, "week")`. */
    addWeeks(weeks: number): this;
    /** @deprecated Mutates. */
    addWeek(): this;
    /** @deprecated Mutates. Use `subtract(n, "week")`. */
    subWeeks(weeks: number): this;
    /** @deprecated Mutates. */
    subWeek(): this;
    /** @deprecated Mutates. Use `add(n, "month")`. */
    addMonths(months: number): this;
    /** @deprecated Mutates. */
    addMonth(): this;
    /** @deprecated Mutates. Use `subtract(n, "month")`. */
    subMonths(months: number): this;
    /** @deprecated Mutates. */
    subMonth(): this;
    /** @deprecated Mutates. Use `add(n, "year")`. */
    addYears(years: number): this;
    /** @deprecated Mutates. */
    addYear(): this;
    /** @deprecated Mutates. Use `subtract(n, "year")`. */
    subYears(years: number): this;
    /** @deprecated Mutates. */
    subYear(): this;
}

/**
 * Calendar data for Bikram Sambat (BS).
 *
 * The month table is kept in sync with the PHP package
 * `rohanadhikari/nepali-date` (src/Constants/Calendar.php), which is the
 * source of truth for corrections. 1899 and 2101 are guard rows: they let
 * arithmetic and conversion touch the edges safely, but dates are only
 * supported from 1900-01-01 to 2100-12-31 BS.
 */
/** First supported BS year. */
declare const MIN_YEAR_BS = 1900;
/** Last supported BS year. */
declare const MAX_YEAR_BS = 2100;

/** A plugin receives the option, the NepaliDate class and the factory. */
type NepaliDayjsPlugin<T = unknown> = (option: T, dateClass: typeof NepaliDate, factory: typeof nepalidayjs) => void;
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
declare function nepalidayjs(input?: NepaliDateInput, format?: string, locale?: Locale): NepaliDate;
declare namespace nepalidayjs {
    /** The NepaliDate class. */
    const Class: typeof NepaliDate;
    /**
     * From an AD date. Accepts a Date, a timestamp, or a string; a plain
     * "YYYY-MM-DD" string is read as a local calendar date (not UTC midnight).
     */
    function fromAd(date: Date | string | number, locale?: Locale): NepaliDate;
    /** Current date-time. */
    const now: (utcOffsetMinutes?: number) => NepaliDate;
    /** Current date-time in Nepal (UTC+05:45). */
    const nowInNepal: () => NepaliDate;
    /** From a Unix timestamp in ms; see {@link NepaliDate.fromTimestamp}. */
    const fromTimestamp: (ms: number, utcOffsetMinutes?: number) => NepaliDate;
    /** Parse a BS string (throws on failure). */
    const parse: (input: string, format?: string, locale?: Locale) => NepaliDate;
    /** Parse a BS string, or null. */
    const tryParse: (input: string, format?: string, locale?: Locale) => NepaliDate | null;
    /** Whether a value is a NepaliDate. */
    const isNepaliDate: (value: unknown) => value is NepaliDate;
    /** Whether the input describes a valid, supported BS date. Never throws. */
    function isValid(input: NepaliDateInput, format?: string): boolean;
    /** Get or set the global locale used by new instances. */
    const locale: (name?: Locale) => string;
    /**
     * Register a locale. Fields not given come from `parent` (default "en").
     * @example nepalidayjs.registerLocale({ name: "np-latn", numerals: "latn" }, { parent: "np" })
     */
    function registerLocale(data: Partial<LocaleData> & {
        name: string;
    }, options?: {
        parent?: string;
        aliases?: string[];
    }): LocaleData;
    /** Locale data (names, numerals) for a locale. */
    const localeData: (name?: Locale) => LocaleData;
    /** Registered locale names. */
    const locales: () => string[];
    const months: (name?: Locale) => string[];
    const monthsShort: (name?: Locale) => string[];
    const weekdays: (name?: Locale) => string[];
    const weekdaysShort: (name?: Locale) => string[];
    const weekdaysMin: (name?: Locale) => string[];
    /** First supported date, 1900-01-01 BS. */
    const minDate: (name?: Locale) => NepaliDate;
    /** Last supported date, 2100-12-last BS. */
    const maxDate: (name?: Locale) => NepaliDate;
    const minYear: () => number;
    const maxYear: () => number;
    /** Days in a BS month. */
    const daysInMonth: (year: number, month: number) => number;
    /** Days in a BS year. */
    const daysInYear: (year: number) => number;
    /** Whether year/month/day is a supported BS date. */
    const isValidDate: (year: number, month: number, day: number) => boolean;
    /** Convert AD numbers to BS numbers without creating an instance. */
    function adToBs(year: number, month: number, day: number): {
        year: number;
        month: number;
        day: number;
    };
    /** Convert BS numbers to AD numbers without creating an instance. */
    function bsToAd(year: number, month: number, day: number): {
        year: number;
        month: number;
        day: number;
    };
    /** Earliest of the given dates. */
    function min(...dates: NepaliDateInput[]): NepaliDate;
    /** Latest of the given dates. */
    function max(...dates: NepaliDateInput[]): NepaliDate;
    /** Comparator for Array#sort: -1, 0 or 1. */
    function compare(a: NepaliDateInput, b: NepaliDateInput): number;
    /** Install a plugin once. */
    function extend<T>(plugin: NepaliDayjsPlugin<T>, option?: T): typeof nepalidayjs;
    const numbers: {
        toNepaliDigits: (value: string | number) => string;
        toEnglishDigits: (value: string | number) => string;
        formatNepaliNumber: (value: string | number) => string;
        toCurrency: (amount: string | number, options?: CurrencyOptions) => string;
        toWords: (amount: string | number, options?: ToWordsOptions) => string;
    };
}

// @ts-ignore
export = nepalidayjs;
export { CurrencyOptions, DateUnits, Inclusivity, Locale, LocaleData, MAX_YEAR_BS, MIN_YEAR_BS, NepaliDate, type NepaliDateInput, NepaliDateObj, NepaliDateProps, type NepaliDayjsPlugin, StartOfUnit, ToWordsOptions };
