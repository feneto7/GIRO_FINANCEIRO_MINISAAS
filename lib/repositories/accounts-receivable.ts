import { getDatabase } from '../database';
import { generateInstallments, type Installment } from '@utils/installments';
import { isOverdue } from '@utils/date';

export type InstallmentStatus = 'pending' | 'paid' | 'overdue';

export interface ReceivableInstallment {
  id: string;
  account_id: string;
  installment_number: number;
  amount_cents: number;
  due_date: number;
  paid_at: number | null;
  status: InstallmentStatus;
  // joined from accounts_receivable
  client_name?: string;
  description?: string;
  total_installments?: number;
}

export interface AccountReceivable {
  id: string;
  user_id: string;
  client_id: string | null;
  description: string | null;
  total_amount_cents: number;
  installments: number;
  first_due_date: number;
  created_at: number;
}

function randomId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * Creates a new account receivable with all its installments
 */
export async function createAccountReceivable(params: {
  userId: string;
  clientId: string | null;
  description: string | null;
  totalAmountCents: number;
  installmentsQty: number;
  firstDueDate: number;
}): Promise<void> {
  const db = await getDatabase();
  const accountId = randomId();
  const now = Date.now();

  await db.runAsync(
    `INSERT INTO accounts_receivable
      (id, user_id, client_id, description, total_amount_cents, installments, first_due_date, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      accountId,
      params.userId,
      params.clientId,
      params.description,
      params.totalAmountCents,
      params.installmentsQty,
      params.firstDueDate,
      now,
    ]
  );

  const parcelas = generateInstallments(params.totalAmountCents, params.installmentsQty, params.firstDueDate);

  for (const p of parcelas) {
    const status: InstallmentStatus = isOverdue(p.due_date) ? 'overdue' : 'pending';
    await db.runAsync(
      `INSERT INTO receivable_installments
        (id, account_id, installment_number, amount_cents, due_date, paid_at, status)
        VALUES (?, ?, ?, ?, ?, NULL, ?)`,
      [randomId(), accountId, p.installment_number, p.amount_cents, p.due_date, status]
    );
  }
}

/**
 * Get installments for a specific month (filtered by year+month)
 */
export async function getReceivableInstallmentsByMonth(
  userId: string,
  year: number,
  month: number
): Promise<ReceivableInstallment[]> {
  const db = await getDatabase();
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime();

  const rows = await db.getAllAsync<ReceivableInstallment>(
    `SELECT
        ri.*,
        c.name as client_name,
        ar.description,
        ar.installments as total_installments
      FROM receivable_installments ri
      JOIN accounts_receivable ar ON ar.id = ri.account_id
      LEFT JOIN clients c ON c.id = ar.client_id
      WHERE ar.user_id = ?
        AND ri.due_date BETWEEN ? AND ?
      ORDER BY ri.due_date ASC`,
    [userId, start, end]
  );

  // Recompute overdue status on read
  return rows.map((row) => ({
    ...row,
    status: row.paid_at ? 'paid' : isOverdue(row.due_date) ? 'overdue' : 'pending',
  }));
}

/**
 * Mark an installment as paid (or unpaid if toggling)
 */
export async function markReceivableInstallmentPaid(
  installmentId: string,
  paid: boolean
): Promise<void> {
  const db = await getDatabase();
  if (paid) {
    await db.runAsync(
      `UPDATE receivable_installments SET paid_at = ?, status = 'paid' WHERE id = ?`,
      [Date.now(), installmentId]
    );
  } else {
    await db.runAsync(
      `UPDATE receivable_installments SET paid_at = NULL, status = 'pending' WHERE id = ?`,
      [installmentId]
    );
  }
}

/**
 * Dashboard summary for current month
 */
export async function getReceivableSummary(
  userId: string,
  year: number,
  month: number
): Promise<{ totalCents: number; receivedCents: number }> {
  const db = await getDatabase();
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime();

  const total = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(ri.amount_cents), 0) as total
      FROM receivable_installments ri
      JOIN accounts_receivable ar ON ar.id = ri.account_id
      WHERE ar.user_id = ? AND ri.due_date BETWEEN ? AND ?`,
    [userId, start, end]
  );

  const received = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(ri.amount_cents), 0) as total
      FROM receivable_installments ri
      JOIN accounts_receivable ar ON ar.id = ri.account_id
      WHERE ar.user_id = ? AND ri.due_date BETWEEN ? AND ? AND ri.paid_at IS NOT NULL`,
    [userId, start, end]
  );

  return {
    totalCents: total?.total ?? 0,
    receivedCents: received?.total ?? 0,
  };
}

export async function deleteAccountReceivable(accountId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM accounts_receivable WHERE id = ?', [accountId]);
}
