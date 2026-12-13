/** Built-in locale names; any registered locale name is accepted too. */
type Locale = "en" | "np" | (string & {});
interface LocaleData {
    name: string;
    /** Month names, Baisakh first (12 entries). */
    months: readonly string[];
    monthsShort: readonly string[];
    /** Weekday names, Sunday first (7 entries). */
    weekdays: readonly string[];
    weekdaysShort: readonly string[];
    weekdaysMin: readonly string[];
    /** Digits used when formatting: "latn" = 0-9, "deva" = ०-९. */
    numerals: "latn" | "deva";
    /** AM/PM text. Defaults to "AM"/"PM" ("am"/"pm" when lowercase). */
    meridiem?: (hour: number, minute: number, lowercase: boolean) => string;
}
type UnitLong = "year" | "quarter" | "month" | "week" | "day" | "hour" | "minute" | "second" | "millisecond";
/** Units for startOf / endOf (adds fiscal periods). */
type StartOfUnit = UnitLong | "fiscalYear" | "fiscalQuarter";
/** Any accepted spelling: long, plural or short ("y", "Q", "M", "w", "d", "D", "h", "m", "s", "ms"). */
type DateUnits = UnitLong | `${UnitLong}s` | "date" | "dates" | "y" | "Q" | "M" | "w" | "d" | "D" | "h" | "m" | "s" | "ms";
interface NepaliDateProps {
    year: number;
    month: number;
    day: number;
    /** Ignored: always calculated. Kept for v0.0.x compatibility. */
    dayOfWeek?: number | null;
    hour?: number;
    minute?: number;
    second?: number;
    millisecond?: number;
    locale?: Locale;
}
interface NepaliDateObj {
    year: number;
    month: number;
    day: number;
    /** 1 = Sunday ... 7 = Saturday */
    dayOfWeek: number;
    hour: number;
    minute: number;
    second: number;
    millisecond: number;
}
/** Inclusivity of {@link NepaliDate.isBetween}: "(" exclusive, "[" inclusive. */
type Inclusivity = "()" | "[]" | "[)" | "(]";

export type { DateUnits as D, Inclusivity as I, Locale as L, NepaliDateProps as N, StartOfUnit as S, UnitLong as U, NepaliDateObj as a, LocaleData as b };
