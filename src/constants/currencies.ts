export const SOURCE_CURRENCIES = ["USD", "AMD", "RUB"] as const;

export type SourceCurrency = (typeof SOURCE_CURRENCIES)[number];

export const TARGET_CURRENCY = "USDT";

export const CURRENCY_SYMBOLS: Record<SourceCurrency, string> = {
  USD: "$",
  AMD: "֏",
  RUB: "₽",
};

// "buy": the customer pays fiat and receives USDT; "sell" is the reverse.
export type ExchangeDirection = "buy" | "sell";
