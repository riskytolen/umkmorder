import type { ServiceType } from "./types";

/**
 * Tarif mengikuti Spesifikasi Aplikasi SDD UMKM (Draft Diskusi):
 * Rp15.000/kg, minimum 2 kg (Rp30.000/pengiriman), jangkauan maksimal 20 km.
 * Frozen dan Chilled memakai tarif yang sama; biaya cold chain sudah termasuk.
 */
export const PRICE_PER_KG = 15_000;
export const MINIMUM_WEIGHT_KG = 2;
export const MINIMUM_CHARGE = PRICE_PER_KG * MINIMUM_WEIGHT_KG;
export const MAX_DISTANCE_KM = 20;

export const PROMO_CODE = "JAMSUMKMI0";

export interface QuoteInput {
  weightKg: number;
  service: ServiceType;
  distanceKm: number;
  promoCode?: string;
}

export interface QuoteResult {
  distanceKm: number;
  weightKg: number;
  pricePerKg: number;
  weightCharge: number;
  shippingFee: number;
  minimumCharge: number;
  minimumApplied: boolean;
  coldChainFee: number;
  coldChainIncluded: boolean;
  distanceFee: number;
  promoCode?: string;
  discount: number;
  total: number;
}

export function calculateQuote({
  weightKg,
  distanceKm,
  promoCode,
}: QuoteInput): QuoteResult {
  const safeWeight = Math.max(0, weightKg);
  const weightCharge = Math.round(safeWeight * PRICE_PER_KG);
  const shippingFee = Math.max(weightCharge, MINIMUM_CHARGE);
  const minimumApplied = weightCharge < MINIMUM_CHARGE;
  const normalizedCode = promoCode?.trim().toUpperCase();
  const promoValid = normalizedCode === PROMO_CODE;
  const discount = promoValid
    ? Math.min(Math.round(shippingFee * 0.1), 10_000)
    : 0;

  return {
    distanceKm,
    weightKg: safeWeight,
    pricePerKg: PRICE_PER_KG,
    weightCharge,
    shippingFee,
    minimumCharge: MINIMUM_CHARGE,
    minimumApplied,
    coldChainFee: 0,
    coldChainIncluded: true,
    distanceFee: 0,
    promoCode: promoValid ? PROMO_CODE : undefined,
    discount,
    total: shippingFee - discount,
  };
}

export function isValidPromo(code: string) {
  return code.trim().toUpperCase() === PROMO_CODE;
}
