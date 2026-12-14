"use client";

import { useSyncExternalStore } from "react";

export type CurrencyCode = "GBP" | "EURO" | "USD" | "NOK";

export type CurrencyOption = {
  code: CurrencyCode;
  label: string;
  symbol: string;
  rate: number;
};

export const CURRENCIES: CurrencyOption[] = [
  { code: "GBP", label: "GBP", symbol: "£", rate: 0.79 },
  { code: "EURO", label: "EURO", symbol: "€", rate: 0.92 },
  { code: "USD", label: "USD", symbol: "$", rate: 1 },
  { code: "NOK", label: "NOK kr", symbol: "kr", rate: 10.8 },
];

const STORAGE_KEY = "detara-currency";
const DEFAULT_CURRENCY: CurrencyCode = "GBP";
const listeners = new Set<() => void>();

function isCurrencyCode(value: string | null): value is CurrencyCode {
  return CURRENCIES.some((c) => c.code === value);
}

function getSnapshot(): CurrencyCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isCurrencyCode(saved) ? saved : DEFAULT_CURRENCY;
  } catch {
    return DEFAULT_CURRENCY;
  }
}

function getServerSnapshot(): CurrencyCode {
  return DEFAULT_CURRENCY;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function setCurrency(code: CurrencyCode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // ignore storage errors in restricted environments
  }
  listeners.forEach((listener) => listener());
}

export function useCurrency(): CurrencyCode {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function getCurrencyOption(code: CurrencyCode): CurrencyOption {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

export function formatPrice(usdAmount: number, code: CurrencyCode): string {
  const { symbol, rate } = getCurrencyOption(code);
  const converted = Math.round(usdAmount * rate);
  return `${symbol} ${converted.toLocaleString("en-US")}`;
}
