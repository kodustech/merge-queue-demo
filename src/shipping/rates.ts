import type { Cents } from "../lib/money";

export type Region = "domestic" | "international";

const FLAT_RATE: Record<Region, Cents> = {
  domestic: 599,
  international: 1999,
};

export function shippingFor(region: Region): Cents {
  return FLAT_RATE[region];
}
