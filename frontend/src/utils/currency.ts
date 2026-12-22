/**
 * Format a numeric amount as Bangladeshi Taka (BDT).
 *
 * Uses `Intl.NumberFormat` with `en-BD` locale so grouping and decimal
 * separators follow the local convention (e.g. ৳1,250).
 *
 * @param amount – the price in BDT (e.g. 250, 1250.5)
 * @param options – override any `Intl.NumberFormat` option if needed
 */
export function formatBDT(
  amount: number,
  options?: Partial<Intl.NumberFormatOptions>,
): string {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    currencyDisplay: 'narrowSymbol',   // renders ৳
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options,
  }).format(amount);
}
