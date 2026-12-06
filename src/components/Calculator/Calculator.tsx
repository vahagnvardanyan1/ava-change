"use client";

import { useState } from "react";

import SwapVertIcon from "@mui/icons-material/SwapVert";
import TelegramIcon from "@mui/icons-material/Telegram";
import MenuItem from "@mui/material/MenuItem";

import type { ExchangeDirection, SourceCurrency } from "@/constants/currencies";
import { TELEGRAM_URL } from "@/constants/configs";
import {
  CURRENCY_SYMBOLS,
  SOURCE_CURRENCIES,
  TARGET_CURRENCY,
} from "@/constants/currencies";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";
import { useExchangeQuote } from "@/hooks/useExchangeQuote";
import { useTranslator } from "@/hooks/useTranslator";
import { formatNumber } from "@/utils/formatNumber";
import { sanitizeAmount } from "@/utils/sanitizeAmount";

import {
  CalcCard,
  CardHeader,
  CalcTitle,
  FeeChip,
  FieldBox,
  FieldLabel,
  FieldRow,
  AmountInput,
  ResultValue,
  CurrencySelect,
  CurrencyOption,
  CurrencySymbol,
  UsdtBadge,
  UsdtIcon,
  SwapButton,
  RateLine,
  CtaButton,
} from "./styled";

interface CalculatorProps {
  feePercentage: number;
}

export const Calculator = ({ feePercentage }: CalculatorProps) => {
  const translate = useTranslator();
  const [fiat, setFiat] = useState<SourceCurrency>("USD");
  const [direction, setDirection] = useState<ExchangeDirection>("buy");
  const [amount, setAmount] = useState("1000");

  const { result, unitRate } = useExchangeQuote({
    amount: Number(amount),
    fiat,
    direction,
    feePercentage,
  });

  const animatedResult = useAnimatedNumber({ target: result });
  const isBuy = direction === "buy";

  const fiatSelect = (
    <CurrencySelect
      value={fiat}
      onChange={(e) => setFiat(e.target.value as SourceCurrency)}
      variant="standard"
      disableUnderline
      renderValue={(value) => (
        <CurrencyOption>
          <CurrencySymbol>{CURRENCY_SYMBOLS[value]}</CurrencySymbol>
          {value}
        </CurrencyOption>
      )}
    >
      {SOURCE_CURRENCIES.map((c) => (
        <MenuItem key={c} value={c}>
          <CurrencyOption>
            <CurrencySymbol>{CURRENCY_SYMBOLS[c]}</CurrencySymbol>
            {c}
          </CurrencyOption>
        </MenuItem>
      ))}
    </CurrencySelect>
  );

  const usdtBadge = (
    <UsdtBadge>
      <UsdtIcon src="/usdt.svg" alt="" />
      {TARGET_CURRENCY}
    </UsdtBadge>
  );

  const rateText = isBuy
    ? translate("calculatorRate", {
        currency: fiat,
        rate: formatNumber({
          value: unitRate,
          maximumFractionDigits: fiat === "USD" ? 4 : 6,
        }),
      })
    : translate("calculatorRateSell", {
        currency: fiat,
        rate: formatNumber({
          value: unitRate,
          maximumFractionDigits: fiat === "USD" ? 4 : 2,
        }),
      });

  return (
    <CalcCard id="calculator" className="animate-fade-in-up-delay-1">
      <CardHeader>
        <CalcTitle variant="h5">
          {translate(isBuy ? "calculatorTitle" : "calculatorTitleSell")}
        </CalcTitle>
        <FeeChip>
          {translate("calculatorFeeBadge", { fee: feePercentage })}
        </FeeChip>
      </CardHeader>

      <FieldBox>
        <FieldLabel>{translate("calculatorYouPay")}</FieldLabel>
        <FieldRow>
          <AmountInput
            value={amount}
            onChange={(e) => setAmount(sanitizeAmount(e.target.value))}
            inputProps={{
              inputMode: "decimal",
              autoComplete: "off",
              "aria-label": translate("calculatorYouPay"),
            }}
          />
          {isBuy ? fiatSelect : usdtBadge}
        </FieldRow>
      </FieldBox>

      <SwapButton
        aria-label={translate("calculatorSwap")}
        onClick={() => setDirection(isBuy ? "sell" : "buy")}
      >
        <SwapVertIcon fontSize="small" />
      </SwapButton>

      <FieldBox>
        <FieldLabel>{translate("calculatorYouGet")}</FieldLabel>
        <FieldRow>
          <ResultValue aria-live="polite">
            {formatNumber({
              value: animatedResult,
              maximumFractionDigits: 2,
              minimumFractionDigits: 2,
            })}
          </ResultValue>
          {isBuy ? usdtBadge : fiatSelect}
        </FieldRow>
      </FieldBox>

      <RateLine>
        <span>{rateText}</span>
        <span>{translate("calculatorFee", { fee: feePercentage })}</span>
      </RateLine>

      <CtaButton
        variant="contained"
        size="large"
        fullWidth
        startIcon={<TelegramIcon />}
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        {translate("calculatorCta")}
      </CtaButton>
    </CalcCard>
  );
};
