export const SOURCE_CURRENCIES = ["USD", "AMD", "RUB"] as const;

export type SourceCurrency = (typeof SOURCE_CURRENCIES)[number];

export const TARGET_CURRENCY = "USDT";

// USDT is treated as exactly 1 USD everywhere in the app.
export const USDT_USD_RATE = 1;

export const CURRENCY_SYMBOLS: Record<SourceCurrency, string> = {
  USD: "$",
  AMD: "֏",
  RUB: "₽",
};

// "buy": the customer pays fiat and receives USDT; "sell" is the reverse.
export type ExchangeDirection = "buy" | "sell";
