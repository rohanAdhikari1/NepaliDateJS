"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  MAX_YEAR_BS: () => MAX_YEAR_BS,
  MIN_YEAR_BS: () => MIN_YEAR_BS,
  NepaliDate: () => NepaliDate,
  default: () => src_default,
  formatNepaliNumber: () => formatNepaliNumber,
  toCurrency: () => toCurrency,
  toEnglishDigits: () => toEnglishDigits,
  toNepaliDigits: () => toNepaliDigits,
  toWords: () => toWords
});
module.exports = __toCommonJS(src_exports);

// src/constant.ts
var MIN_YEAR_BS = 1900;
var MAX_YEAR_BS = 2100;
var TABLE_START_YEAR_BS = 1899;
var ANCHOR_AD = { year: 1843, month: 4, day: 13 };
var BS_MONTH_DAYS = [
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1899
  [31, 32, 31, 32, 31, 30, 30, 30, 30, 29, 29, 30],
  // 1900
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1901
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1902
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1903
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1904
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1905
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1906
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1907
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1908
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1909
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1910
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1911
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1912
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1913
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1914
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1915
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1916
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1917
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  // 1918
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1919
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1920
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1921
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1922
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1923
  [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  // 1924
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1925
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1926
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1927
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1928
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1929
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1930
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1931
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1932
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1933
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1934
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1935
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1936
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1937
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1938
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1939
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1940
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1941
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1942
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1943
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1944
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1945
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1946
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1947
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1948
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1949
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1950
  [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  // 1951
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1952
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1953
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1954
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1955
  [31, 31, 32, 31, 31, 31, 30, 30, 30, 29, 30, 30],
  // 1956
  [31, 31, 32, 31, 31, 31, 30, 29, 29, 29, 30, 31],
  // 1957
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1958
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1959
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1960
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1961
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1962
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1963
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1964
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1965
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1966
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1967
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1968
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1969
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1970
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1971
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1972
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1973
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1974
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1975
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1976
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1977
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1978
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1979
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1980
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1981
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1982
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1983
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1984
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1985
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1986
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1987
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1988
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 1989
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 1990
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1991
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 1992
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1993
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1994
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1995
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 1996
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 1997
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1998
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 1999
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2000
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2001
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2002
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2003
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2004
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2005
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2006
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2007
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  // 2008
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2009
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2010
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2011
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 2012
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2013
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2014
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2015
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 2016
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2017
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2018
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2019
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2020
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2021
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 2022
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2023
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2024
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2025
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2026
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2027
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2028
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  // 2029
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2030
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2031
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2032
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2033
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2034
  [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  // 2035
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2036
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2037
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2038
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 2039
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2040
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2041
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2042
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 2043
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2044
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2045
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2046
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2047
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2048
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 2049
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2050
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2051
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2052
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 2053
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2054
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2055
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  // 2056
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2057
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2058
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2059
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2060
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2061
  [31, 31, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  // 2062
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2063
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2064
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2065
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  // 2066
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2067
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2068
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2069
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  // 2070
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2071
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2072
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2073
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2074
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2075
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 2076
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2077
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2078
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2079
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  // 2080
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  // 2081
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2082
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  // 2083
  [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2084
  [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  // 2085
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2086
  [31, 31, 32, 31, 31, 31, 30, 30, 30, 30, 30, 30],
  // 2087
  [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  // 2088
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2089
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2090
  [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
  // 2091
  [30, 31, 32, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2092
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2093
  [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2094
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 30, 30, 30],
  // 2095
  [30, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  // 2096
  [31, 32, 31, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  // 2097
  [31, 31, 32, 31, 31, 31, 29, 30, 29, 30, 29, 31],
  // 2098
  [31, 31, 32, 31, 31, 31, 30, 29, 29, 30, 30, 30],
  // 2099
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  // 2100
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31]
  // 2101
];
var MONTHS_EN = [
  "Baisakh",
  "Jestha",
  "Ashadh",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mansir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra"
];
var MONTHS_SHORT_EN = [
  "Bai",
  "Jes",
  "Ash",
  "Shr",
  "Bha",
  "Asw",
  "Kar",
  "Man",
  "Pou",
  "Mag",
  "Fal",
  "Cha"
];
var MONTHS_NP = [
  "\u092C\u0948\u0936\u093E\u0916",
  "\u091C\u094D\u092F\u0947\u0937\u094D\u0920",
  "\u0906\u0937\u093E\u0922",
  "\u0936\u094D\u0930\u093E\u0935\u0923",
  "\u092D\u093E\u0926\u094D\u0930",
  "\u0906\u0936\u094D\u0935\u093F\u0928",
  "\u0915\u093E\u0930\u094D\u0924\u093F\u0915",
  "\u092E\u0902\u0938\u093F\u0930",
  "\u092A\u094C\u0937",
  "\u092E\u093E\u0918",
  "\u092B\u093E\u0932\u094D\u0917\u0941\u0923",
  "\u091A\u0948\u0924\u094D\u0930"
];
var MONTHS_SHORT_NP = [
  "\u092C\u0948",
  "\u091C\u0947",
  "\u0905",
  "\u0936\u094D\u0930\u093E",
  "\u092D\u093E",
  "\u0906",
  "\u0915\u093E",
  "\u092E\u0902",
  "\u092A\u094C",
  "\u092E\u093E",
  "\u092B\u093E",
  "\u091A\u0948"
];
var NUM_NP = [
  "\u0966",
  "\u0967",
  "\u0968",
  "\u0969",
  "\u096A",
  "\u096B",
  "\u096C",
  "\u096D",
  "\u096E",
  "\u096F"
];
var WEEKDAYS_SHORT_EN = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat"
];
var WEEKDAYS_MIN_EN = [
  "Su",
  "Mo",
  "Tu",
  "We",
  "Th",
  "Fr",
  "Sa"
];
var WEEKDAYS_LONG_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
var WEEKDAYS_SHORT_NP = [
  "\u0906\u0907\u0924",
  "\u0938\u094B\u092E",
  "\u092E\u0902\u0917\u0932",
  "\u092C\u0941\u0927",
  "\u092C\u093F\u0939\u093F",
  "\u0936\u0941\u0915\u094D\u0930",
  "\u0936\u0928\u093F"
];
var WEEKDAYS_MIN_NP = [
  "\u0906",
  "\u0938\u094B",
  "\u092E\u0902",
  "\u092C\u0941",
  "\u092C\u093F",
  "\u0936\u0941",
  "\u0936"
];
var WEEKDAYS_LONG_NP = [
  "\u0906\u0907\u0924\u092C\u093E\u0930",
  "\u0938\u094B\u092E\u092C\u093E\u0930",
  "\u092E\u0919\u094D\u0917\u0932\u092C\u093E\u0930",
  "\u092C\u0941\u0927\u092C\u093E\u0930",
  "\u092C\u093F\u0939\u093F\u092C\u093E\u0930",
  "\u0936\u0941\u0915\u094D\u0930\u092C\u093E\u0930",
  "\u0936\u0928\u093F\u092C\u093E\u0930"
];
var FISCAL_YEAR_START_MONTH = 4;
var MS_PER_SECOND = 1e3;
var MS_PER_MINUTE = 60 * MS_PER_SECOND;
var MS_PER_HOUR = 60 * MS_PER_MINUTE;
var MS_PER_DAY = 24 * MS_PER_HOUR;

// src/calendar.ts
var isLeapYear = (year) => year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
var getDaysInADMonth = (year, month) => month === 2 ? isLeapYear(year) ? 29 : 28 : [4, 6, 9, 11].includes(month) ? 30 : 31;
var adToDayNumber = (year, month, day) => {
  const y = month <= 2 ? year - 1 : year;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const mp = (month + 9) % 12;
  const doy = Math.floor((153 * mp + 2) / 5) + day - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
};
var dayNumberToAd = (dayNumber) => {
  const z = dayNumber + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor(
    (doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365
  );
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  const year = yoe + era * 400 + (month <= 2 ? 1 : 0);
  return [year, month, day];
};
var weekdayOfDayNumber = (dayNumber) => ((dayNumber + 4) % 7 + 7) % 7;
var TABLE_END_YEAR_BS = TABLE_START_YEAR_BS + BS_MONTH_DAYS.length - 1;
var MONTH_STARTS = (() => {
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
  const anchorIndex = (MIN_YEAR_BS - TABLE_START_YEAR_BS) * 12;
  const shift = adToDayNumber(ANCHOR_AD.year, ANCHOR_AD.month, ANCHOR_AD.day) - starts[anchorIndex];
  for (let j = 0; j < starts.length; j++) starts[j] += shift;
  return starts;
})();
var monthIndex = (year, month) => (year - TABLE_START_YEAR_BS) * 12 + month - 1;
var inTable = (year) => Number.isInteger(year) && year >= TABLE_START_YEAR_BS && year <= TABLE_END_YEAR_BS;
var isSupportedBsYear = (year) => Number.isInteger(year) && year >= MIN_YEAR_BS && year <= MAX_YEAR_BS;
var getDaysInBSMonth = (year, month) => {
  if (!inTable(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new RangeError(
      `No calendar data for BS ${year}-${month}. Supported years: ${MIN_YEAR_BS}-${MAX_YEAR_BS}.`
    );
  }
  return BS_MONTH_DAYS[year - TABLE_START_YEAR_BS][month - 1];
};
var getDaysInBSYear = (year) => {
  if (!inTable(year)) {
    throw new RangeError(`No calendar data for BS year ${year}.`);
  }
  const i = monthIndex(year, 1);
  return MONTH_STARTS[i + 12] - MONTH_STARTS[i];
};
var isValidBsDate = (year, month, day) => isSupportedBsYear(year) && Number.isInteger(month) && month >= 1 && month <= 12 && Number.isInteger(day) && day >= 1 && day <= getDaysInBSMonth(year, month);
var isValidAdDate = (year, month, day) => Number.isInteger(year) && Number.isInteger(month) && month >= 1 && month <= 12 && Number.isInteger(day) && day >= 1 && day <= getDaysInADMonth(year, month);
var bsToDayNumber = (year, month, day) => MONTH_STARTS[monthIndex(year, month)] + day - 1;
var MIN_DAY_NUMBER = bsToDayNumber(MIN_YEAR_BS, 1, 1);
var MAX_DAY_NUMBER = bsToDayNumber(MAX_YEAR_BS + 1, 1, 1) - 1;
var isSupportedDayNumber = (dayNumber) => Number.isInteger(dayNumber) && dayNumber >= MIN_DAY_NUMBER && dayNumber <= MAX_DAY_NUMBER;
var dayNumberToBs = (dayNumber) => {
  if (dayNumber < MONTH_STARTS[0] || dayNumber >= MONTH_STARTS[MONTH_STARTS.length - 1]) {
    throw new RangeError(
      `Date is outside the supported range (${MIN_YEAR_BS}-${MAX_YEAR_BS} BS).`
    );
  }
  let lo = 0;
  let hi = MONTH_STARTS.length - 2;
  while (lo < hi) {
    const mid = lo + hi + 1 >> 1;
    if (MONTH_STARTS[mid] <= dayNumber) lo = mid;
    else hi = mid - 1;
  }
  return [
    TABLE_START_YEAR_BS + Math.floor(lo / 12),
    lo % 12 + 1,
    dayNumber - MONTH_STARTS[lo] + 1
  ];
};
var assertSupported = (dayNumber, label) => {
  if (!isSupportedDayNumber(dayNumber)) {
    throw new RangeError(
      `${label} is outside the supported range (${MIN_YEAR_BS}-01-01 to ${MAX_YEAR_BS}-12-${getDaysInBSMonth(MAX_YEAR_BS, 12)} BS).`
    );
  }
};
var adToBs = (year, month, day) => {
  if (!isValidAdDate(year, month, day)) {
    throw new RangeError(`Invalid AD date: ${year}-${month}-${day}.`);
  }
  const dayNumber = adToDayNumber(year, month, day);
  assertSupported(dayNumber, `AD date ${year}-${month}-${day}`);
  return dayNumberToBs(dayNumber);
};
var bsToAd = (year, month, day) => {
  if (!isValidBsDate(year, month, day)) {
    throw new RangeError(
      `Invalid BS date: ${year}-${month}-${day}. Supported years: ${MIN_YEAR_BS}-${MAX_YEAR_BS}.`
    );
  }
  return dayNumberToAd(bsToDayNumber(year, month, day));
};

// src/numbers.ts
var NP_DIGIT_RE = /[०-९]/g;
var EN_DIGIT_RE = /[0-9]/g;
var toNepaliDigits = (value) => String(value).replace(EN_DIGIT_RE, (d) => NUM_NP[+d]);
var toEnglishDigits = (value) => String(value).replace(NP_DIGIT_RE, (d) => String(d.charCodeAt(0) - 2406));
var formatNepaliNumber = (value) => {
  const text = toEnglishDigits(String(value)).trim();
  const negative = text.startsWith("-");
  const [intPart = "", decPart] = (negative ? text.slice(1) : text).split(".");
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  const grouped = rest ? `${rest},${last3}` : last3;
  const decimals = decPart && Number(decPart) > 0 ? `.${decPart}` : "";
  return `${negative ? "-" : ""}${grouped}${decimals}`;
};
var EN_WORDS = {
  0: "Zero",
  1: "One",
  2: "Two",
  3: "Three",
  4: "Four",
  5: "Five",
  6: "Six",
  7: "Seven",
  8: "Eight",
  9: "Nine",
  10: "Ten",
  11: "Eleven",
  12: "Twelve",
  13: "Thirteen",
  14: "Fourteen",
  15: "Fifteen",
  16: "Sixteen",
  17: "Seventeen",
  18: "Eighteen",
  19: "Nineteen",
  20: "Twenty",
  30: "Thirty",
  40: "Forty",
  50: "Fifty",
  60: "Sixty",
  70: "Seventy",
  80: "Eighty",
  90: "Ninety"
};
var NP_WORDS = [
  "",
  "\u090F\u0915",
  "\u0926\u0941\u0908",
  "\u0924\u0940\u0928",
  "\u091A\u093E\u0930",
  "\u092A\u093E\u0901\u091A",
  "\u091B",
  "\u0938\u093E\u0924",
  "\u0906\u0920",
  "\u0928\u094C",
  "\u0926\u0938",
  "\u090F\u0918\u093E\u0930",
  "\u092C\u093E\u0939\u094D\u0930",
  "\u0924\u0947\u0939\u094D\u0930",
  "\u091A\u094C\u0927",
  "\u092A\u0928\u094D\u0927\u094D\u0930",
  "\u0938\u094B\u0939\u094D\u0930",
  "\u0938\u0924\u094D\u0930",
  "\u0905\u0920\u093E\u0939\u094D\u0930",
  "\u0909\u0928\u094D\u0928\u093E\u0907\u0938",
  "\u092C\u0940\u0938",
  "\u090F\u0915\u093E\u0907\u0938",
  "\u092C\u093E\u0907\u0938",
  "\u0924\u0947\u0907\u0938",
  "\u091A\u094C\u092C\u0940\u0938",
  "\u092A\u091A\u0940\u0938",
  "\u091B\u092C\u094D\u092C\u0940\u0938",
  "\u0938\u0924\u094D\u0924\u093E\u0907\u0938",
  "\u0905\u0920\u094D\u0920\u093E\u0907\u0938",
  "\u0909\u0928\u0928\u094D\u0924\u0940\u0938",
  "\u0924\u0940\u0938",
  "\u090F\u0915\u0924\u0940\u0938",
  "\u092C\u0924\u0940\u0938",
  "\u0924\u0947\u0924\u0940\u0938",
  "\u091A\u094C\u0924\u0940\u0938",
  "\u092A\u0948\u0924\u0940\u0938",
  "\u091B\u0924\u0940\u0938",
  "\u0938\u0930\u0924\u0940\u0938",
  "\u0905\u0930\u0924\u0940\u0938",
  "\u0909\u0928\u0928\u091A\u093E\u0932\u0940\u0938",
  "\u091A\u093E\u0932\u0940\u0938",
  "\u090F\u0915\u091A\u093E\u0932\u0940\u0938",
  "\u092C\u092F\u093E\u0932\u093F\u0938",
  "\u0924\u0940\u0930\u091A\u093E\u0932\u0940\u0938",
  "\u091A\u094C\u0935\u093E\u0932\u093F\u0938",
  "\u092A\u0948\u0902\u0924\u093E\u0932\u093F\u0938",
  "\u091B\u092F\u093E\u0932\u093F\u0938",
  "\u0938\u0930\u091A\u093E\u0932\u0940\u0938",
  "\u0905\u0930\u091A\u093E\u0932\u0940\u0938",
  "\u0909\u0928\u0928\u091A\u093E\u0938",
  "\u092A\u091A\u093E\u0938",
  "\u090F\u0915\u093E\u0909\u0928\u094D\u0928",
  "\u092C\u093E\u0909\u0928\u094D\u0928",
  "\u0924\u094D\u0930\u093F\u092A\u0928\u094D\u0928",
  "\u091A\u094C\u0935\u0928\u094D\u0928",
  "\u092A\u091A\u094D\u092A\u0928\u094D\u0928",
  "\u091B\u092A\u0928\u094D\u0928",
  "\u0938\u0928\u094D\u0924\u093E\u0909\u0928\u094D\u0928",
  "\u0905\u0928\u094D\u0920\u093E\u0909\u0901\u0928\u094D\u0928",
  "\u0909\u0928\u093E\u0928\u094D\u0928\u094D\u0938\u093E\u0920\u0940",
  "\u0938\u093E\u0920\u0940",
  "\u090F\u0915\u0938\u093E\u0920\u0940",
  "\u092C\u093E\u0938\u093E\u0920\u0940",
  "\u0924\u0940\u0930\u0938\u093E\u0920\u0940",
  "\u091A\u094C\u0902\u0938\u093E\u0920\u0940",
  "\u092A\u0948\u0938\u093E\u0920\u0940",
  "\u091B\u0948\u0938\u0920\u0940",
  "\u0938\u0924\u094D\u0938\u0920\u094D\u0920\u0940",
  "\u0905\u0930\u094D\u0938\u0920\u094D\u0920\u0940",
  "\u0909\u0928\u0928\u094D\u0938\u0924\u094D\u0924\u0930\u0940",
  "\u0938\u0924\u0930\u0940",
  "\u090F\u0915\u0939\u0924\u094D\u0924\u0930",
  "\u092C\u0939\u0924\u094D\u0924\u0930",
  "\u0924\u094D\u0930\u093F\u0939\u0924\u094D\u0924\u0930",
  "\u091A\u094C\u0939\u0924\u094D\u0924\u0930",
  "\u092A\u091A\u0939\u0924\u094D\u0924\u0930",
  "\u091B\u0939\u0924\u094D\u0924\u0930",
  "\u0938\u0924\u094D\u0939\u0924\u094D\u0924\u0930",
  "\u0905\u0920\u094D\u0939\u0924\u094D\u0924\u0930",
  "\u0909\u0928\u093E\u0938\u094D\u0938\u0940",
  "\u0905\u0938\u094D\u0938\u0940",
  "\u090F\u0915\u093E\u0938\u0940",
  "\u092C\u092F\u093E\u0938\u0940",
  "\u0924\u094D\u0930\u0940\u092F\u093E\u0938\u0940",
  "\u091A\u094C\u0930\u093E\u0938\u0940",
  "\u092A\u091A\u093E\u0938\u0940",
  "\u091B\u092F\u093E\u0938\u0940",
  "\u0938\u0924\u093E\u0938\u0940",
  "\u0905\u0920\u093E\u0938\u0940",
  "\u0909\u0928\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0928\u092C\u094D\u092C\u0947",
  "\u090F\u0915\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u092C\u092F\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0924\u094D\u0930\u093F\u092F\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u091A\u094C\u0930\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u092A\u0902\u091A\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u091B\u092F\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0938\u0928\u094D\u0924\u093E\u0928\u094D\u200D\u0928\u092C\u094D\u092C\u0947",
  "\u0905\u0928\u094D\u0920\u093E\u0928\u094D\u0928\u092C\u094D\u092C\u0947",
  "\u0909\u0928\u093E\u0928\u094D\u0938\u092F"
];
var UNITS_EN = ["", "Hundred", "Thousand", "Lakh", "Crore", "Arab", "Kharab", "Neel", "Padma", "Shankh"];
var UNITS_NP = ["", "\u0938\u092F", "\u0939\u091C\u093E\u0930", "\u0932\u093E\u0916", "\u0915\u0930\u094B\u0921", "\u0905\u0930\u092C", "\u0916\u0930\u092C", "\u0928\u0940\u0932", "\u092A\u0926\u094D\u092E", "\u0936\u0902\u0916"];
var twoDigitEn = (n) => {
  if (n < 20) return EN_WORDS[n];
  const ones = n % 10;
  return EN_WORDS[n - ones] + (ones ? ` ${EN_WORDS[ones]}` : "");
};
var integerToWords = (digits, nepali) => {
  const n = digits.replace(/^0+(?=\d)/, "");
  if (n === "0") return nepali ? "\u0936\u0942\u0928\u094D\u092F" : EN_WORDS[0];
  const parts = [n.slice(-2)];
  let rest = n.slice(0, -2);
  if (rest) {
    parts.push(rest.slice(-1));
    rest = rest.slice(0, -1);
  }
  while (rest) {
    parts.push(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (parts.length > 10) {
    throw new RangeError(`Numbers larger than ${nepali ? "\u0936\u0902\u0916" : "Shankh"} are not supported.`);
  }
  const units = nepali ? UNITS_NP : UNITS_EN;
  const words = [];
  for (let i = parts.length - 1; i >= 0; i--) {
    const num2 = Number(parts[i]);
    if (num2 > 0) {
      words.push(nepali ? NP_WORDS[num2] : twoDigitEn(num2));
      if (units[i]) words.push(units[i]);
    }
  }
  return words.join(" ");
};
var isNp = (locale) => !!locale && /^(np|ne|nep)/i.test(locale);
var toWords = (amount, options = {}) => {
  const { currency = true, only = false } = options;
  const nepali = isNp(options.locale);
  const text = toEnglishDigits(String(amount)).trim();
  if (!/^\d+(\.\d+)?$/.test(text)) {
    throw new TypeError(`Expected a non-negative number, received "${amount}".`);
  }
  const [intPart = "0", decPart = ""] = text.split(".");
  let result = integerToWords(intPart, nepali);
  if (currency && result) result += nepali ? " \u0930\u0941\u092A\u0948\u0902\u092F\u093E" : " Rupees";
  const paisa = decPart ? Number(decPart.slice(0, 2).padEnd(2, "0")) : 0;
  if (paisa > 0) {
    const paisaWords = integerToWords(String(paisa), nepali);
    if (currency) {
      result += nepali ? `, ${paisaWords} \u092A\u0948\u0938\u093E` : ` and ${paisaWords} Paisa`;
    } else {
      result += nepali ? ` \u0926\u0936\u092E\u0932\u0935 ${paisaWords}` : ` Point ${paisaWords}`;
    }
  }
  if (only) result += nepali ? " \u092E\u093E\u0924\u094D\u0930" : " Only";
  return result;
};
var toCurrency = (amount, options = {}) => {
  const { symbol = true, group = true, only = false } = options;
  const nepali = options.locale === void 0 ? true : isNp(options.locale);
  let text = group ? formatNepaliNumber(amount) : toEnglishDigits(String(amount));
  if (nepali) text = toNepaliDigits(text);
  if (symbol) text = `${typeof symbol === "string" ? symbol : "\u0930\u0942"} ${text}`;
  if (only) text += nepali ? " \u092E\u093E\u0924\u094D\u0930" : " /-";
  return text;
};

// src/locale.ts
var en = {
  name: "en",
  months: MONTHS_EN,
  monthsShort: MONTHS_SHORT_EN,
  weekdays: WEEKDAYS_LONG_EN,
  weekdaysShort: WEEKDAYS_SHORT_EN,
  weekdaysMin: WEEKDAYS_MIN_EN,
  numerals: "latn"
};
var np = {
  name: "np",
  months: MONTHS_NP,
  monthsShort: MONTHS_SHORT_NP,
  weekdays: WEEKDAYS_LONG_NP,
  weekdaysShort: WEEKDAYS_SHORT_NP,
  weekdaysMin: WEEKDAYS_MIN_NP,
  numerals: "deva"
};
var registry = /* @__PURE__ */ new Map([
  ["en", en],
  ["np", np]
]);
var aliases = /* @__PURE__ */ new Map([
  ["ne", "np"],
  ["nep", "np"],
  ["ne-np", "np"],
  ["en-us", "en"],
  ["en-gb", "en"],
  ["en-np", "en"]
]);
var globalLocale = "en";
var resolveLocale = (name) => {
  if (!name) return void 0;
  const key = String(name).toLowerCase();
  const canonical = aliases.get(key) ?? key;
  return registry.has(canonical) ? canonical : void 0;
};
var getLocaleData = (name) => registry.get(resolveLocale(name) ?? globalLocale) ?? en;
var getAvailableLocales = () => [...registry.keys()];
var registerLocale = (data, options = {}) => {
  const parent = getLocaleData(options.parent ?? "en");
  const name = data.name.toLowerCase();
  const full = { ...parent, ...data, name };
  for (const key of ["months", "monthsShort"]) {
    if (full[key].length !== 12) throw new TypeError(`Locale "${name}": ${key} needs 12 entries.`);
  }
  for (const key of ["weekdays", "weekdaysShort", "weekdaysMin"]) {
    if (full[key].length !== 7) throw new TypeError(`Locale "${name}": ${key} needs 7 entries.`);
  }
  registry.set(name, full);
  for (const alias of options.aliases ?? []) aliases.set(alias.toLowerCase(), name);
  return full;
};
var globalLocaleName = (name) => {
  if (name !== void 0) {
    const resolved = resolveLocale(name);
    if (!resolved) throw new RangeError(`Unknown locale "${name}".`);
    globalLocale = resolved;
  }
  return globalLocale;
};
var localizeDigits = (value, data) => data.numerals === "deva" ? toNepaliDigits(value) : String(value);

// src/format.ts
var TOKEN_RE = /\[([^\]]*)]|\\(.)|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|m{1,2}|s{1,2}|SSS|A|a|Q|X|x|Z{1,2}/g;
var pad = (n, size = 2) => String(Math.abs(n)).padStart(size, "0");
var offsetString = (minutes, separator) => {
  const sign = minutes >= 0 ? "+" : "-";
  const abs = Math.abs(minutes);
  return `${sign}${pad(Math.floor(abs / 60))}${separator}${pad(abs % 60)}`;
};
var meridiem = (loc, hour, minute, lower) => {
  if (loc.meridiem) return loc.meridiem(hour, minute, lower);
  const text = hour < 12 ? "AM" : "PM";
  return lower ? text.toLowerCase() : text;
};
function format(fields, pattern = "YYYY-MM-DD", locale) {
  const loc = typeof locale === "object" ? locale : getLocaleData(locale);
  const num2 = (value) => localizeDigits(value, loc);
  const { year, month, day, dayOfWeek, hour, minute, second, millisecond } = fields;
  return pattern.replace(TOKEN_RE, (match, literal, escaped) => {
    if (literal !== void 0) return literal;
    if (escaped !== void 0) return escaped;
    switch (match) {
      case "YYYY":
        return num2(year);
      case "YYY":
        return num2(String(year).slice(-3));
      case "YY":
        return num2(String(year).slice(-2));
      case "M":
        return num2(month);
      case "MM":
        return num2(pad(month));
      case "MMM":
        return loc.monthsShort[month - 1];
      case "MMMM":
        return loc.months[month - 1];
      case "D":
        return num2(day);
      case "DD":
        return num2(pad(day));
      case "d":
        return num2(dayOfWeek);
      case "dd":
        return loc.weekdaysShort[dayOfWeek - 1];
      case "ddd":
      case "dddd":
        return loc.weekdays[dayOfWeek - 1];
      case "H":
        return num2(hour);
      case "HH":
        return num2(pad(hour));
      case "h":
        return num2(hour % 12 || 12);
      case "hh":
        return num2(pad(hour % 12 || 12));
      case "m":
        return num2(minute);
      case "mm":
        return num2(pad(minute));
      case "s":
        return num2(second);
      case "ss":
        return num2(pad(second));
      case "SSS":
        return num2(pad(millisecond, 3));
      case "A":
        return meridiem(loc, hour, minute, false);
      case "a":
        return meridiem(loc, hour, minute, true);
      case "Q":
        return num2(Math.ceil(month / 3));
      case "X":
        return num2(Math.floor((fields.timestamp?.() ?? 0) / 1e3));
      case "x":
        return num2(fields.timestamp?.() ?? 0);
      case "Z":
        return num2(offsetString(fields.utcOffset?.() ?? 0, ":"));
      case "ZZ":
        return num2(offsetString(fields.utcOffset?.() ?? 0, ""));
      default:
        return match;
    }
  });
}

// src/parse.ts
var DEFAULT_RE = /^(\d{1,4})[-/. ](\d{1,2})[-/. ](\d{1,4})(?:(?:\s+|[Tt])(\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d{1,3}))?)?\s*([AaPp][Mm])?)?$/;
var COMPACT_RE = /^(\d{4})(\d{2})(\d{2})$/;
var to24 = (hour, ampm) => {
  if (!ampm) return hour;
  const pm = ampm.toLowerCase() === "pm";
  if (hour === 12) return pm ? 12 : 0;
  return pm ? hour + 12 : hour;
};
function parseWithOutFormat(input) {
  const text = toEnglishDigits(String(input)).trim();
  const compact = COMPACT_RE.exec(text);
  if (compact) {
    return {
      year: +compact[1],
      month: +compact[2],
      day: +compact[3],
      hour: 0,
      minute: 0,
      second: 0,
      millisecond: 0
    };
  }
  const m = DEFAULT_RE.exec(text);
  if (!m) return null;
  const [, p1 = "", p2 = "", p3 = "", h, i, s, ms, ampm] = m;
  let year;
  let day;
  if (p1.length === 4) {
    year = +p1;
    day = +p3;
  } else if (p3.length === 4) {
    year = +p3;
    day = +p1;
  } else {
    return null;
  }
  return {
    year,
    month: +p2,
    day,
    hour: to24(h ? +h : 0, ampm),
    minute: i ? +i : 0,
    second: s ? +s : 0,
    millisecond: ms ? +ms.padEnd(3, "0") : 0
  };
}
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var namePattern = (pick) => {
  const names = /* @__PURE__ */ new Set();
  for (const name of getAvailableLocales()) for (const n of pick(name)) names.add(n);
  return [...names].sort((a, b) => b.length - a.length).map(escapeRe).join("|");
};
var findName = (value, pick) => {
  const lower = value.toLowerCase();
  for (const name of getAvailableLocales()) {
    const index = pick(name).findIndex((n) => n.toLowerCase() === lower);
    if (index !== -1) return index;
  }
  return -1;
};
var months = (l) => getLocaleData(l).months;
var monthsShort = (l) => getLocaleData(l).monthsShort;
var weekdayNames = (l) => [
  ...getLocaleData(l).weekdays,
  ...getLocaleData(l).weekdaysShort,
  ...getLocaleData(l).weekdaysMin
];
var num = (key) => (f, v) => {
  f[key] = +v;
};
var FORMAT_TOKEN_RE = /\[([^\]]*)]|\\(.)|YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|dd|d|HH|H|hh|h|mm|m|ss|s|SSS|A|a/g;
var cache = /* @__PURE__ */ new Map();
var compile = (format2) => {
  const cached = cache.get(format2);
  if (cached) return cached;
  const setters = [];
  let source = "";
  let last = 0;
  const add = (pattern, setter) => {
    source += setter ? `(${pattern})` : `(?:${pattern})`;
    if (setter) setters.push(setter);
  };
  for (const match of format2.matchAll(FORMAT_TOKEN_RE)) {
    source += escapeRe(format2.slice(last, match.index));
    last = match.index + match[0].length;
    const [token, literal, escaped] = match;
    if (literal !== void 0) {
      source += escapeRe(literal);
      continue;
    }
    if (escaped !== void 0) {
      source += escapeRe(escaped);
      continue;
    }
    switch (token) {
      case "YYYY":
        add("\\d{4}", num("year"));
        break;
      case "YY":
        add("\\d{2}", (f, v) => f.year = 2e3 + +v);
        break;
      case "MMMM":
        add(namePattern(months), (f, v) => f.month = findName(v, months) + 1);
        break;
      case "MMM":
        add(namePattern(monthsShort), (f, v) => f.month = findName(v, monthsShort) + 1);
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
        add("\\d{1,3}", (f, v) => f.millisecond = +v.padEnd(3, "0"));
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
        add("[AaPp][Mm]", (f, v) => f.ampm = v);
        break;
    }
  }
  source += escapeRe(format2.slice(last));
  const compiled = { regex: new RegExp(`^${source}$`, "i"), setters };
  cache.set(format2, compiled);
  return compiled;
};
function setterFor(token) {
  switch (token[0]) {
    case "M":
      return num("month");
    case "D":
      return num("day");
    case "m":
      return num("minute");
    case "s":
      return num("second");
    default:
      return num("hour");
  }
}
function parseWithFormat(input, format2) {
  const { regex, setters } = compile(format2);
  const match = regex.exec(toEnglishDigits(String(input)).trim());
  if (!match) return null;
  const f = {};
  setters.forEach((set, i) => set(f, match[i + 1]));
  if (f.year === void 0 || f.month === void 0 || f.month < 1) return null;
  return {
    year: f.year,
    month: f.month,
    day: f.day ?? 1,
    hour: to24(f.hour ?? 0, f.ampm),
    minute: f.minute ?? 0,
    second: f.second ?? 0,
    millisecond: f.millisecond ?? 0
  };
}
var clearParseCache = () => cache.clear();

// src/NepaliDate.ts
var UNIT_ALIASES = {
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
  milliseconds: "millisecond"
};
var normalizeUnit = (unit) => {
  const long = UNIT_ALIASES[unit] ?? UNIT_ALIASES[unit.toLowerCase()];
  if (!long) throw new RangeError(`Unknown unit "${unit}".`);
  return long;
};
var TIME_UNIT_MS = {
  hour: MS_PER_HOUR,
  minute: MS_PER_MINUTE,
  second: MS_PER_SECOND,
  millisecond: 1
};
var assertInt = (value, name, min, max) => {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(`Invalid ${name}: ${value}. Expected an integer ${min}-${max}.`);
  }
};
var absFloor = (n) => n < 0 ? Math.ceil(n) || 0 : Math.floor(n);
var safeDaysInMonth = (year, month) => {
  try {
    return getDaysInBSMonth(year, month);
  } catch {
    return 30;
  }
};
var NepaliDate = class _NepaliDate {
  constructor({
    year,
    month,
    day,
    hour = 0,
    minute = 0,
    second = 0,
    millisecond = 0,
    locale
  }) {
    if (!isValidBsDate(year, month, day)) {
      throw new RangeError(
        `Invalid BS date: ${year}-${month}-${day}. Supported range: ${MIN_YEAR_BS}-01-01 to ${MAX_YEAR_BS}-12-${getDaysInBSMonth(MAX_YEAR_BS, 12)}.`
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
  static _fromDayNumber(dayNumber, timeMs, locale) {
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
    return new _NepaliDate({ year, month, day, hour, minute, second, millisecond, locale });
  }
  /** From a JS Date, using its local date and time. */
  static fromAd(date, locale) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      throw new TypeError("Expected a valid Date instance.");
    }
    const dn = adToDayNumber(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const time = date.getHours() * MS_PER_HOUR + date.getMinutes() * MS_PER_MINUTE + date.getSeconds() * MS_PER_SECOND + date.getMilliseconds();
    return _NepaliDate._fromDayNumber(dn, time, resolveLocale(locale) ?? globalLocaleName());
  }
  /**
   * From a Unix timestamp in ms. With `utcOffsetMinutes` the wall clock of
   * that offset is used (345 = Nepal Time, UTC+05:45); otherwise local time.
   */
  static fromTimestamp(timestamp, utcOffsetMinutes, locale) {
    if (!Number.isFinite(timestamp)) throw new TypeError("Expected a finite timestamp.");
    if (utcOffsetMinutes === void 0) return _NepaliDate.fromAd(new Date(timestamp), locale);
    const shifted = timestamp + utcOffsetMinutes * MS_PER_MINUTE;
    const dn = Math.floor(shifted / MS_PER_DAY);
    return _NepaliDate._fromDayNumber(
      dn,
      shifted - dn * MS_PER_DAY,
      resolveLocale(locale) ?? globalLocaleName()
    );
  }
  /** Current date-time (local time, or the wall clock at `utcOffsetMinutes`). */
  static now(utcOffsetMinutes) {
    return _NepaliDate.fromTimestamp(Date.now(), utcOffsetMinutes);
  }
  /** Current date-time in Nepal (UTC+05:45), whatever the runtime's time zone. */
  static nowInNepal() {
    return _NepaliDate.now(345);
  }
  /**
   * Parse a BS date string, optionally with a format. Throws on failure;
   * see {@link NepaliDate.tryParse} for a non-throwing variant.
   */
  static parse(input, format2, locale) {
    const fields = format2 ? parseWithFormat(input, format2) : parseWithOutFormat(input);
    if (!fields) throw new RangeError(`Invalid Date String: "${input}".`);
    return _NepaliDate._fromFields(fields, locale);
  }
  /** Like {@link NepaliDate.parse} but returns null instead of throwing. */
  static tryParse(input, format2, locale) {
    try {
      return _NepaliDate.parse(input, format2, locale);
    } catch {
      return null;
    }
  }
  static _fromFields(fields, locale) {
    return new _NepaliDate(locale === void 0 ? fields : { ...fields, locale });
  }
  /** Whether a value is a NepaliDate instance. */
  static isNepaliDate(value) {
    return value instanceof _NepaliDate;
  }
  /** Coerce any supported input into a NepaliDate (used by comparison methods). */
  static from(input, format2) {
    if (input === null || input === void 0) return _NepaliDate.now();
    if (input instanceof _NepaliDate) return input.clone();
    if (input instanceof Date) return _NepaliDate.fromAd(input);
    if (typeof input === "number") return _NepaliDate.fromTimestamp(input);
    if (typeof input === "string") return _NepaliDate.parse(input, format2);
    if (typeof input === "object" && "year" in input && "month" in input && "day" in input) {
      return new _NepaliDate(input);
    }
    throw new TypeError("Unsupported date");
  }
  /** A copy of this date. */
  clone() {
    return new _NepaliDate(this._props());
  }
  _props() {
    return {
      year: this._year,
      month: this._month,
      day: this._day,
      hour: this._hour,
      minute: this._minute,
      second: this._second,
      millisecond: this._millisecond,
      locale: this._locale
    };
  }
  _with(changes) {
    return new _NepaliDate({ ...this._props(), ...changes });
  }
  /** Milliseconds since the start of the day. */
  _timeMs() {
    return this._hour * MS_PER_HOUR + this._minute * MS_PER_MINUTE + this._second * MS_PER_SECOND + this._millisecond;
  }
  /** Time-zone free position on the timeline: day number * 1 day + time. Used for comparison and diff. */
  _naive() {
    return this._dayNumber * MS_PER_DAY + this._timeMs();
  }
  year(value) {
    return value === void 0 ? this._year : this.set("year", value);
  }
  month(value) {
    return value === void 0 ? this._month : this.set("month", value);
  }
  day(value) {
    return value === void 0 ? this._day : this.set("day", value);
  }
  date(value) {
    return value === void 0 ? this._day : this.set("day", value);
  }
  hour(value) {
    if (value === void 0) return this._hour;
    assertInt(value, "hour", 0, 23);
    return this._with({ hour: value });
  }
  minute(value) {
    if (value === void 0) return this._minute;
    assertInt(value, "minute", 0, 59);
    return this._with({ minute: value });
  }
  second(value) {
    if (value === void 0) return this._second;
    assertInt(value, "second", 0, 59);
    return this._with({ second: value });
  }
  millisecond(value) {
    if (value === void 0) return this._millisecond;
    assertInt(value, "millisecond", 0, 999);
    return this._with({ millisecond: value });
  }
  /** Day of week: 1 = Sunday ... 7 = Saturday. */
  dayOfWeek() {
    return weekdayOfDayNumber(this._dayNumber) + 1;
  }
  /** Day of week: 0 = Sunday ... 6 = Saturday (JS `Date#getDay` convention). */
  weekday() {
    return weekdayOfDayNumber(this._dayNumber);
  }
  /** Quarter of the BS year, 1-4 (Baisakh-Ashadh = 1). */
  quarter() {
    return Math.ceil(this._month / 3);
  }
  /** Day of the BS year, 1-366. */
  dayOfYear() {
    return this._dayNumber - bsToDayNumber(this._year, 1, 1) + 1;
  }
  /** Days in this date's month. */
  daysInMonth() {
    return getDaysInBSMonth(this._year, this._month);
  }
  /** Days in this date's BS year. */
  daysInYear() {
    return bsToDayNumber(this._year + 1, 1, 1) - bsToDayNumber(this._year, 1, 1);
  }
  /** Fiscal year (starting 1 Shrawan) this date falls in, as its first BS year: 2082 for 2082/83. */
  fiscalYear() {
    return this._month >= FISCAL_YEAR_START_MONTH ? this._year : this._year - 1;
  }
  /** Fiscal year label in the locale, e.g. "2082/83" or "२०८२/८३". */
  fiscalYearLabel() {
    const fy = this.fiscalYear();
    return localizeDigits(`${fy}/${String(fy + 1).slice(-2)}`, getLocaleData(this._locale));
  }
  /** Fiscal quarter 1-4 (Shrawan-Ashwin = 1). */
  fiscalQuarter() {
    return Math.floor((this._month - FISCAL_YEAR_START_MONTH + 12) % 12 / 3) + 1;
  }
  /** Value of a unit. */
  get(unit) {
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
  set(unit, value) {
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
  add(value, unit = "millisecond") {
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
        return _NepaliDate._fromDayNumber(this._dayNumber + Math.round(value) * 7, this._timeMs(), this._locale);
      case "day":
        return _NepaliDate._fromDayNumber(this._dayNumber + Math.round(value), this._timeMs(), this._locale);
      default:
        return _NepaliDate._fromDayNumber(
          this._dayNumber,
          this._timeMs() + Math.round(value * TIME_UNIT_MS[u]),
          this._locale
        );
    }
  }
  /** A copy moved back by `value` units. */
  subtract(value, unit = "millisecond") {
    return this.add(-value, unit);
  }
  _addMonths(months2) {
    const total = this._year * 12 + (this._month - 1) + months2;
    const year = Math.floor(total / 12);
    const month = total % 12 + 1;
    if (!isSupportedBsYear(year)) {
      throw new RangeError(`Date is outside the supported range (${MIN_YEAR_BS}-${MAX_YEAR_BS} BS).`);
    }
    const day = Math.min(this._day, getDaysInBSMonth(year, month));
    return this._with({ year, month, day });
  }
  /** Start of a unit: startOf("month") is the 1st at 00:00:00.000. `weekStart` 0 = Sunday. */
  startOf(unit, weekStart = 0) {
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
        return _NepaliDate._fromDayNumber(this._dayNumber - back, 0, this._locale);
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
  endOf(unit, weekStart = 0) {
    const u = unit === "fiscalYear" || unit === "fiscalQuarter" ? unit : normalizeUnit(unit);
    const last = { hour: 23, minute: 59, second: 59, millisecond: 999 };
    const monthEnd = (year, month) => ({
      year,
      month,
      day: getDaysInBSMonth(year, month),
      ...last
    });
    switch (u) {
      case "year":
        return this._with(monthEnd(this._year, 12));
      case "quarter":
        return this._with(monthEnd(this._year, this.quarter() * 3));
      case "month":
        return this._with(monthEnd(this._year, this._month));
      case "week": {
        const forward = 6 - (this.weekday() - weekStart + 7) % 7;
        return _NepaliDate._fromDayNumber(this._dayNumber + forward, MS_PER_DAY - 1, this._locale);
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
  diff(other, unit = "millisecond", float = false) {
    const that = _NepaliDate.from(other);
    const u = normalizeUnit(unit);
    const delta = this._naive() - that._naive();
    let result;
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
        result = delta / TIME_UNIT_MS[u];
    }
    return float ? result : absFloor(result);
  }
  /** Whether this is before `other`, compared at `unit` precision (default millisecond). */
  isBefore(other, unit = "millisecond") {
    const that = _NepaliDate.from(other);
    return this.endOf(unit)._naive() < that._naive();
  }
  /** Whether this is after `other`, compared at `unit` precision (default millisecond). */
  isAfter(other, unit = "millisecond") {
    const that = _NepaliDate.from(other);
    return that._naive() < this.startOf(unit)._naive();
  }
  /** Whether this and `other` fall in the same `unit` (default millisecond). */
  isSame(other, unit = "millisecond") {
    const that = _NepaliDate.from(other)._naive();
    return this.startOf(unit)._naive() <= that && that <= this.endOf(unit)._naive();
  }
  isSameOrBefore(other, unit) {
    return this.isSame(other, unit) || this.isBefore(other, unit);
  }
  isSameOrAfter(other, unit) {
    return this.isSame(other, unit) || this.isAfter(other, unit);
  }
  /**
   * Whether this lies between `from` and `to` (in either order).
   * `inclusivity`: "()" exclusive (default), "[]" inclusive, "[)" or "(]".
   */
  isBetween(from, to, unit = "millisecond", inclusivity = "()") {
    let a = _NepaliDate.from(from);
    let b = _NepaliDate.from(to);
    if (a._naive() > b._naive()) [a, b] = [b, a];
    const afterStart = inclusivity[0] === "[" ? this.isSameOrAfter(a, unit) : this.isAfter(a, unit);
    const beforeEnd = inclusivity[1] === "]" ? this.isSameOrBefore(b, unit) : this.isBefore(b, unit);
    return afterStart && beforeEnd;
  }
  /** Whether this is today (local time). */
  isToday() {
    return this.isSame(_NepaliDate.now(), "day");
  }
  /** Whether the weekday is a weekend. `weekendDays` uses 1 = Sunday ... 7 = Saturday. */
  isWeekend(weekendDays = [7]) {
    return weekendDays.includes(this.dayOfWeek());
  }
  /** Always true for constructed instances; checks the stored fields. */
  isValid() {
    return isValidBsDate(this._year, this._month, this._day) && this._hour >= 0 && this._hour <= 23 && this._minute >= 0 && this._minute <= 59 && this._second >= 0 && this._second <= 59;
  }
  /* ============================================================ output */
  /** Format with tokens (see README). Default "YYYY-MM-DD". */
  format(pattern = "YYYY-MM-DD") {
    return format(
      {
        ...this.toObject(),
        timestamp: () => this.valueOf(),
        utcOffset: () => -this.toAd().getTimezoneOffset()
      },
      pattern,
      this._locale
    );
  }
  locale(name) {
    if (name === void 0) return this._locale;
    const resolved = resolveLocale(name);
    if (!resolved) throw new RangeError(`Unknown locale "${name}".`);
    return this._with({ locale: resolved });
  }
  /** Equivalent AD date as a JS Date (local time). */
  toAd() {
    const [y, m, d] = dayNumberToAd(this._dayNumber);
    const date = new Date(2e3, m - 1, d, this._hour, this._minute, this._second, this._millisecond);
    date.setFullYear(y, m - 1, d);
    return date;
  }
  /** Alias of {@link toAd}. */
  toDate() {
    return this.toAd();
  }
  /** Equivalent AD date as numbers. */
  toAdObject() {
    const [year, month, day] = dayNumberToAd(this._dayNumber);
    return { year, month, day };
  }
  /** Unix timestamp in milliseconds (via {@link toAd}). */
  valueOf() {
    return this.toAd().getTime();
  }
  /** Unix timestamp in seconds. */
  unix() {
    return Math.floor(this.valueOf() / 1e3);
  }
  /** Days since 1970-01-01 AD. Handy as a fast, time-zone free day key. */
  dayNumber() {
    return this._dayNumber;
  }
  toObject() {
    return {
      year: this._year,
      month: this._month,
      day: this._day,
      dayOfWeek: this.dayOfWeek(),
      hour: this._hour,
      minute: this._minute,
      second: this._second,
      millisecond: this._millisecond
    };
  }
  /** Values as an array, digits localised. Kept from v0.0.x. */
  toArray(withTime = true, withoutSecond = false, withDayOfWeek = false) {
    const loc = getLocaleData(this._locale);
    const values = [this._year, this._month, this._day];
    if (withDayOfWeek) values.push(this.dayOfWeek());
    if (withTime) {
      values.push(this._hour, this._minute);
      if (!withoutSecond) values.push(this._second);
    }
    return values.map((v) => localizeDigits(v, loc));
  }
  /** "YYYY-MM-DD HH:mm:ss" in the instance's locale. */
  toString() {
    return this.format("YYYY-MM-DD HH:mm:ss");
  }
  /** "YYYY-MM-DDTHH:mm:ss" with ASCII digits (BS). */
  toJSON() {
    return format(this.toObject(), "YYYY-MM-DD[T]HH:mm:ss", "en");
  }
  /** ISO 8601 string of the AD equivalent, in UTC. */
  toISOString() {
    return this.toAd().toISOString();
  }
  /* ================================================ v0.0.x mutators */
  // These change the instance in place and are kept for compatibility.
  // Prefer the immutable methods above.
  _assign(other) {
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
  setYear(year) {
    return this._assign(this._with({ year }));
  }
  /** @deprecated Mutates. Use `date.month(m)`. */
  setMonth(month) {
    return this._assign(this._with({ month }));
  }
  /** @deprecated Mutates. Use `date.date(d)`. */
  setDay(day) {
    return this._assign(this._with({ day }));
  }
  /** @deprecated Mutates. Use `date.hour(h)`. */
  setHour(hour) {
    if (!Number.isInteger(hour) || hour < 0 || hour > 23) throw new RangeError("Invalid Hour");
    return this._assign(this._with({ hour }));
  }
  /** @deprecated Mutates. Use `date.minute(m)`. */
  setMinute(minute) {
    if (!Number.isInteger(minute) || minute < 0 || minute > 59) throw new RangeError("Invalid Minute");
    return this._assign(this._with({ minute }));
  }
  /** @deprecated Mutates. Use `date.second(s)`. */
  setSecond(second) {
    if (!Number.isInteger(second) || second < 0 || second > 59) throw new RangeError("Invalid Second");
    return this._assign(this._with({ second }));
  }
  /** @deprecated Mutates. Use `date.locale(name)`. Unknown names fall back to "en". */
  setLocale(value) {
    if (typeof value !== "string") {
      throw new TypeError(`Invalid locale: ${value}. Locale must be a string.`);
    }
    this._locale = resolveLocale(value) ?? "en";
    return this;
  }
  /** Locale name. Same as `locale()`. */
  getLocale() {
    return this._locale;
  }
  _mutate(value, unit, name) {
    if (!Number.isFinite(value)) {
      throw new RangeError(`Invalid argument: ${name} must be a finite number, received ${value}`);
    }
    return this._assign(this.add(value, unit));
  }
  /** @deprecated Mutates. Use `add(n, "day")`. */
  addDays(days) {
    return this._mutate(days, "day", "days");
  }
  /** @deprecated Mutates. */
  addDay() {
    return this.addDays(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "day")`. */
  subDays(days) {
    return this._mutate(-days, "day", "days");
  }
  /** @deprecated Mutates. */
  subDay() {
    return this.subDays(1);
  }
  /** @deprecated Mutates. Use `add(n, "week")`. */
  addWeeks(weeks) {
    return this._mutate(weeks, "week", "weeks");
  }
  /** @deprecated Mutates. */
  addWeek() {
    return this.addWeeks(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "week")`. */
  subWeeks(weeks) {
    return this._mutate(-weeks, "week", "weeks");
  }
  /** @deprecated Mutates. */
  subWeek() {
    return this.subWeeks(1);
  }
  /** @deprecated Mutates. Use `add(n, "month")`. */
  addMonths(months2) {
    return this._mutate(months2, "month", "months");
  }
  /** @deprecated Mutates. */
  addMonth() {
    return this.addMonths(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "month")`. */
  subMonths(months2) {
    return this._mutate(-months2, "month", "months");
  }
  /** @deprecated Mutates. */
  subMonth() {
    return this.subMonths(1);
  }
  /** @deprecated Mutates. Use `add(n, "year")`. */
  addYears(years) {
    return this._mutate(years, "year", "years");
  }
  /** @deprecated Mutates. */
  addYear() {
    return this.addYears(1);
  }
  /** @deprecated Mutates. Use `subtract(n, "year")`. */
  subYears(years) {
    return this._mutate(-years, "year", "years");
  }
  /** @deprecated Mutates. */
  subYear() {
    return this.subYears(1);
  }
};
function monthDiff(a, b) {
  if (a.date() < b.date()) return -monthDiff(b, a);
  const whole = (b.year() - a.year()) * 12 + (b.month() - a.month());
  const anchor = shiftMonthsNaive(a, whole);
  const bn = shiftMonthsNaive(b, 0);
  const behind = bn - anchor < 0;
  const anchor2 = shiftMonthsNaive(a, whole + (behind ? -1 : 1));
  return -(whole + (bn - anchor) / (behind ? anchor - anchor2 : anchor2 - anchor)) || 0;
}
function shiftMonthsNaive(d, months2) {
  const total = d.year() * 12 + (d.month() - 1) + months2;
  const year = Math.floor(total / 12);
  const month = total % 12 + 1;
  const day = Math.min(d.date(), safeDaysInMonth(year, month));
  const time = d.hour() * MS_PER_HOUR + d.minute() * MS_PER_MINUTE + d.second() * MS_PER_SECOND + d.millisecond();
  let dn;
  try {
    dn = bsToDayNumber(year, month, day);
  } catch {
    dn = d.dayNumber() + Math.round(months2 * 30.4);
  }
  if (Number.isNaN(dn)) dn = d.dayNumber() + Math.round(months2 * 30.4);
  return dn * MS_PER_DAY + time;
}

// src/index.ts
var installed = /* @__PURE__ */ new Set();
var isPlainDateString = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/;
function nepalidayjs(input, format2, locale) {
  const date = NepaliDate.from(input, format2);
  return locale === void 0 ? date : date.locale(locale);
}
((nepalidayjs2) => {
  nepalidayjs2.Class = NepaliDate;
  function fromAd(date, locale2) {
    if (date instanceof Date) return NepaliDate.fromAd(date, locale2);
    if (typeof date === "number") return NepaliDate.fromTimestamp(date, void 0, locale2);
    if (typeof date === "string") {
      const m = isPlainDateString.exec(date);
      const ad = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(date);
      if (m) ad.setFullYear(+m[1]);
      if (Number.isNaN(ad.getTime())) throw new RangeError(`Invalid AD date string: "${date}".`);
      return NepaliDate.fromAd(ad, locale2);
    }
    throw new TypeError("Unsupported date");
  }
  nepalidayjs2.fromAd = fromAd;
  nepalidayjs2.now = (utcOffsetMinutes) => NepaliDate.now(utcOffsetMinutes);
  nepalidayjs2.nowInNepal = () => NepaliDate.nowInNepal();
  nepalidayjs2.fromTimestamp = (ms, utcOffsetMinutes) => NepaliDate.fromTimestamp(ms, utcOffsetMinutes);
  nepalidayjs2.parse = (input, format2, locale2) => NepaliDate.parse(input, format2, locale2);
  nepalidayjs2.tryParse = (input, format2, locale2) => NepaliDate.tryParse(input, format2, locale2);
  nepalidayjs2.isNepaliDate = (value) => value instanceof NepaliDate;
  function isValid(input, format2) {
    if (input instanceof NepaliDate) return input.isValid();
    try {
      return NepaliDate.from(input, format2).isValid();
    } catch {
      return false;
    }
  }
  nepalidayjs2.isValid = isValid;
  nepalidayjs2.locale = (name) => globalLocaleName(name);
  function registerLocale2(data, options) {
    const result = registerLocale(data, options);
    clearParseCache();
    return result;
  }
  nepalidayjs2.registerLocale = registerLocale2;
  nepalidayjs2.localeData = (name) => getLocaleData(name);
  nepalidayjs2.locales = () => getAvailableLocales();
  nepalidayjs2.months = (name) => [...getLocaleData(name).months];
  nepalidayjs2.monthsShort = (name) => [...getLocaleData(name).monthsShort];
  nepalidayjs2.weekdays = (name) => [...getLocaleData(name).weekdays];
  nepalidayjs2.weekdaysShort = (name) => [...getLocaleData(name).weekdaysShort];
  nepalidayjs2.weekdaysMin = (name) => [...getLocaleData(name).weekdaysMin];
  nepalidayjs2.minDate = (name) => new NepaliDate({ year: MIN_YEAR_BS, month: 1, day: 1, ...name ? { locale: name } : {} });
  nepalidayjs2.maxDate = (name) => new NepaliDate({
    year: MAX_YEAR_BS,
    month: 12,
    day: getDaysInBSMonth(MAX_YEAR_BS, 12),
    ...name ? { locale: name } : {}
  });
  nepalidayjs2.minYear = () => MIN_YEAR_BS;
  nepalidayjs2.maxYear = () => MAX_YEAR_BS;
  nepalidayjs2.daysInMonth = (year, month) => getDaysInBSMonth(year, month);
  nepalidayjs2.daysInYear = (year) => getDaysInBSYear(year);
  nepalidayjs2.isValidDate = (year, month, day) => isValidBsDate(year, month, day);
  function adToBs2(year, month, day) {
    const [y, m, d] = adToBs(year, month, day);
    return { year: y, month: m, day: d };
  }
  nepalidayjs2.adToBs = adToBs2;
  function bsToAd2(year, month, day) {
    const [y, m, d] = bsToAd(year, month, day);
    return { year: y, month: m, day: d };
  }
  nepalidayjs2.bsToAd = bsToAd2;
  function min(...dates) {
    return dates.map((d) => NepaliDate.from(d)).reduce((a, b) => b.isBefore(a) ? b : a);
  }
  nepalidayjs2.min = min;
  function max(...dates) {
    return dates.map((d) => NepaliDate.from(d)).reduce((a, b) => b.isAfter(a) ? b : a);
  }
  nepalidayjs2.max = max;
  function compare(a, b) {
    const x = NepaliDate.from(a);
    const y = NepaliDate.from(b);
    return x.isBefore(y) ? -1 : x.isAfter(y) ? 1 : 0;
  }
  nepalidayjs2.compare = compare;
  function extend(plugin, option) {
    if (!installed.has(plugin)) {
      plugin(option, NepaliDate, nepalidayjs2);
      installed.add(plugin);
    }
    return nepalidayjs2;
  }
  nepalidayjs2.extend = extend;
  nepalidayjs2.numbers = { toNepaliDigits, toEnglishDigits, formatNepaliNumber, toCurrency, toWords };
})(nepalidayjs || (nepalidayjs = {}));
var src_default = nepalidayjs;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MAX_YEAR_BS,
  MIN_YEAR_BS,
  NepaliDate,
  formatNepaliNumber,
  toCurrency,
  toEnglishDigits,
  toNepaliDigits,
  toWords
});
//# sourceMappingURL=index.cjs.map