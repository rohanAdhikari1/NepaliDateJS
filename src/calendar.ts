/**
 * Calendar engine.
 *
 * Every date, AD or BS, is placed on one shared "day number": the count of
 * days since 1970-01-01 AD (so day 0 is the Unix epoch). Converting between
 * calendars is then a lookup in each direction instead of a day-by-day walk:
 *
 * - AD -> day number uses closed-form proleptic Gregorian math.
 * - BS -> day number uses a prefix-sum table of month starts built once.
 * - day number -> BS is a binary search over that table.
 *
 * Mirrors the PHP package's `Calendar` class, so both libraries agree.
 */
import {
  ANCHOR_AD,
  BS_MONTH_DAYS,
  MAX_YEAR_BS,
  MIN_YEAR_BS,
  TABLE_START_YEAR_BS,
} from "./constant";

export type DateTuple = [year: number, month: number, day: number];

/* ---------------------------------------------------------------- AD math */

/** Whether an AD (Gregorian) year is a leap year. */
export const isLeapYear = (year: number): boolean =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

/** Days in an AD month (1-12). */
export const getDaysInADMonth = (year: number, month: number): number =>
  month === 2 ? (isLeapYear(year) ? 29 : 28) : [4, 6, 9, 11].includes(month) ? 30 : 31;

/**
 * Day number of an AD date (days since 1970-01-01). Works for any year.
 * Algorithm: H. Hinnant, "chrono-Compatible Low-Level Date Algorithms".
 */
export const adToDayNumber = (year: number, month: number, day: number): number => {
  const y = month <= 2 ? year - 1 : year;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const mp = (month + 9) % 12;
  const doy = Math.floor((153 * mp + 2) / 5) + day - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
};

/** AD date of a day number. */
export const dayNumberToAd = (dayNumber: number): DateTuple => {
  const z = dayNumber + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor(
    (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365,
  );
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  const year = yoe + era * 400 + (month <= 2 ? 1 : 0);
  return [year, month, day];
};

/** Day of week of a day number: 0 = Sunday ... 6 = Saturday. */
export const weekdayOfDayNumber = (dayNumber: number): number =>
  (((dayNumber + 4) % 7) + 7) % 7; // 1970-01-01 was a Thursday (4)

/* ---------------------------------------------------------------- BS table */

const TABLE_END_YEAR_BS = TABLE_START_YEAR_BS + BS_MONTH_DAYS.length - 1;

/**
 * Day number of the 1st of every month in the table, followed by one extra
 * entry for the day after the last month. Index: (year - start) * 12 + month - 1.
 */
const MONTH_STARTS: Int32Array = (() => {
  const starts = new Int32Array(BS_MONTH_DAYS.length * 12 + 1);
  let i = 0;
  let dayNumber = 0;
  for (const row of BS_MONTH_DAYS) {
    for (const days of row) {
      starts[i++] = dayNumber;
      dayNumber += days;
    }
  }
  starts[i] = dayNumber;

  // Shift so 1 Baisakh MIN_YEAR_BS lands on its known AD day number.
  const anchorIndex = (MIN_YEAR_BS - TABLE_START_YEAR_BS) * 12;
  const shift =
    adToDayNumber(ANCHOR_AD.year, ANCHOR_AD.month, ANCHOR_AD.day) - starts[anchorIndex]!;
  for (let j = 0; j < starts.length; j++) starts[j]! += shift;
  return starts;
})();

const monthIndex = (year: number, month: number): number =>
  (year - TABLE_START_YEAR_BS) * 12 + month - 1;

/** Whether the table has data for a BS year (guard rows included). */
const inTable = (year: number): boolean =>
  Number.isInteger(year) && year >= TABLE_START_YEAR_BS && year <= TABLE_END_YEAR_BS;

/** Whether a BS year is inside the supported range (1900-2100). */
export const isSupportedBsYear = (year: number): boolean =>
  Number.isInteger(year) && year >= MIN_YEAR_BS && year <= MAX_YEAR_BS;

/**
 * Days in a BS month. Throws a RangeError when the year has no calendar data.
 */
export const getDaysInBSMonth = (year: number, month: number): number => {
  if (!inTable(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError(
      `No calendar data for BS ${year}-${month}. Supported years: ${MIN_YEAR_BS}-${MAX_YEAR_BS}.`,
    );
  }
  return BS_MONTH_DAYS[year - TABLE_START_YEAR_BS]![month - 1]!;
};

/** Days in a BS year. */
export const getDaysInBSYear = (year: number): number => {
  if (!inTable(year)) {
    throw new RangeError(`No calendar data for BS year ${year}.`);
  }
  const i = monthIndex(year, 1);
  return MONTH_STARTS[i + 12]! - MONTH_STARTS[i]!;
};

/** Whether year/month/day is a real BS date inside the supported range. */
export const isValidBsDate = (year: number, month: number, day: number): boolean =>
  isSupportedBsYear(year) &&
  Number.isInteger(month) &&
  month >= 1 &&
  month <= 12 &&
  Number.isInteger(day) &&
  day >= 1 &&
  day <= getDaysInBSMonth(year, month);

/** Whether year/month/day is a real AD date. */
export const isValidAdDate = (year: number, month: number, day: number): boolean =>
  Number.isInteger(year) &&
  Number.isInteger(month) &&
  month >= 1 &&
  month <= 12 &&
  Number.isInteger(day) &&
  day >= 1 &&
  day <= getDaysInADMonth(year, month);

/** Day number of a BS date. The date must be valid (not checked here). */
export const bsToDayNumber = (year: number, month: number, day: number): number =>
  MONTH_STARTS[monthIndex(year, month)]! + day - 1;

/** First and last day numbers of the supported range. */
export const MIN_DAY_NUMBER = bsToDayNumber(MIN_YEAR_BS, 1, 1);
export const MAX_DAY_NUMBER = bsToDayNumber(MAX_YEAR_BS + 1, 1, 1) - 1;

/** Whether a day number falls inside the supported BS range. */
export const isSupportedDayNumber = (dayNumber: number): boolean =>
  Number.isInteger(dayNumber) && dayNumber >= MIN_DAY_NUMBER && dayNumber <= MAX_DAY_NUMBER;

/** BS date of a day number. Throws a RangeError outside the table. */
export const dayNumberToBs = (dayNumber: number): DateTuple => {
  if (dayNumber < MONTH_STARTS[0]! || dayNumber >= MONTH_STARTS[MONTH_STARTS.length - 1]!) {
    throw new RangeError(
      `Date is outside the supported range (${MIN_YEAR_BS}-${MAX_YEAR_BS} BS).`,
    );
  }
  // Largest index whose month start is <= dayNumber.
  let lo = 0;
  let hi = MONTH_STARTS.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (MONTH_STARTS[mid]! <= dayNumber) lo = mid;
    else hi = mid - 1;
  }
  return [
    TABLE_START_YEAR_BS + Math.floor(lo / 12),
    (lo % 12) + 1,
    dayNumber - MONTH_STARTS[lo]! + 1,
  ];
};

/* ------------------------------------------------------------ conversions */

const assertSupported = (dayNumber: number, label: string): void => {
  if (!isSupportedDayNumber(dayNumber)) {
    throw new RangeError(
      `${label} is outside the supported range (${MIN_YEAR_BS}-01-01 to ${MAX_YEAR_BS}-12-${getDaysInBSMonth(MAX_YEAR_BS, 12)} BS).`,
    );
  }
};

/** Convert an AD date to BS. Throws a RangeError for invalid or unsupported dates. */
export const adToBs = (year: number, month: number, day: number): DateTuple => {
  if (!isValidAdDate(year, month, day)) {
    throw new RangeError(`Invalid AD date: ${year}-${month}-${day}.`);
  }
  const dayNumber = adToDayNumber(year, month, day);
  assertSupported(dayNumber, `AD date ${year}-${month}-${day}`);
  return dayNumberToBs(dayNumber);
};

/** Convert a BS date to AD. Throws a RangeError for invalid or unsupported dates. */
export const bsToAd = (year: number, month: number, day: number): DateTuple => {
  if (!isValidBsDate(year, month, day)) {
    throw new RangeError(
      `Invalid BS date: ${year}-${month}-${day}. Supported years: ${MIN_YEAR_BS}-${MAX_YEAR_BS}.`,
    );
  }
  return dayNumberToAd(bsToDayNumber(year, month, day));
};

/** Day of week of a BS date: 1 = Sunday ... 7 = Saturday. */
export const calculateDayofWeek = (year: number, month: number, day: number): number =>
  weekdayOfDayNumber(bsToDayNumber(year, month, day)) + 1;
