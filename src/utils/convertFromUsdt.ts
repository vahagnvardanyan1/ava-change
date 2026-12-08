import type { SourceCurrency } from "@/constants/currencies";
import type { UsdtRates } from "@/utils/convertToUsdt";

export const convertFromUsdt = ({
  amount,
  to,
  rates,
  feePercentage,
}: {
  amount: number;
  to: SourceCurrency;
  rates: UsdtRates;
  feePercentage: number;
}): number => {
  const { usdAmd, rubAmd } = rates;

  // Rates are 0 until the first poll resolves.
  if (!usdAmd || !rubAmd) return 0;

  const unitsPerUsd: Record<SourceCurrency, number> = {
    USD: 1,
    AMD: usdAmd,
    RUB: usdAmd / rubAmd,
  };

  // USDT is pegged 1:1 to USD.
  const fiat = amount * unitsPerUsd[to];

  return fiat * (1 - feePercentage / 100);
};
