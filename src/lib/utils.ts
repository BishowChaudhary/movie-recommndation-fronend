import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Round a raw `navigator.geolocation` coordinate to 7 decimal places (~1cm
 * precision — far more than GPS accuracy, so nothing meaningful is lost).
 * The backend stores lat/lng as DecimalField(max_digits=10, decimal_places=7);
 * unrounded browser coordinates commonly have 10-15 decimal digits and get
 * rejected with a 400. Uses toFixed (not Math.round(x*1e7)/1e7) to avoid
 * reintroducing float-precision artifacts after rounding.
 */
export const roundCoordinate = (value: number): number => Number(value.toFixed(7));
