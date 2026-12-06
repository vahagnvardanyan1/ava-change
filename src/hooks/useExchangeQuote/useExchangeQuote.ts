import { useMemo } from "react";

import type { ExchangeDirection, SourceCurrency } from "@/constants/currencies";
import type { IAppStore } from "@/store";
import { useAppStore } from "@/store";
import { convertFromUsdt } from "@/utils/convertFromUsdt";
import { convertToUsdt } from "@/utils/convertToUsdt";

const ratesSelector = (s: IAppStore) => ({
  usdtUsd: s.usdtUsd,
  usdAmd: s.usdAmd,
  rubAmd: s.rubAmd,
});

export const useExchangeQuote = ({
  amount,
  fiat,
  direction,
  feePercentage,
}: {
  amount: number;
  fiat: SourceCurrency;
  direction: ExchangeDirection;
  feePercentage: number;
}) => {
  const rates = useAppStore(ratesSelector);

  return useMemo(() => {
    const convert = (value: number) =>
      direction === "buy"
        ? convertToUsdt({ amount: value, from: fiat, rates, feePercentage })
        : convertFromUsdt({ amount: value, to: fiat, rates, feePercentage });

    return { result: convert(amount), unitRate: convert(1) };
  }, [amount, fiat, direction, rates, feePercentage]);
};
