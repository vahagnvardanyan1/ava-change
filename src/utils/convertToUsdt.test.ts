import { describe, expect, it } from "vitest";

import { convertToUsdt } from "./convertToUsdt";

const rates = { usdAmd: 400, rubAmd: 5 };

describe("convertToUsdt", () => {
  it("converts USD 1:1 with no fee", () => {
    expect(
      convertToUsdt({ amount: 100, from: "USD", rates, feePercentage: 0 }),
    ).toBe(100);
  });

  it("converts AMD through the USD/AMD rate", () => {
    expect(
      convertToUsdt({ amount: 4000, from: "AMD", rates, feePercentage: 0 }),
    ).toBe(10);
  });

  it("converts RUB through RUB/AMD and USD/AMD", () => {
    expect(
      convertToUsdt({ amount: 800, from: "RUB", rates, feePercentage: 0 }),
    ).toBe(10);
  });

  it("deducts the fee percentage", () => {
    expect(
      convertToUsdt({ amount: 100, from: "USD", rates, feePercentage: 2.5 }),
    ).toBeCloseTo(97.5);
  });

  it("treats 1 USDT as 1 USD, so 1000 USD at 1.8% fee gives 982 USDT", () => {
    expect(
      convertToUsdt({ amount: 1000, from: "USD", rates, feePercentage: 1.8 }),
    ).toBeCloseTo(982);
  });

  it("returns 0 while rates are not loaded", () => {
    expect(
      convertToUsdt({
        amount: 100,
        from: "USD",
        rates: { usdAmd: 0, rubAmd: 0 },
        feePercentage: 2.5,
      }),
    ).toBe(0);
  });
});
