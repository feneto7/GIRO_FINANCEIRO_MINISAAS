import { addDaysToTimestamp } from './date';

export interface Installment {
  installment_number: number;
  amount_cents: number;
  due_date: number; // unix timestamp ms
}

/**
 * Generates installment records from a total amount
 * - Splits totalCents into qty installments
 * - Each due_date is firstDueDate + (i * 31 days)
 * - Remainder cents go to last installment
 *
 * Example:
 *   generateInstallments(300_00, 3, timestamp_for_09_04_2026)
 *   → [{ installment_number: 1, amount_cents: 10000, due_date: 09/04/2026 },
 *      { installment_number: 2, amount_cents: 10000, due_date: 10/05/2026 },
 *      { installment_number: 3, amount_cents: 10000, due_date: 10/06/2026 }]
 */
export function generateInstallments(
  totalCents: number,
  qty: number,
  firstDueDateTimestamp: number
): Installment[] {
  if (qty <= 0) throw new Error('qty must be >= 1');

  const baseAmount = Math.floor(totalCents / qty);
  const remainder = totalCents - baseAmount * qty;

  return Array.from({ length: qty }, (_, i) => ({
    installment_number: i + 1,
    amount_cents: i === qty - 1 ? baseAmount + remainder : baseAmount,
    due_date: addDaysToTimestamp(firstDueDateTimestamp, i * 31),
  }));
}
