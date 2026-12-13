import { describe, expect, it } from "vitest";
import {
  localeday,
  localeMonth,
  localenumber,
  localeShortday,
  localeShortMonth,
} from "../src/locale";
import { formatNepaliNumber, toCurrency, toEnglishDigits, toNepaliDigits, toWords } from "../src/numbers";

describe("numbers", () => {
  it("converts digits both ways", () => {
    expect(toNepaliDigits("Price 1500$")).toBe("Price १५००$");
    expect(toEnglishDigits("१२३-abc")).toBe("123-abc");
  });

  it("groups in lakh/crore", () => {
    expect(formatNepaliNumber(1234567)).toBe("12,34,567");
    expect(formatNepaliNumber("123")).toBe("123");
    expect(formatNepaliNumber("-12345678.50")).toBe("-1,23,45,678.50");
  });

  it("formats currency like the PHP package", () => {
    expect(toCurrency(1234567)).toBe("रू १२,३४,५६७");
    expect(toCurrency(1234567, { locale: "en", symbol: "Rs.", only: true })).toBe("Rs. 12,34,567 /-");
  });

  it("writes amounts in words", () => {
    expect(toWords(1234567)).toBe("Twelve Lakh Thirty Four Thousand Five Hundred Sixty Seven Rupees");
    expect(toWords("150.5")).toBe("One Hundred Fifty Rupees and Fifty Paisa");
    expect(toWords(150, { locale: "np" })).toBe("एक सय पचास रुपैंया");
    expect(toWords(105, { currency: false, only: true })).toBe("One Hundred Five Only");
    expect(toWords(0, { currency: false })).toBe("Zero");
    expect(() => toWords("abc")).toThrow(TypeError);
  });
});

describe("legacy locale helpers", () => {
  it("localise and wrap", () => {
    expect(localenumber(789, "np")).toBe("७८९");
    expect(localenumber("456", "en")).toBe("456");
    expect(localeShortMonth(13, "en")).toBe("Bai");
    expect(localeShortMonth(0, "np")).toBe("चै");
    expect(localeMonth(1, "np")).toBe("बैशाख");
    expect(localeShortday(-1, "en")).toBe("Fri");
    expect(localeday(-2, "np")).toBe("बिहिबार");
  });
});
