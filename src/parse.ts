/**
 * String parsing. Devanagari digits are accepted everywhere.
 *
 * Without a format these shapes are recognised (separators "-", "/", "." or space):
 *   YYYY-MM-DD, DD-MM-YYYY, YYYYMMDD
 * optionally followed by a time: "HH:mm", "HH:mm:ss", "HH:mm:ss.SSS", with an
 * optional AM/PM, separated from the date by a space or "T".
 *
 * With a format, the tokens of {@link ./format} are used (YYYY YY M MM MMM MMMM
 * D DD d dd ddd dddd H HH h hh m mm s ss SSS A a, [literal]). Month and weekday
 * names match any registered locale, case-insensitively.
 */
import { getAvailableLocales, getLocaleData } from "./locale";
import { toEnglishDigits } from "./numbers";

export interface ParsedFields {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  millisecond: number;
}

const DEFAULT_RE =
  /^(\d{1,4})[-/. ](\d{1,2})[-/. ](\d{1,4})(?:(?:\s+|[Tt])(\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d{1,3}))?)?\s*([AaPp][Mm])?)?$/;
const COMPACT_RE = /^(\d{4})(\d{2})(\d{2})$/;

const to24 = (hour: number, ampm: string | undefined): number => {
  if (!ampm) return hour;
  const pm = ampm.toLowerCase() === "pm";
  if (hour === 12) return pm ? 12 : 0;
  return pm ? hour + 12 : hour;
};

/** Parse without a format. Returns null when the shape is not recognised. */
export function parseWithOutFormat(input: string): ParsedFields | null {
  const text = toEnglishDigits(String(input)).trim();

  const compact = COMPACT_RE.exec(text);
  if (compact) {
    return {
      year: +compact[1]!,
      month: +compact[2]!,
      day: +compact[3]!,
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0,
    };
  }

  const m = DEFAULT_RE.exec(text);
  if (!m) return null;
  const [, p1 = "", p2 = "", p3 = "", h, i, s, ms, ampm] = m;

  let year: number;
  let day: number;
  if (p1.length === 4) {
    year = +p1; // YYYY-MM-DD
    day = +p3;
  } else if (p3.length === 4) {
    year = +p3; // DD-MM-YYYY
    day = +p1;
  } else {
    return null; // ambiguous (no 4-digit year)
  }
  return {
    year,
    month: +p2,
    day,
    hour: to24(h ? +h : 0, ampm),
    minute: i ? +i : 0,
    second: s ? +s : 0,
    millisecond: ms ? +ms.padEnd(3, "0") : 0,
  };
}

/* ------------------------------------------------------- format-based */

type Setter = (fields: Partial<ParsedFields> & { ampm?: string }, value: string) => void;

interface CompiledFormat {
  regex: RegExp;
  setters: Setter[];
}

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const namePattern = (pick: (name: string) => readonly string[]): string => {
  const names = new Set<string>();
  for (const name of getAvailableLocales()) for (const n of pick(name)) names.add(n);
  return [...names]
    .sort((a, b) => b.length - a.length)
    .map(escapeRe)
    .join("|");
};

const findName = (value: string, pick: (name: string) => readonly string[]): number => {
  const lower = value.toLowerCase();
  for (const name of getAvailableLocales()) {
    const index = pick(name).findIndex((n) => n.toLowerCase() === lower);
    if (index !== -1) return index;
  }
  return -1;
};

const months = (l: string) => getLocaleData(l).months;
const monthsShort = (l: string) => getLocaleData(l).monthsShort;
const weekdayNames = (l: string) => [
  ...getLocaleData(l).weekdays,
  ...getLocaleData(l).weekdaysShort,
  ...getLocaleData(l).weekdaysMin,
];

const num =
  (key: keyof ParsedFields): Setter =>
  (f, v) => {
    f[key] = +v;
  };

const FORMAT_TOKEN_RE =
  /\[([^\]]*)]|\\(.)|YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|dd|d|HH|H|hh|h|mm|m|ss|s|SSS|A|a/g;

const cache = new Map<string, CompiledFormat>();

const compile = (format: string): CompiledFormat => {
  const cached = cache.get(format);
  if (cached) return cached;

  const setters: Setter[] = [];
  let source = "";
  let last = 0;
  const add = (pattern: string, setter?: Setter): void => {
    source += setter ? `(${pattern})` : `(?:${pattern})`;
    if (setter) setters.push(setter);
  };

  for (const match of format.matchAll(FORMAT_TOKEN_RE)) {
    source += escapeRe(format.slice(last, match.index));
    last = match.index! + match[0].length;
    const [token, literal, escaped] = match;
    if (literal !== undefined) {
      source += escapeRe(literal);
      continue;
    }
    if (escaped !== undefined) {
      source += escapeRe(escaped);
      continue;
    }
    switch (token) {
      case "YYYY":
        add("\\d{4}", num("year"));
        break;
      case "YY":
        add("\\d{2}", (f, v) => (f.year = 2000 + +v));
        break;
      case "MMMM":
        add(namePattern(months), (f, v) => (f.month = findName(v, months) + 1));
        break;
      case "MMM":
        add(namePattern(monthsShort), (f, v) => (f.month = findName(v, monthsShort) + 1));
        break;
      case "MM":
      case "DD":
      case "HH":
      case "hh":
      case "mm":
      case "ss":
        add("\\d{2}", setterFor(token));
        break;
      case "M":
      case "D":
      case "H":
      case "h":
      case "m":
      case "s":
        add("\\d{1,2}", setterFor(token));
        break;
      case "SSS":
        add("\\d{1,3}", (f, v) => (f.millisecond = +v.padEnd(3, "0")));
        break;
      case "d":
        add("[1-7]");
        break;
      case "dd":
      case "ddd":
      case "dddd":
        add(namePattern(weekdayNames));
        break;
      case "A":
      case "a":
        add("[AaPp][Mm]", (f, v) => (f.ampm = v));
        break;
    }
  }
  source += escapeRe(format.slice(last));

  const compiled = { regex: new RegExp(`^${source}$`, "i"), setters };
  cache.set(format, compiled);
  return compiled;
};

function setterFor(token: string): Setter {
  switch (token[0]) {
    case "M":
      return num("month");
    case "D":
      return num("day");
    case "m":
      return num("minute");
    case "s":
      return num("second");
    default: // H, h
      return num("hour");
  }
}

/** Parse with a format. Returns null when the string does not match. */
export function parseWithFormat(input: string, format: string): ParsedFields | null {
  const { regex, setters } = compile(format);
  const match = regex.exec(toEnglishDigits(String(input)).trim());
  if (!match) return null;
  const f: Partial<ParsedFields> & { ampm?: string } = {};
  setters.forEach((set, i) => set(f, match[i + 1]!));
  if (f.year === undefined || f.month === undefined || f.month < 1) return null;
  return {
    year: f.year,
    month: f.month,
    day: f.day ?? 1,
    hour: to24(f.hour ?? 0, f.ampm),
    minute: f.minute ?? 0,
    second: f.second ?? 0,
    millisecond: f.millisecond ?? 0,
  };
}

/** Forget compiled formats (call after registering a locale). */
export const clearParseCache = (): void => cache.clear();
