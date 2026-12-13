import {
  bsToDayNumber,
  dayNumberToAd,
  dayNumberToBs,
  getDaysInBSMonth,
  isSupportedBsYear,
  isSupportedDayNumber,
  isValidBsDate,
  adToDayNumber,
  weekdayOfDayNumber,
  MAX_DAY_NUMBER,
  MIN_DAY_NUMBER,
} from "./calendar";
import {
  FISCAL_YEAR_START_MONTH,
  MAX_YEAR_BS,
  MIN_YEAR_BS,
  MS_PER_DAY,
  MS_PER_HOUR,
  MS_PER_MINUTE,
  MS_PER_SECOND,
} from "./constant";
import formatFields from "./format";
import { getLocaleData, globalLocaleName, localizeDigits, resolveLocale } from "./locale";
import { parseWithFormat, parseWithOutFormat, type ParsedFields } from "./parse";
import type {
  DateUnits,
  Inclusivity,
  Locale,
  NepaliDateObj,
  NepaliDateProps,
  StartOfUnit,
  UnitLong,
} from "./types";

/** Anything that can be turned into a NepaliDate. */
export type NepaliDateInput =
  | NepaliDate
  | Date
  | string
  | number
  | NepaliDateProps
  | null
  | undefined;

const UNIT_ALIASES: Record<string, UnitLong> = {
  y: "year",
  year: "year",
  years: "year",
  Q: "quarter",
  quarter: "quarter",
  quarters: "quarter",
  M: "month",
  month: "month",
  months: "month",
  w: "week",
  week: "week",
  weeks: "week",
  d: "day",
  D: "day",
  day: "day",
  days: "day",
  date: "day",
  dates: "day",
  h: "hour",
  hour: "hour",
  hours: "hour",
  m: "minute",
  minute: "minute",
  minutes: "minute",
  s: "second",
  second: "second",
  seconds: "second",
  ms: "millisecond",
  millisecond: "millisecond",
  milliseconds: "millisecond",
};

/** Normalise a unit spelling. Throws for unknown units. */
export const normalizeUnit = (unit: string): UnitLong => {
  const long = UNIT_ALIASES[unit] ?? UNIT_ALIASES[unit.toLowerCase()];
  if (!long) throw new RangeError(`Unknown unit "${unit}".`);
  return long;
};

const TIME_UNIT_MS: Partial<Record<UnitLong, number>> = {
  hour: MS_PER_HOUR,
  minute: MS_PER_MINUTE,
  second: MS_PER_SECOND,
  millisecond: 1,
};

const assertInt = (value: number, name: string, min: number, max: number): void => {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(`Invalid ${name}: ${value}. Expected an integer ${min}-${max}.`);
  }
};

const absFloor = (n: number): number => (n < 0 ? Math.ceil(n) || 0 : Math.floor(n));

/** Days in month, tolerating the guard years used during month arithmetic. */
const safeDaysInMonth = (year: number, month: number): number => {
  try {
    return getDaysInBSMonth(year, month);
  } catch {
    return 30;
  }
};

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
export default class NepaliDate {
  private _year!: number;
  private _month!: number;
  private _day!: number;
  private _hour!: number;
  private _minute!: number;
  private _second!: number;
  private _millisecond!: number;
  private _dayNumber!: number;
  private _locale!: string;

  constructor({
    year,
    month,
    day,
    hour = 0,
    minute = 0,
    second = 0,
    millisecond = 0,
    locale,
  }: NepaliDateProps) {
    if (!isValidBsDate(year, month, day)) {
      throw new RangeError(
        `Invalid BS date: ${year}-${month}-${day}. Supported range: ${MIN_YEAR_BS}-01-01 to ${MAX_YEAR_BS}-12-${getDaysInBSMonth(MAX_YEAR_BS, 12)}.`,
      );
    }
    assertInt(hour, "hour", 0, 23);
    assertInt(minute, "minute", 0, 59);
    assertInt(second, "second", 0, 59);
    assertInt(millisecond, "millisecond", 0, 999);
    this._year = year;
    this._month = month;
    this._day = day;
    this._hour = hour;
    this._minute = minute;
    this._second = second;
    this._millisecond = millisecond;
    this._dayNumber = bsToDayNumber(year, month, day);
    this._locale = resolveLocale(locale) ?? globalLocaleName();
  }

  /* ============================================================ creation */

  /** Build from a day number (days since 1970-01-01 AD) and a time of day in ms. */
  private static _fromDayNumber(dayNumber: number, timeMs: number, locale: string): NepaliDate {
    const dayShift = Math.floor(timeMs / MS_PER_DAY);
    const dn = dayNumber + dayShift;
    let t = timeMs - dayShift * MS_PER_DAY;
    if (!isSupportedDayNumber(dn)) {
      throw new RangeError(`Date is outside the supported range (${MIN_YEAR_BS}-${MAX_YEAR_BS} BS).`);
    }
    const [year, month, day] = dayNumberToBs(dn);
    const hour = Math.floor(t / MS_PER_HOUR);
    t -= hour * MS_PER_HOUR;
    const minute = Math.floor(t / MS_PER_MINUTE);
    t -= minute * MS_PER_MINUTE;
    const second = Math.floor(t / MS_PER_SECOND);
    const millisecond = Math.round(t - second * MS_PER_SECOND);
    return new NepaliDate({ year, month, day, hour, minute, second, millisecond, locale });
  }

  /** From a JS Date, using its local date and time. */
  static fromAd(date: Date, locale?: Locale): NepaliDate {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      throw new TypeError("Expected a valid Date instance.");
    }
    const dn = adToDayNumber(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const time =
      date.getHours() * MS_PER_HOUR +
      date.getMinutes() * MS_PER_MINUTE +
      date.getSeconds() * MS_PER_SECOND +
      date.getMilliseconds();
    return NepaliDate._fromDayNumber(dn, time, resolveLocale(locale) ?? globalLocaleName());
  }

  /**
   * From a Unix timestamp in ms. With `utcOffsetMinutes` the wall clock of
   * that offset is used (345 = Nepal Time, UTC+05:45); otherwise local time.
   */
  static fromTimestamp(timestamp: number, utcOffsetMinutes?: number, locale?: Locale): NepaliDate {
    if (!Number.isFinite(timestamp)) throw new TypeError("Expected a finite timestamp.");
    if (utcOffsetMinutes === undefined) return NepaliDate.fromAd(new Date(timestamp), locale);
    const shifted = timestamp + utcOffsetMinutes * MS_PER_MINUTE;
    const dn = Math.floor(shifted / MS_PER_DAY);
    return NepaliDate._fromDayNumber(
      dn,
      shifted - dn * MS_PER_DAY,
      resolveLocale(locale) ?? globalLocaleName(),
    );
  }

  /** Current date-time (local time, or the wall clock at `utcOffsetMinutes`). */
  static now(utcOffsetMinutes?: number): NepaliDate {
    return NepaliDate.fromTimestamp(Date.now(), utcOffsetMinutes);
  }

  /** Current date-time in Nepal (UTC+05:45), whatever the runtime's time zone. */
  static nowInNepal(): NepaliDate {
    return NepaliDate.now(345);
  }

  /**
   * Parse a BS date string, optionally with a format. Throws on failure;
   * see {@link NepaliDate.tryParse} for a non-throwing variant.
   */
  static parse(input: string, format?: string, locale?: Locale): NepaliDate {
    const fields = format ? parseWithFormat(input, format) : parseWithOutFormat(input);
    if (!fields) throw new RangeError(`Invalid Date String: "${input}".`);
    return NepaliDate._fromFields(fields, locale);
  }

  /** Like {@link NepaliDate.parse} but returns null instead of throwing. */
  static tryParse(input: string, format?: string, locale?: Locale): NepaliDate | null {
    try {
      return NepaliDate.parse(input, format, locale);
    } catch {
      return null;
    }
  }

  private static _fromFields(fields: ParsedFields, locale?: Locale): NepaliDate {
    return new NepaliDate(locale === undefined ? fields : { ...fields, locale });
  }

  /** Whether a value is a NepaliDate instance. */
  static isNepaliDate(value: unknown): value is NepaliDate {
    return value instanceof NepaliDate;
  }

  /** Coerce any supported input into a NepaliDate (used by comparison methods). */
  static from(input: NepaliDateInput, format?: string): NepaliDate {
    if (input === null || input === undefined) return NepaliDate.now();
    if (input instanceof NepaliDate) return input.clone();
    if (input instanceof Date) return NepaliDate.fromAd(input);
    if (typeof input === "number") return NepaliDate.fromTimestamp(input);
    if (typeof input === "string") return NepaliDate.parse(input, format);
    if (typeof input === "object" && "year" in input && "month" in input && "day" in input) {
      return new NepaliDate(input);
    }
    throw new TypeError("Unsupported date");
  }

  /** A copy of this date. */
  clone(): NepaliDate {
    return new NepaliDate(this._props());
  }

  private _props(): NepaliDateProps & Required<Omit<NepaliDateProps, "dayOfWeek">> {
    return {
      year: this._year,
      month: this._month,
      day: this._day,
      hour: this._hour,
      minute: this._minute,
      second: this._second,
      millisecond: this._millisecond,
      locale: this._locale,
    };
  }

  private _with(changes: Partial<NepaliDateProps>): NepaliDate {
    return new NepaliDate({ ...this._props(), ...changes });
  }

  /** Milliseconds since the start of the day. */
  private _timeMs(): number {
    return (
      this._hour * MS_PER_HOUR +
      this._minute * MS_PER_MINUTE +
      this._second * MS_PER_SECOND +
      this._millisecond
    );
  }

  /** Time-zone free position on the timeline: day number * 1 day + time. Used for comparison and diff. */
  private _naive(): number {
    return this._dayNumber * MS_PER_DAY + this._timeMs();
  }

  /* =========================================================== getters */

  /** Year; or a copy with the year changed (day clamped to the month's length). */
  year(): number;
  year(value: number): NepaliDate;
  year(value?: number): number | NepaliDate {
    return value === undefined ? this._year : this.set("year", value);
  }

  /** Month 1-12; or a copy with the month changed (overflows into years, day clamped). */
  month(): number;
  month(value: number): NepaliDate;
  month(value?: number): number | NepaliDate {
    return value === undefined ? this._month : this.set("month", value);
  }

  /** Day of month; or a copy with it changed (overflows into months). Same as {@link date}. */
  day(): number;
  day(value: number): NepaliDate;
  day(value?: number): number | NepaliDate {
    return value === undefined ? this._day : this.set("day", value);
  }

  /** Day of month; or a copy with it changed (overflows into months). */
  date(): number;
  date(value: number): NepaliDate;
  date(value?: number): number | NepaliDate {
    return value === undefined ? this._day : this.set("day", value);
  }

  hour(): number;
  hour(value: number): NepaliDate;
  hour(value?: number): number | NepaliDate {
    if (value === undefined) return this._hour;
    assertInt(value, "hour", 0, 23);
    return this._with({ hour: value });
  }

  minute(): number;
  minute(value: number): NepaliDate;
  minute(value?: number): number | NepaliDate {
    if (value === undefined) return this._minute;
    assertInt(value, "minute", 0, 59);
    return this._with({ minute: value });
  }

  second(): number;
  second(value: number): NepaliDate;
  second(value?: number): number | NepaliDate {
    if (value === undefined) return this._second;
    assertInt(value, "second", 0, 59);
    return this._with({ second: value });
  }

  millisecond(): number;
  millisecond(value: number): NepaliDate;
  millisecond(value?: number): number | NepaliDate {
    if (value === undefined) return this._millisecond;
    assertInt(value, "millisecond", 0, 999);
    return this._with({ millisecond: value });
  }

  /** Day of week: 1 = Sunday ... 7 = Saturday. */
  dayOfWeek(): number {
    return weekdayOfDayNumber(this._dayNumber) + 1;
  }

  /** Day of week: 0 = Sunday ... 6 = Saturday (JS `Date#getDay` convention). */
  weekday(): number {
    return weekdayOfDayNumber(this._dayNumber);
  }

  /** Quarter of the BS year, 1-4 (Baisakh-Ashadh = 1). */
  quarter(): number {
    return Math.ceil(this._month / 3);
  }

  /** Day of the BS year, 1-366. */
  dayOfYear(): number {
    return this._dayNumber - bsToDayNumber(this._year, 1, 1) + 1;
  }

  /** Days in this date's month. */
  daysInMonth(): number {
    return getDaysInBSMonth(this._year, this._month);
  }

  /** Days in this date's BS year. */
  daysInYear(): number {
    return bsToDayNumber(this._year + 1, 1, 1) - bsToDayNumber(this._year, 1, 1);
  }

  /** Fiscal year (starting 1 Shrawan) this date falls in, as its first BS year: 2082 for 2082/83. */
  fiscalYear(): number {
    return this._month >= FISCAL_YEAR_START_MONTH ? this._year : this._year - 1;
  }

  /** Fiscal year label in the locale, e.g. "2082/83" or "२०८२/८३". */
  fiscalYearLabel(): string {
    const fy = this.fiscalYear();
    return localizeDigits(`${fy}/${String(fy + 1).slice(-2)}`, getLocaleData(this._locale));
  }

  /** Fiscal quarter 1-4 (Shrawan-Ashwin = 1). */
  fiscalQuarter(): number {
    return Math.floor(((this._month - FISCAL_YEAR_START_MONTH + 12) % 12) / 3) + 1;
  }

  /** Value of a unit. */
  get(unit: DateUnits): number {
    switch (normalizeUnit(unit)) {
      case "year":
        return this._year;
      case "quarter":
        return this.quarter();
      case "month":
        return this._month;
      case "week":
        return Math.ceil(this.dayOfYear() / 7);
      case "day":
        return this._day;
      case "hour":
        return this._hour;
      case "minute":
        return this._minute;
      case "second":
        return this._second;
      default:
        return this._millisecond;
    }
  }

  /**
   * A copy with one unit changed. Year and month keep the day inside the new
   * month (2081-02-32 -> month 3 -> 2081-03-31). Day and time units overflow
   * into the next unit like dayjs (date 40 rolls into the next month).
   */
  set(unit: DateUnits, value: number): NepaliDate {
    if (!Number.isFinite(value)) throw new RangeError(`Invalid ${unit}: ${value}.`);
    const u = normalizeUnit(unit);
    switch (u) {
      case "year":
        return this.add(Math.trunc(value) - this._year, "year");
      case "quarter":
        return this.add((Math.trunc(value) - this.quarter()) * 3, "month");
      case "month":
        return this.add(Math.trunc(value) - this._month, "month");
      case "week":
        return this.add(Math.trunc(value) - this.get("week"), "week");
      case "day":
        return this.add(Math.trunc(value) - this._day, "day");
      default:
        return this.add(Math.trunc(value) - this.get(u), u);
    }
  }

  /* ======================================================= manipulation */

  /**
   * A copy moved by `value` units. Months and years keep the day inside the
   * target month (Bhadra 31 + 1 month = Ashwin 31, or its last day).
   */
  add(value: number, unit: DateUnits = "millisecond"): NepaliDate {
    if (!Number.isFinite(value)) throw new RangeError(`Invalid amount: ${value}.`);
    const u = normalizeUnit(unit);
    switch (u) {
      case "year":
        return this._addMonths(Math.round(value) * 12);
      case "quarter":
        return this._addMonths(Math.round(value) * 3);
      case "month":
        return this._addMonths(Math.round(value));
      case "week":
        return NepaliDate._fromDayNumber(this._dayNumber + Math.round(value) * 7, this._timeMs(), this._locale);
      case "day":
        return NepaliDate._fromDayNumber(this._dayNumber + Math.round(value), this._timeMs(), this._locale);
      default:
        return NepaliDate._fromDayNumber(
          this._dayNumber,
          this._timeMs() + Math.round(value * TIME_UNIT_MS[u]!),
          this._locale,
        );
    }
  }

  /** A copy moved back by `value` units. */
  subtract(value: number, unit: DateUnits = "millisecond"): NepaliDate {
    return this.add(-value, unit);
  }

  private _addMonths(months: number): NepaliDate {
    const total = this._year * 12 + (this._month - 1) + months;
    const year = Math.floor(total / 12);
    const month = (total % 12) + 1;
    if (!isSupportedBsYear(year)) {
      throw new RangeError(`Date is outside the supported range (${MIN_YEAR_BS}-${MAX_YEAR_BS} BS).`);
    }
    const day = Math.min(this._day, getDaysInBSMonth(year, month));
    return this._with({ year, month, day });
  }

  /** Start of a unit: startOf("month") is the 1st at 00:00:00.000. `weekStart` 0 = Sunday. */
  startOf(unit: StartOfUnit | DateUnits, weekStart = 0): NepaliDate {
    const u = unit === "fiscalYear" || unit === "fiscalQuarter" ? unit : normalizeUnit(unit);
    const zero = { hour: 0, minute: 0, second: 0, millisecond: 0 };
    switch (u) {
      case "year":
        return this._with({ month: 1, day: 1, ...zero });
      case "quarter":
        return this._with({ month: (this.quarter() - 1) * 3 + 1, day: 1, ...zero });
      case "month":
        return this._with({ day: 1, ...zero });
      case "week": {
        const back = (this.weekday() - weekStart + 7) % 7;
        return NepaliDate._fromDayNumber(this._dayNumber - back, 0, this._locale);
      }
      case "day":
        return this._with(zero);
      case "hour":
        return this._with({ minute: 0, second: 0, millisecond: 0 });
      case "minute":
        return this._with({ second: 0, millisecond: 0 });
      case "second":
        return this._with({ millisecond: 0 });
      case "millisecond":
        return this.clone();
      case "fiscalYear":
        return this._with({ year: this.fiscalYear(), month: FISCAL_YEAR_START_MONTH, day: 1, ...zero });
      case "fiscalQuarter": {
        const start = ((this.fiscalQuarter() - 1) * 3 + FISCAL_YEAR_START_MONTH - 1) % 12 + 1;
        const year = start >= FISCAL_YEAR_START_MONTH ? this.fiscalYear() : this.fiscalYear() + 1;
        return this._with({ year, month: start, day: 1, ...zero });
      }
    }
  }

  /** End of a unit: endOf("month") is the last day at 23:59:59.999. `weekStart` 0 = Sunday. */
  endOf(unit: StartOfUnit | DateUnits, weekStart = 0): NepaliDate {
    const u = unit === "fiscalYear" || unit === "fiscalQuarter" ? unit : normalizeUnit(unit);
    const last = { hour: 23, minute: 59, second: 59, millisecond: 999 };
    const monthEnd = (year: number, month: number) => ({
      year,
      month,
      day: getDaysInBSMonth(year, month),
      ...last,
    });
    switch (u) {
      case "year":
        return this._with(monthEnd(this._year, 12));
      case "quarter":
        return this._with(monthEnd(this._year, this.quarter() * 3));
      case "month":
        return this._with(monthEnd(this._year, this._month));
      case "week": {
        const forward = 6 - ((this.weekday() - weekStart + 7) % 7);
        return NepaliDate._fromDayNumber(this._dayNumber + forward, MS_PER_DAY - 1, this._locale);
      }
      case "day":
        return this._with(last);
      case "hour":
        return this._with({ minute: 59, second: 59, millisecond: 999 });
      case "minute":
        return this._with({ second: 59, millisecond: 999 });
      case "second":
        return this._with({ millisecond: 999 });
      case "millisecond":
        return this.clone();
      case "fiscalYear":
        return this._with(monthEnd(this.fiscalYear() + 1, FISCAL_YEAR_START_MONTH - 1));
      case "fiscalQuarter": {
        const start = this.startOf("fiscalQuarter");
        const endMonth = start._month + 2;
        return this._with(monthEnd(start._year, endMonth));
      }
    }
  }

  /* ========================================================= comparison */

  /**
   * Difference `this - other` in a unit, truncated toward zero unless
   * `float` is true. Month, quarter and year differences follow the BS
   * calendar (dayjs algorithm); other units are exact.
   */
  diff(other: NepaliDateInput, unit: DateUnits = "millisecond", float = false): number {
    const that = NepaliDate.from(other);
    const u = normalizeUnit(unit);
    const delta = this._naive() - that._naive();
    let result: number;
    switch (u) {
      case "year":
        result = monthDiff(this, that) / 12;
        break;
      case "quarter":
        result = monthDiff(this, that) / 3;
        break;
      case "month":
        result = monthDiff(this, that);
        break;
      case "week":
        result = delta / (7 * MS_PER_DAY);
        break;
      case "day":
        result = delta / MS_PER_DAY;
        break;
      default:
        result = delta / TIME_UNIT_MS[u]!;
    }
    return float ? result : absFloor(result);
  }

  /** Whether this is before `other`, compared at `unit` precision (default millisecond). */
  isBefore(other: NepaliDateInput, unit: DateUnits = "millisecond"): boolean {
    const that = NepaliDate.from(other);
    return this.endOf(unit)._naive() < that._naive();
  }

  /** Whether this is after `other`, compared at `unit` precision (default millisecond). */
  isAfter(other: NepaliDateInput, unit: DateUnits = "millisecond"): boolean {
    const that = NepaliDate.from(other);
    return that._naive() < this.startOf(unit)._naive();
  }

  /** Whether this and `other` fall in the same `unit` (default millisecond). */
  isSame(other: NepaliDateInput, unit: DateUnits = "millisecond"): boolean {
    const that = NepaliDate.from(other)._naive();
    return this.startOf(unit)._naive() <= that && that <= this.endOf(unit)._naive();
  }

  isSameOrBefore(other: NepaliDateInput, unit?: DateUnits): boolean {
    return this.isSame(other, unit) || this.isBefore(other, unit);
  }

  isSameOrAfter(other: NepaliDateInput, unit?: DateUnits): boolean {
    return this.isSame(other, unit) || this.isAfter(other, unit);
  }

  /**
   * Whether this lies between `from` and `to` (in either order).
   * `inclusivity`: "()" exclusive (default), "[]" inclusive, "[)" or "(]".
   */
  isBetween(
    from: NepaliDateInput,
    to: NepaliDateInput,
    unit: DateUnits = "millisecond",
    inclusivity: Inclusivity = "()",
  ): boolean {
    let a = NepaliDate.from(from);
    let b = NepaliDate.from(to);
    if (a._naive() > b._naive()) [a, b] = [b, a];
    const afterStart = inclusivity[0] === "[" ? this.isSameOrAfter(a, unit) : this.isAfter(a, unit);
    const beforeEnd = inclusivity[1] === "]" ? this.isSameOrBefore(b, unit) : this.isBefore(b, unit);
    return afterStart && beforeEnd;
  }

  /** Whether this is today (local time). */
  isToday(): boolean {
    return this.isSame(NepaliDate.now(), "day");
  }

  /** Whether the weekday is a weekend. `weekendDays` uses 1 = Sunday ... 7 = Saturday. */
  isWeekend(weekendDays: readonly number[] = [7]): boolean {
    return weekendDays.includes(this.dayOfWeek());
  }

  /** Always true for constructed instances; checks the stored fields. */
  isValid(): boolean {
    return (
      isValidBsDate(this._year, this._month, this._day) &&
      this._hour >= 0 &&
      this._hour <= 23 &&
      this._minute >= 0 &&
      this._minute <= 59 &&
      this._second >= 0 &&
      this._second <= 59
    );
  }

  /* ============================================================ output */

  /** Format with tokens (see README). Default "YYYY-MM-DD". */
  format(pattern = "YYYY-MM-DD"): string {
    return formatFields(
      {
        ...this.toObject(),
        timestamp: () => this.valueOf(),
        utcOffset: () => -this.toAd().getTimezoneOffset(),
      },
      pattern,
      this._locale,
    );
  }

  /** Locale name; or a copy using another locale. */
  locale(): string;
  locale(name: Locale): NepaliDate;
  locale(name?: Locale): string | NepaliDate {
    if (name === undefined) return this._locale;
    const resolved = resolveLocale(name);
    if (!resolved) throw new RangeError(`Unknown locale "${name}".`);
    return this._with({ locale: resolved });
  }

  /** Equivalent AD date as a JS Date (local time). */
  toAd(): Date {
    const [y, m, d] = dayNumberToAd(this._dayNumber);
    const date = new Date(2000, m - 1, d, this._hour, this._minute, this._second, this._millisecond);
    date.setFullYear(y, m - 1, d);
    return date;
  }

  /** Alias of {@link toAd}. */
  toDate(): Date {
    return this.toAd();
  }

  /** Equivalent AD date as numbers. */
  toAdObject(): { year: number; month: number; day: number } {
    const [year, month, day] = dayNumberToAd(this._dayNumber);
    return { year, month, day };
  }

  /** Unix timestamp in milliseconds (via {@link toAd}). */
  valueOf(): number {
    return this.toAd().getTime();
  }

  /** Unix timestamp in seconds. */
  unix(): number {
    return Math.floor(this.valueOf() / 1000);
  }

  /** Days since 1970-01-01 AD. Handy as a fast, time-zone free day key. */
  dayNumber(): number {
    return this._dayNumber;
  }

  toObject(): NepaliDateObj {
    return {
      year: this._year,
      month: this._month,
      day: this._day,
      dayOfWeek: this.dayOfWeek(),
      hour: this._hour,
      minute: this._minute,
      second: this._second,
      millisecond: this._millisecond,
    };
  }

  /** Values as an array, digits localised. Kept from v0.0.x. */
  toArray(withTime = true, withoutSecond = false, withDayOfWeek = false): string[] {
    const loc = getLocaleData(this._locale);
    const values: number[] = [this._year, this._month, this._day];
    if (withDayOfWeek) values.push(this.dayOfWeek());
    if (withTime) {
      values.push(this._hour, this._minute);
      if (!withoutSecond) values.push(this._second);
    }
    return values.map((v) => localizeDigits(v, loc));
  }

  /** "YYYY-MM-DD HH:mm:ss" in the instance's locale. */
  toString(): string {
    return this.format("YYYY-MM-DD HH:mm:ss");
  }

  /** "YYYY-MM-DDTHH:mm:ss" with ASCII digits (BS). */
  toJSON(): string {
    return formatFields(this.toObject(), "YYYY-MM-DD[T]HH:mm:ss", "en");
  }

  /** ISO 8601 string of the AD equivalent, in UTC. */
  toISOString(): string {
    return this.toAd().toISOString();
  }

  /* ================================================ v0.0.x mutators */
  // These change the instance in place and are kept for compatibility.
  // Prefer the immutable methods above.

  private _assign(other: NepaliDate): this {
    this._year = other._year;
    this._month = other._month;
    this._day = other._day;
    this._hour = other._hour;
    this._minute = other._minute;
    this._second = other._second;
    this._millisecond = other._millisecond;
    this._dayNumber = other._dayNumber;
    this._locale = other._locale;
    return this;
  }

  /** @deprecated Mutates. Use `date.year(y)`. Throws if the day does not exist in that year. */
  setYear(year: number): this {
    return this._assign(this._with({ year }));
  }
  /** @deprecated Mutates. Use `date.month(m)`. */
  setMonth(month: number): this {
    return this._assign(this._with({ month }));
  }
  /** @deprecated Mutates. Use `date.date(d)`. */
  setDay(day: number): this {
    return this._assign(this._with({ day }));
  }
  /** @deprecated Mutates. Use `date.hour(h)`. */
  setHour(hour: number): this {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) throw new RangeError("Invalid Hour");
    return this._assign(this._with({ hour }));
  }
  /** @deprecated Mutates. Use `date.minute(m)`. */
  setMinute(minute: number): this {
    if (!Number.isInteger(minute) || minute < 0 || minute > 59) throw new RangeError("Invalid Minute");
    return this._assign(this._with({ minute }));
  }
  /** @deprecated Mutates. Use `date.second(s)`. */
  setSecond(second: number): this {
    if (!Number.isInteger(second) || second < 0 || second > 59) throw new RangeError("Invalid Second");
    return this._assign(this._with({ second }));
  }
  /** @deprecated Mutates. Use `date.locale(name)`. Unknown names fall back to "en". */
  setLocale(value?: string): this {
    if (typeof value !== "string") {
      throw new TypeError(`Invalid locale: ${value}. Locale must be a string.`);
    }
    this._locale = resolveLocale(value) ?? "en";
    return this;
  }
  /** Locale name. Same as `locale()`. */
  getLocale(): string {
    return this._locale;
  }

  private _mutate(value: number, unit: UnitLong, name: string): this {
    if (!Number.isFinite(value)) {
      throw new RangeError(`Invalid argument: ${name} must be a finite number, received ${value}`);
    }
    return this._assign(this.add(value, unit));
  }

  /** @deprecated Mutates. Use `add(n, "day")`. */
  addDays(days: number): this {
    return this._mutate(days, "day", "days");
  }
  /** @deprecated Mutates. */
  addDay(): this {
    return this.addDays(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "day")`. */
  subDays(days: number): this {
    return this._mutate(-days, "day", "days");
  }
  /** @deprecated Mutates. */
  subDay(): this {
    return this.subDays(1);
  }
  /** @deprecated Mutates. Use `add(n, "week")`. */
  addWeeks(weeks: number): this {
    return this._mutate(weeks, "week", "weeks");
  }
  /** @deprecated Mutates. */
  addWeek(): this {
    return this.addWeeks(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "week")`. */
  subWeeks(weeks: number): this {
    return this._mutate(-weeks, "week", "weeks");
  }
  /** @deprecated Mutates. */
  subWeek(): this {
    return this.subWeeks(1);
  }
  /** @deprecated Mutates. Use `add(n, "month")`. */
  addMonths(months: number): this {
    return this._mutate(months, "month", "months");
  }
  /** @deprecated Mutates. */
  addMonth(): this {
    return this.addMonths(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "month")`. */
  subMonths(months: number): this {
    return this._mutate(-months, "month", "months");
  }
  /** @deprecated Mutates. */
  subMonth(): this {
    return this.subMonths(1);
  }
  /** @deprecated Mutates. Use `add(n, "year")`. */
  addYears(years: number): this {
    return this._mutate(years, "year", "years");
  }
  /** @deprecated Mutates. */
  addYear(): this {
    return this.addYears(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "year")`. */
  subYears(years: number): this {
    return this._mutate(-years, "year", "years");
  }
  /** @deprecated Mutates. */
  subYear(): this {
    return this.subYears(1);
  }
}

/** Calendar-aware month difference a - b (dayjs algorithm, on BS months). */
function monthDiff(a: NepaliDate, b: NepaliDate): number {
  if (a.date() < b.date()) return -monthDiff(b, a);
  const whole = (b.year() - a.year()) * 12 + (b.month() - a.month());
  const anchor = shiftMonthsNaive(a, whole);
  const bn = shiftMonthsNaive(b, 0);
  const behind = bn - anchor < 0;
  const anchor2 = shiftMonthsNaive(a, whole + (behind ? -1 : 1));
  return -(whole + (bn - anchor) / (behind ? anchor - anchor2 : anchor2 - anchor)) || 0;
}

/** Naive ms of `d` moved by `months`, tolerating the guard years at the edges. */
function shiftMonthsNaive(d: NepaliDate, months: number): number {
  const total = d.year() * 12 + (d.month() - 1) + months;
  const year = Math.floor(total / 12);
  const month = (total % 12) + 1;
  const day = Math.min(d.date(), safeDaysInMonth(year, month));
  const time =
    d.hour() * MS_PER_HOUR + d.minute() * MS_PER_MINUTE + d.second() * MS_PER_SECOND + d.millisecond();
  let dn: number;
  try {
    dn = bsToDayNumber(year, month, day);
  } catch {
    dn = d.dayNumber() + Math.round(months * 30.4);
  }
  if (Number.isNaN(dn)) dn = d.dayNumber() + Math.round(months * 30.4);
  return dn * MS_PER_DAY + time;
}

export { MIN_DAY_NUMBER, MAX_DAY_NUMBER };
