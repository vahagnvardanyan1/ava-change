import { describe, expect, it } from "vitest";

import { convertFromUsdt } from "./convertFromUsdt";

const rates = { usdtUsd: 1, usdAmd: 400, rubAmd: 5 };

describe("convertFromUsdt", () => {
  it("converts to USD 1:1 when USDT is at peg and no fee", () => {
    expect(
      convertFromUsdt({ amount: 100, to: "USD", rates, feePercentage: 0 }),
    ).toBe(100);
  });

  it("converts to AMD through the USD/AMD rate", () => {
    expect(
      convertFromUsdt({ amount: 10, to: "AMD", rates, feePercentage: 0 }),
    ).toBe(4000);
  });

  it("converts to RUB through USD/AMD and RUB/AMD", () => {
    expect(
      convertFromUsdt({ amount: 10, to: "RUB", rates, feePercentage: 0 }),
    ).toBe(800);
  });

  it("multiplies by the USDT price when off peg", () => {
    expect(
      convertFromUsdt({
        amount: 100,
        to: "USD",
        rates: { ...rates, usdtUsd: 0.5 },
        feePercentage: 0,
      }),
    ).toBe(50);
  });

  it("deducts the fee percentage", () => {
    expect(
      convertFromUsdt({ amount: 100, to: "USD", rates, feePercentage: 2.5 }),
    ).toBeCloseTo(97.5);
  });

  it("returns 0 while rates are not loaded", () => {
    expect(
      convertFromUsdt({
        amount: 100,
        to: "USD",
        rates: { usdtUsd: 0, usdAmd: 0, rubAmd: 0 },
        feePercentage: 2.5,
      }),
    ).toBe(0);
  });
});
