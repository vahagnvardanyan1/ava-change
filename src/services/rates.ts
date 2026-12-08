interface FiatRatesResponse {
  usdAmd: number;
  rubAmd: number;
  timestamp: string;
}

export const fetchFiatRates = async (): Promise<FiatRatesResponse> => {
  const response = await fetch("/api/rates/fiat");

  if (!response.ok) {
    throw new Error("Failed to fetch fiat rates");
  }

  return response.json();
};
