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
  const { usdtUsd, usdAmd, rubAmd } = rates;

  // Rates are 0 until the first poll resolves.
  if (!usdtUsd || !usdAmd || !rubAmd) return 0;

  const unitsPerUsd: Record<SourceCurrency, number> = {
    USD: 1,
    AMD: usdAmd,
    RUB: usdAmd / rubAmd,
  };

  const fiat = amount * usdtUsd * unitsPerUsd[to];

  return fiat * (1 - feePercentage / 100);
};
