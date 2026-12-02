import type { Cents } from "../lib/money";

export type Region = "domestic" | "international";

const FLAT_RATE: Record<Region, Cents> = {
  domestic: 599,
  international: 1999,
};

/** Domestic orders at or above this subtotal ship free. */
export const FREE_SHIPPING_THRESHOLD: Cents = 5000;

export function shippingFor(region: Region, subtotal: Cents): Cents {
  if (region === "domestic" && subtotal >= FREE_SHIPPING_THRESHOLD) {
    return 0;
  }
  return FLAT_RATE[region];
}
