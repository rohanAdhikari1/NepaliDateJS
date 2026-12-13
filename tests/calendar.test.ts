import { describe, expect, it } from "vitest";
import truth from "./fixtures/php-month-boundaries.json";
import {
  adToBs,
  adToDayNumber,
  bsToAd,
  calculateDayofWeek,
  dayNumberToAd,
  dayNumberToBs,
  bsToDayNumber,
  getDaysInBSMonth,
  isValidBsDate,
  MAX_DAY_NUMBER,
  MIN_DAY_NUMBER,
} from "../src/calendar";

type Row = [number, number, number, number, number, number, number];

describe("calendar engine vs PHP package", () => {
  it("matches PHP for the first and last day of every month 1900-2100", () => {
    const mismatches: string[] = [];
    for (const [y, m, d, ay, am, ad, dow] of truth as Row[]) {
      const [cy, cm, cd] = bsToAd(y, m, d);
      const [by, bm, bd] = adToBs(ay, am, ad);
      if (cy !== ay || cm !== am || cd !== ad) mismatches.push(`BS ${y}-${m}-${d} -> ${cy}-${cm}-${cd}`);
      if (by !== y || bm !== m || bd !== d) mismatches.push(`AD ${ay}-${am}-${ad} -> ${by}-${bm}-${bd}`);
      if (calculateDayofWeek(y, m, d) !== dow) mismatches.push(`weekday ${y}-${m}-${d}`);
    }
    expect(mismatches).toEqual([]);
    expect((truth as Row[]).length).toBe(201 * 12 * 2);
  });

  it("round-trips every single day in the supported range", () => {
    for (let n = MIN_DAY_NUMBER; n <= MAX_DAY_NUMBER; n++) {
      const [y, m, d] = dayNumberToBs(n);
      if (bsToDayNumber(y, m, d) !== n) throw new Error(`BS round trip failed at ${n}`);
      const [ay, am, ad] = dayNumberToAd(n);
      if (adToDayNumber(ay, am, ad) !== n) throw new Error(`AD round trip failed at ${n}`);
    }
  });

  it("AD day numbers agree with Date.UTC", () => {
    for (const [y, m, d] of [
      [1970, 1, 1],
      [2000, 2, 29],
      [1843, 4, 13],
      [2044, 4, 13],
      [1900, 3, 1],
    ] as const) {
      expect(adToDayNumber(y, m, d)).toBe(Date.UTC(y, m - 1, d) / 86400000);
    }
  });

  it("knows well-known dates", () => {
    expect(bsToAd(2082, 1, 1)).toEqual([2025, 4, 14]);
    expect(adToBs(2025, 10, 3)).toEqual([2082, 6, 17]);
    expect(adToBs(2020, 1, 1)).toEqual([2076, 9, 16]);
    expect(bsToAd(2000, 1, 1)).toEqual([1943, 4, 14]);
  });

  it("uses the corrected table rows", () => {
    expect(getDaysInBSMonth(2087, 9)).toBe(30);
    expect(getDaysInBSMonth(2093, 1)).toBe(30);
    expect(getDaysInBSMonth(2097, 4)).toBe(31);
    expect(getDaysInBSMonth(2082, 6)).toBe(31);
    expect(getDaysInBSMonth(2082, 12)).toBe(30);
  });

  it("validates", () => {
    expect(isValidBsDate(2082, 6, 31)).toBe(true);
    expect(isValidBsDate(2082, 6, 32)).toBe(false);
    expect(isValidBsDate(1899, 12, 1)).toBe(false);
    expect(isValidBsDate(2101, 1, 1)).toBe(false);
    expect(() => bsToAd(2082, 13, 1)).toThrow(RangeError);
    expect(() => adToBs(1800, 1, 1)).toThrow(RangeError);
    expect(() => adToBs(2025, 2, 29)).toThrow(RangeError);
  });
});
