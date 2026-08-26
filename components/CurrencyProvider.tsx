"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Currency = "USD" | "ZWL";

type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (value: Currency) => void;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  useEffect(() => {
    const saved = window.localStorage.getItem("kd-currency");
    if (saved === "USD" || saved === "ZWL") setCurrencyState(saved);
  }, []);

  const setCurrency = (value: Currency) => {
    setCurrencyState(value);
    window.localStorage.setItem("kd-currency", value);
  };

  const value = useMemo(() => ({ currency, setCurrency }), [currency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
