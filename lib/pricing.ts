import { LONGTERM_MULTIPLIER, MONTHLY_MULTIPLIER, ZWL_PER_USD } from "./constants";

export function daysBetween(pickup: Date, dropoff: Date) {
  const start = new Date(pickup);
  const end = new Date(dropoff);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  const ms = end.getTime() - start.getTime();
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

export function rateMultiplier(rentalType: string) {
  if (rentalType === "monthly") return MONTHLY_MULTIPLIER;
  if (rentalType === "longterm") return LONGTERM_MULTIPLIER;
  return 1;
}

export function calculateTotal(dailyRateUsd: number, days: number, rentalType: string) {
  const total = dailyRateUsd * days * rateMultiplier(rentalType);
  return Math.round(total * 100) / 100;
}

export function formatUsd(amount: number) {
  return `US$${amount.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatMoney(amountUsd: number, currency: "USD" | "ZWL") {
  if (currency === "ZWL") {
    const zwl = Math.round(amountUsd * ZWL_PER_USD);
    return `ZWL ${zwl.toLocaleString("en-US")}`;
  }
  return formatUsd(amountUsd);
}

export function generateReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KD-${suffix}`;
}
