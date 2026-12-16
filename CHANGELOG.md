# Changelog

All notable changes to `nepali-day-js` will be documented in this file.

## 1.0.1 - Unreleased

First 1.x release. (1.0.0 was published and then removed from npm, so that version number cannot be reused.)

### Added
- dayjs-style immutable API: `add`/`subtract` for every unit, `startOf`/`endOf`, `diff` (with fractional months), `isBetween`, `isSameOrBefore`/`isSameOrAfter`, `get`/`set`, unit getter/setters.
- Format-based parsing (`nepalidayjs(input, format)`), `tryParse`, `isValid`, `fromTimestamp`, `nowInNepal`, `min`/`max`/`compare`.
- New format tokens: `[escaped text]`, `\c`, `Q`, `X`, `x`, `Z`, `ZZ`, `SSS`, `a`.
- Locale registry (`registerLocale` with a parent and aliases), `ne`/`nep` aliases for `np`.
- Fiscal year helpers: `fiscalYear`, `fiscalYearLabel`, `fiscalQuarter`, `startOf("fiscalYear")`.
- Nepali number helpers: `toNepaliDigits`, `toEnglishDigits`, `formatNepaliNumber`, `toCurrency`, `toWords` (also `nepali-day-js/numbers`).
- Plugins via `nepalidayjs.extend`.
- ESM, CommonJS and browser (IIFE) builds with type declarations.

### Changed
- Calendar table replaced with the one from the PHP package; supported range is now 1900–2100 BS (was 2000–2099).
- Conversion uses a prefix-sum table and binary search instead of day-by-day loops.
- Invalid dates throw a `RangeError` when created.
- `isBefore`/`isAfter`/`isSame` compare to the millisecond unless a unit is given.
- `H`, `h`, `m`, `s` format tokens are unpadded; `toString()` no longer appends AM/PM.
- A number argument is read as a timestamp.

### Fixed
- Year arithmetic and several `subtract` cases; `add` now keeps seconds, milliseconds and the locale.

### Deprecated
- Mutating helpers (`setYear`, `addDays`, `subMonths` …) and `convertToUnicode`/`convertToDigit`.

## 0.0.1 - 2025-10-03

**Full Changelog**: https://github.com/rohanAdhikari1/NepaliDate/commits/v0.0.1
