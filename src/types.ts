/** Built-in locale names; any registered locale name is accepted too. */
export type Locale = "en" | "np" | (string & {});

export interface LocaleData {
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

export type UnitLong =
  | "year"
  | "quarter"
  | "month"
  | "week"
  | "day"
  | "hour"
  | "minute"
  | "second"
  | "millisecond";

/** Units for startOf / endOf (adds fiscal periods). */
export type StartOfUnit = UnitLong | "fiscalYear" | "fiscalQuarter";

/** Any accepted spelling: long, plural or short ("y", "Q", "M", "w", "d", "D", "h", "m", "s", "ms"). */
export type DateUnits =
  | UnitLong
  | `${UnitLong}s`
  | "date"
  | "dates"
  | "y"
  | "Q"
  | "M"
  | "w"
  | "d"
  | "D"
  | "h"
  | "m"
  | "s"
  | "ms";

export interface NepaliDateProps {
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

export interface NepaliDateObj {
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
export type Inclusivity = "()" | "[]" | "[)" | "(]";
