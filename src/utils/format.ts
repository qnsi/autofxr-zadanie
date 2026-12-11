const priceFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
});

const integerFormatter = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });

/** e.g. 142.18 → "142,18 zł" */
export function formatPrice(value: number) {
  return priceFormatter.format(value);
}

/** e.g. 45230 → "45 230" */
export function formatInteger(value: number) {
  return integerFormatter.format(value);
}

/** e.g. 45230 → "45 tys." */
export function formatThousands(value: number) {
  return `${Math.round(value / 1000)} tys.`;
}
