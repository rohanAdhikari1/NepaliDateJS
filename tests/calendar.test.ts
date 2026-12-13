import { describe, expect, it } from "vitest";
import {
  adToBs,
  adToDayNumber,
  bsToAd,
  calculateDayofWeek,
  dayNumberToAd,
  dayNumberToBs,
  bsToDayNumber,
  getDaysInBSMonth,
  getDaysInBSYear,
  isValidBsDate,
  MAX_DAY_NUMBER,
  MIN_DAY_NUMBER,
} from "../src/calendar";

describe("calendar engine", () => {
  it("has sane month and year lengths for 1900-2100", () => {
    for (let y = 1900; y <= 2100; y++) {
      let total = 0;
      for (let m = 1; m <= 12; m++) {
        const days = getDaysInBSMonth(y, m);
        expect(days).toBeGreaterThanOrEqual(29);
        expect(days).toBeLessThanOrEqual(32);
        total += days;
      }
      expect(getDaysInBSYear(y)).toBe(total);
      expect(total).toBeGreaterThanOrEqual(364);
      expect(total).toBeLessThanOrEqual(367);
    }
  });

  it("converts every day consistently with Date and its weekday", () => {
    for (let n = MIN_DAY_NUMBER; n <= MAX_DAY_NUMBER; n++) {
      const [y, m, d] = dayNumberToBs(n);
      const [ay, am, ad] = bsToAd(y, m, d);
      const date = new Date(Date.UTC(ay, am - 1, ad));
      if (date.getUTCDay() + 1 !== calculateDayofWeek(y, m, d)) throw new Error(`weekday mismatch at BS ${y}-${m}-${d}`);
      if (date.getTime() / 86400000 !== n) throw new Error(`AD mismatch at BS ${y}-${m}-${d}`);
      const [by, bm, bd] = adToBs(ay, am, ad);
      if (by !== y || bm !== m || bd !== d) throw new Error(`AD -> BS mismatch at ${ay}-${am}-${ad}`);
    }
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
