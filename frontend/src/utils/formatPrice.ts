export function formatPrice(price: number, currency: string = 'EUR'): string {
  return new Intl.NumberFormat('sq-AL', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
