/**
 * Token formatter.
 *
 * | Token  | Output                     | Token | Output                         |
 * | ------ | -------------------------- | ----- | ------------------------------ |
 * | YYYY   | 2082                       | H HH  | 0-23 / 00-23                   |
 * | YYY    | 082                        | h hh  | 1-12 / 01-12                   |
 * | YY     | 82                         | m mm  | 0-59 / 00-59                   |
 * | M MM   | 1-12 / 01-12               | s ss  | 0-59 / 00-59                   |
 * | MMM    | Bai (short month)          | SSS   | 000-999                        |
 * | MMMM   | Baisakh                    | A a   | AM PM / am pm                  |
 * | D DD   | 1-32 / 01-32               | Q     | quarter 1-4                    |
 * | d      | 1-7 (Sunday = 1)           | X x   | Unix seconds / milliseconds    |
 * | dd     | Sun (short weekday)        | Z ZZ  | +05:45 / +0545 (AD offset)     |
 * | ddd    | Sunday                     | [..]  | literal text                   |
 * | dddd   | Sunday                     | \c    | literal character              |
 *
 * `dd` and `ddd` keep their v0.0.x meanings (short / full weekday).
 */
import { getLocaleData, localizeDigits } from "./locale";
import type { LocaleData } from "./types";

export interface FormatFields {
  year: number;
  month: number;
  day: number;
  /** 1 = Sunday ... 7 = Saturday */
  dayOfWeek: number;
  hour: number;
  minute: number;
  second: number;
  millisecond: number;
  /** AD timestamp in ms; only read by X, x and Z tokens. */
  timestamp?: () => number;
  /** AD UTC offset in minutes; only read by Z tokens. */
  utcOffset?: () => number;
}

const TOKEN_RE =
  /\[([^\]]*)]|\\(.)|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|m{1,2}|s{1,2}|SSS|A|a|Q|X|x|Z{1,2}/g;

const pad = (n: number, size = 2): string => String(Math.abs(n)).padStart(size, "0");

const offsetString = (minutes: number, separator: string): string => {
  const sign = minutes >= 0 ? "+" : "-";
  const abs = Math.abs(minutes);
  return `${sign}${pad(Math.floor(abs / 60))}${separator}${pad(abs % 60)}`;
};

const meridiem = (loc: LocaleData, hour: number, minute: number, lower: boolean): string => {
  if (loc.meridiem) return loc.meridiem(hour, minute, lower);
  const text = hour < 12 ? "AM" : "PM";
  return lower ? text.toLowerCase() : text;
};

export default function format(
  fields: FormatFields,
  pattern = "YYYY-MM-DD",
  locale?: string | LocaleData,
): string {
  const loc = typeof locale === "object" ? locale : getLocaleData(locale);
  const num = (value: string | number): string => localizeDigits(value, loc);
  const { year, month, day, dayOfWeek, hour, minute, second, millisecond } = fields;

  return pattern.replace(TOKEN_RE, (match: string, literal?: string, escaped?: string) => {
    if (literal !== undefined) return literal;
    if (escaped !== undefined) return escaped;
    switch (match) {
      case "YYYY":
        return num(year);
      case "YYY":
        return num(String(year).slice(-3));
      case "YY":
        return num(String(year).slice(-2));
      case "M":
        return num(month);
      case "MM":
        return num(pad(month));
      case "MMM":
        return loc.monthsShort[month - 1]!;
      case "MMMM":
        return loc.months[month - 1]!;
      case "D":
        return num(day);
      case "DD":
        return num(pad(day));
      case "d":
        return num(dayOfWeek);
      case "dd":
        return loc.weekdaysShort[dayOfWeek - 1]!;
      case "ddd":
      case "dddd":
        return loc.weekdays[dayOfWeek - 1]!;
      case "H":
        return num(hour);
      case "HH":
        return num(pad(hour));
      case "h":
        return num(hour % 12 || 12);
      case "hh":
        return num(pad(hour % 12 || 12));
      case "m":
        return num(minute);
      case "mm":
        return num(pad(minute));
      case "s":
        return num(second);
      case "ss":
        return num(pad(second));
      case "SSS":
        return num(pad(millisecond, 3));
      case "A":
        return meridiem(loc, hour, minute, false);
      case "a":
        return meridiem(loc, hour, minute, true);
      case "Q":
        return num(Math.ceil(month / 3));
      case "X":
        return num(Math.floor((fields.timestamp?.() ?? 0) / 1000));
      case "x":
        return num(fields.timestamp?.() ?? 0);
      case "Z":
        return num(offsetString(fields.utcOffset?.() ?? 0, ":"));
      case "ZZ":
        return num(offsetString(fields.utcOffset?.() ?? 0, ""));
      default:
        return match;
    }
  });
}
