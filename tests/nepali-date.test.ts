import { afterEach, describe, expect, it } from "vitest";
import nepalidayjs, { NepaliDate } from "../src";

const d = (s: string) => nepalidayjs(s);

describe("creation", () => {
  it("creates from parts and validates", () => {
    const nd = new NepaliDate({ year: 2082, month: 6, day: 17, hour: 10, minute: 30, second: 45 });
    expect([nd.year(), nd.month(), nd.day(), nd.hour(), nd.minute(), nd.second()]).toEqual([
      2082, 6, 17, 10, 30, 45,
    ]);
    expect(nd.dayOfWeek()).toBe(6); // Friday
    expect(nd.weekday()).toBe(5);
    expect(() => new NepaliDate({ year: 2082, month: 6, day: 32 })).toThrow(RangeError);
    expect(() => new NepaliDate({ year: 2082, month: 6, day: 1, hour: 24 })).toThrow(RangeError);
  });

  it("accepts every input kind", () => {
    expect(nepalidayjs(new Date(2025, 9, 3)).format()).toBe("2082-06-17");
    expect(nepalidayjs({ year: 2082, month: 6, day: 17 }).format()).toBe("2082-06-17");
    expect(nepalidayjs(new Date(2025, 9, 3).getTime()).format()).toBe("2082-06-17");
    expect(nepalidayjs.fromAd("2020-01-01").format()).toBe("2076-09-16");
    expect(nepalidayjs()).toBeInstanceOf(NepaliDate);
    expect(() => nepalidayjs(true as never)).toThrow("Unsupported date");
    expect(() => nepalidayjs("not-a-date")).toThrow("Invalid Date String");
  });

  it("clones instead of sharing", () => {
    const a = d("2082-06-15");
    const b = nepalidayjs(a);
    expect(b).not.toBe(a);
    expect(b.isSame(a)).toBe(true);
  });

  it("gets Nepal time regardless of runtime zone", () => {
    const ts = Date.UTC(2025, 9, 2, 20, 0); // 01:45 next day in Nepal
    expect(NepaliDate.fromTimestamp(ts, 345).format("YYYY-MM-DD HH:mm")).toBe("2082-06-17 01:45");
  });

  it("converts to AD and back", () => {
    const nd = d("2082-06-17 10:30:45");
    const ad = nd.toAd();
    expect([ad.getFullYear(), ad.getMonth() + 1, ad.getDate(), ad.getHours()]).toEqual([2025, 10, 3, 10]);
    expect(NepaliDate.fromAd(ad).isSame(nd)).toBe(true);
    expect(nd.toAdObject()).toEqual({ year: 2025, month: 10, day: 3 });
  });
});

describe("parsing", () => {
  it("parses default shapes", () => {
    expect(d("2082-06-16").format()).toBe("2082-06-16");
    expect(d("2082/6/16").format()).toBe("2082-06-16");
    expect(d("2082.06.16 12:45").format("YYYY-MM-DD HH:mm")).toBe("2082-06-16 12:45");
    expect(d("2082 06 16 23:59:59").format("HH:mm:ss")).toBe("23:59:59");
    expect(d("16-06-2082").format()).toBe("2082-06-16");
    expect(d("20820616").format()).toBe("2082-06-16");
    expect(d("२०८२-०६-१६").format()).toBe("2082-06-16");
    expect(d("2082-06-16T02:05 PM").hour()).toBe(14);
  });

  it("parses with a format", () => {
    expect(nepalidayjs("16 Ashwin 2082", "D MMMM YYYY").format()).toBe("2082-06-16");
    expect(nepalidayjs("१६ आश्विन २०८२", "D MMMM YYYY").format()).toBe("2082-06-16");
    expect(nepalidayjs("06/16/82", "MM/DD/YY").format()).toBe("2082-06-16");
    expect(nepalidayjs("Asw 2082", "MMM YYYY").format()).toBe("2082-06-01");
    expect(nepalidayjs("[2082] 06-16 2:05 pm", "\\[YYYY\\] MM-DD h:mm a").format("HH:mm")).toBe("14:05");
    expect(nepalidayjs.tryParse("2082-06-32")).toBeNull();
    expect(nepalidayjs.tryParse("Ashwin", "MMMM YYYY")).toBeNull();
  });

  it("isValid never throws", () => {
    expect(nepalidayjs.isValid("2082-06-31")).toBe(true);
    expect(nepalidayjs.isValid("2082-06-32")).toBe(false);
    expect(nepalidayjs.isValid("hello")).toBe(false);
    expect(nepalidayjs.isValid(d("2082-01-01"))).toBe(true);
  });
});

describe("formatting", () => {
  const nd = new NepaliDate({ year: 2082, month: 6, day: 7, hour: 14, minute: 5, second: 9, millisecond: 42 });

  it("formats tokens", () => {
    expect(nd.format("YYYY YYY YY M MM MMM MMMM D DD")).toBe("2082 082 82 6 06 Asw Ashwin 7 07");
    expect(nd.format("d dd ddd dddd")).toBe("3 Tue Tuesday Tuesday");
    expect(nd.format("H HH h hh m mm s ss SSS A a Q")).toBe("14 14 2 02 5 05 9 09 042 PM pm 2");
    expect(nd.format("[Today is] dddd \\Y")).toBe("Today is Tuesday Y");
    expect(nd.toString()).toBe("2082-06-07 14:05:09");
    expect(nd.toJSON()).toBe("2082-06-07T14:05:09");
  });

  it("formats in Nepali", () => {
    expect(nd.locale("np").format("YYYY MMMM D, dddd")).toBe("२०८२ आश्विन ७, मङ्गलबार");
    expect(nd.locale("ne").locale()).toBe("np");
    expect(nd.locale("np").toArray(false)).toEqual(["२०८२", "६", "७"]);
  });
});

describe("manipulation", () => {
  it("adds and subtracts calendar units", () => {
    expect(d("2082-06-17").add(5, "day").format()).toBe("2082-06-22");
    expect(d("2082-06-30").add(5, "days").format()).toBe("2082-07-04");
    expect(d("2082-12-30").add(1, "d").format()).toBe("2083-01-01");
    expect(d("2082-01-01").subtract(1, "day").format()).toBe("2081-12-31");
    expect(d("2082-06-17").add(2, "week").format()).toBe("2082-06-31");
    expect(d("2082-06-17").add(1, "month").format()).toBe("2082-07-17");
    expect(d("2082-03-32").add(1, "month").format()).toBe("2082-04-31"); // clamped
    expect(d("2082-11-15").add(3, "M").format()).toBe("2083-02-15");
    expect(d("2082-02-10").subtract(3, "month").format()).toBe("2081-11-10");
    expect(d("2082-06-17").add(1, "year").format()).toBe("2083-06-17");
    expect(d("2082-06-17").add(1, "quarter").format()).toBe("2082-09-17");
  });

  it("adds time units across days and keeps seconds", () => {
    expect(d("2082-06-17 23:30:15").add(45, "minute").format("YYYY-MM-DD HH:mm:ss")).toBe(
      "2082-06-18 00:15:15",
    );
    expect(d("2082-06-17 01:00:00").subtract(2, "hour").format("YYYY-MM-DD HH")).toBe("2082-06-16 23");
    expect(d("2082-06-17 00:00:00").add(90, "s").format("HH:mm:ss")).toBe("00:01:30");
  });

  it("is immutable", () => {
    const a = d("2082-06-17");
    a.add(1, "day");
    expect(a.format()).toBe("2082-06-17");
  });

  it("sets units", () => {
    expect(d("2082-03-32").month(4).format()).toBe("2082-04-31");
    expect(d("2082-06-17").date(35).format()).toBe("2082-07-04");
    expect(d("2082-06-17").set("year", 2080).format()).toBe("2080-06-17");
    expect(d("2082-06-17").get("M")).toBe(6);
    expect(d("2082-06-17").hour(5).hour()).toBe(5);
  });

  it("throws when leaving the supported range", () => {
    expect(() => d("2100-12-30").add(1, "month")).toThrow(RangeError);
    expect(() => d("1900-01-01").subtract(1, "day")).toThrow(RangeError);
  });

  it("starts and ends units", () => {
    const nd = d("2082-06-17 13:14:15");
    expect(nd.startOf("month").format("YYYY-MM-DD HH:mm:ss")).toBe("2082-06-01 00:00:00");
    expect(nd.endOf("month").format("YYYY-MM-DD HH:mm:ss.SSS")).toBe("2082-06-31 23:59:59.999");
    expect(nd.startOf("year").format()).toBe("2082-01-01");
    expect(nd.endOf("year").format()).toBe("2082-12-30");
    expect(nd.startOf("quarter").format()).toBe("2082-04-01");
    expect(nd.startOf("week").format("YYYY-MM-DD dd")).toBe("2082-06-12 Sun");
    expect(nd.endOf("week").format("YYYY-MM-DD dd")).toBe("2082-06-18 Sat");
    expect(nd.startOf("week", 1).format("dd")).toBe("Mon");
    expect(nd.startOf("day").format("HH:mm")).toBe("00:00");
  });

  it("knows fiscal years", () => {
    expect(d("2082-04-01").fiscalYear()).toBe(2082);
    expect(d("2082-03-31").fiscalYear()).toBe(2081);
    expect(d("2082-06-17").fiscalYearLabel()).toBe("2082/83");
    expect(d("2082-06-17").fiscalQuarter()).toBe(1);
    expect(d("2082-12-01").fiscalQuarter()).toBe(3);
    expect(d("2082-02-01").startOf("fiscalYear").format()).toBe("2081-04-01");
    expect(d("2082-06-17").endOf("fiscalYear").format()).toBe("2083-03-32");
    expect(d("2082-11-02").startOf("fiscalQuarter").format()).toBe("2082-10-01");
    expect(d("2082-11-02").endOf("fiscalQuarter").format()).toBe("2082-12-30");
  });
});

describe("comparison & diff", () => {
  it("compares with precision", () => {
    const a = d("2082-06-16 10:00:00");
    const b = d("2082-06-16 18:00:00");
    expect(a.isBefore(b)).toBe(true);
    expect(a.isBefore(b, "day")).toBe(false);
    expect(a.isSame(b, "day")).toBe(true);
    expect(a.isSame(b)).toBe(false);
    expect(b.isAfter(a)).toBe(true);
    expect(a.isSameOrBefore(b, "day")).toBe(true);
    expect(a.isBefore("2082-06-20")).toBe(true);
  });

  it("checks betweenness", () => {
    const x = d("2082-06-16");
    expect(x.isBetween("2082-06-01", "2082-06-30")).toBe(true);
    expect(x.isBetween("2082-06-30", "2082-06-01")).toBe(true);
    expect(x.isBetween("2082-06-16", "2082-06-30", "day")).toBe(false);
    expect(x.isBetween("2082-06-16", "2082-06-30", "day", "[]")).toBe(true);
  });

  it("diffs", () => {
    expect(d("2082-06-20").diff("2082-06-16", "day")).toBe(4);
    expect(d("2082-06-16").diff("2082-06-20", "days")).toBe(-4);
    expect(d("2083-06-16").diff("2082-06-16", "year")).toBe(1);
    expect(d("2082-09-16").diff("2082-06-16", "month")).toBe(3);
    expect(d("2082-09-15").diff("2082-06-16", "month")).toBe(2);
    expect(d("2082-07-01").diff("2082-06-16", "month", true)).toBeCloseTo(16 / 31, 5);
    expect(d("2082-06-16 12:00").diff("2082-06-16", "hour")).toBe(12);
    expect(d("2082-06-16").diff("2082-06-09", "week")).toBe(1);
  });

  it("finds min, max and sorts", () => {
    const list = ["2082-06-16", "2080-01-01", "2083-12-01"];
    expect(nepalidayjs.min(...list).format()).toBe("2080-01-01");
    expect(nepalidayjs.max(...list).format()).toBe("2083-12-01");
    expect([...list].sort(nepalidayjs.compare)).toEqual(["2080-01-01", "2082-06-16", "2083-12-01"]);
  });
});

describe("v0.0.x compatibility", () => {
  it("keeps mutating setters and shortcuts", () => {
    const nd = d("2082-06-16 14:30:45");
    nd.setYear(2081).setMonth(2).setDay(5);
    expect(nd.format()).toBe("2081-02-05");
    nd.addDays(10).subMonth().addYears(3);
    expect(nd.format()).toBe("2084-01-15");
    expect(() => nd.setHour(25)).toThrow("Invalid Hour");
    expect(() => nd.setMinute(61)).toThrow("Invalid Minute");
    expect(() => nd.setSecond(61)).toThrow("Invalid Second");
    expect(() => nd.addDays(Number.NaN)).toThrow();
  });

  it("keeps setLocale semantics", () => {
    const nd = d("2082-06-17");
    nd.setLocale("np");
    expect(nd.getLocale()).toBe("np");
    nd.setLocale("invalid");
    expect(nd.getLocale()).toBe("en");
  });

  it("keeps toObject and toArray", () => {
    const nd = d("2082-06-16 14:30:45");
    expect(nd.toObject()).toMatchObject({ year: 2082, month: 6, day: 16, hour: 14, minute: 30, second: 45 });
    expect(nd.toArray()).toEqual(["2082", "6", "16", "14", "30", "45"]);
    expect(nd.toArray(true, true, true)).toEqual(["2082", "6", "16", "5", "14", "30"]);
  });
});

describe("factory statics", () => {
  afterEach(() => {
    nepalidayjs.locale("en");
  });

  it("exposes names and bounds", () => {
    expect(nepalidayjs.months()[0]).toBe("Baisakh");
    expect(nepalidayjs.months("np")[11]).toBe("चैत्र");
    expect(nepalidayjs.weekdaysShort("np")[0]).toBe("आइत");
    expect(nepalidayjs.minDate().format()).toBe("1900-01-01");
    expect(nepalidayjs.maxDate().format()).toBe("2100-12-31");
    expect([nepalidayjs.minYear(), nepalidayjs.maxYear()]).toEqual([1900, 2100]);
    expect(nepalidayjs.daysInMonth(2082, 6)).toBe(31);
    expect(nepalidayjs.adToBs(2025, 10, 3)).toEqual({ year: 2082, month: 6, day: 17 });
    expect(nepalidayjs.bsToAd(2082, 6, 17)).toEqual({ year: 2025, month: 10, day: 3 });
  });

  it("switches global locale for new instances", () => {
    nepalidayjs.locale("np");
    expect(d("2082-06-17").format("MMMM")).toBe("आश्विन");
    expect(() => nepalidayjs.locale("xx")).toThrow(RangeError);
  });

  it("registers custom locales", () => {
    nepalidayjs.registerLocale({ name: "np-latn", numerals: "latn" }, { parent: "np" });
    expect(d("2082-06-17").locale("np-latn").format("D MMMM YYYY")).toBe("17 आश्विन 2082");
  });

  it("installs plugins once", () => {
    let calls = 0;
    const plugin = (_: unknown, cls: typeof NepaliDate) => {
      calls++;
      (cls.prototype as unknown as { isFriday(): boolean }).isFriday = function (this: NepaliDate) {
        return this.dayOfWeek() === 6;
      };
    };
    nepalidayjs.extend(plugin);
    nepalidayjs.extend(plugin);
    expect(calls).toBe(1);
    expect((d("2082-06-17") as unknown as { isFriday(): boolean }).isFriday()).toBe(true);
  });
});
