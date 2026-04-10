/**
 * Currency utilities - all amounts are stored as integers (cents)
 * 2.00 reais → 200 centavos in DB
 */

/**
 * Formats cents to Brazilian currency string
 * 200 → "R$ 2,00"
 */
export function formatCurrency(cents: number): string {
  const value = cents / 100;
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Parses a currency string to cents (integer)
 * "1.234,56" → 123456
 * "2,00" → 200
 */
export function toCents(value: string): number {
  // Remove currency symbol, dots, and replace comma with dot
  const cleaned = value
    .replace(/[R$\s]/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  const float = parseFloat(cleaned);
  if (isNaN(float)) return 0;
  return Math.round(float * 100);
}

/**
 * Converts cents to float number
 * 200 → 2.0
 */
export function fromCents(cents: number): number {
  return cents / 100;
}

/**
 * Formats a raw number input string as currency mask
 * Used in CurrencyInput component
 * "200" → "2,00"
 */
export function maskCurrency(value: string): string {
  // Keep only digits
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  const cents = parseInt(digits, 10);
  return (cents / 100).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
