import { getDatabase } from '../database';
import { generateInstallments } from '@utils/installments';
import { isOverdue } from '@utils/date';

export type InstallmentStatus = 'pending' | 'paid' | 'overdue';

export interface PayableInstallment {
  id: string;
  account_id: string;
  installment_number: number;
  amount_cents: number;
  due_date: number;
  paid_at: number | null;
  status: InstallmentStatus;
  client_name?: string;
  description?: string;
  total_installments?: number;
}

function randomId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export async function createAccountPayable(params: {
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
    `INSERT INTO accounts_payable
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
      `INSERT INTO payable_installments
        (id, account_id, installment_number, amount_cents, due_date, paid_at, status)
        VALUES (?, ?, ?, ?, ?, NULL, ?)`,
      [randomId(), accountId, p.installment_number, p.amount_cents, p.due_date, status]
    );
  }
}

export async function getPayableInstallmentsByMonth(
  userId: string,
  year: number,
  month: number
): Promise<PayableInstallment[]> {
  const db = await getDatabase();
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime();

  const rows = await db.getAllAsync<PayableInstallment>(
    `SELECT
        pi.*,
        c.name as client_name,
        ap.description,
        ap.installments as total_installments
      FROM payable_installments pi
      JOIN accounts_payable ap ON ap.id = pi.account_id
      LEFT JOIN clients c ON c.id = ap.client_id
      WHERE ap.user_id = ?
        AND pi.due_date BETWEEN ? AND ?
      ORDER BY pi.due_date ASC`,
    [userId, start, end]
  );

  return rows.map((row) => ({
    ...row,
    status: row.paid_at ? 'paid' : isOverdue(row.due_date) ? 'overdue' : 'pending',
  }));
}

export async function markPayableInstallmentPaid(
  installmentId: string,
  paid: boolean
): Promise<void> {
  const db = await getDatabase();
  if (paid) {
    await db.runAsync(
      `UPDATE payable_installments SET paid_at = ?, status = 'paid' WHERE id = ?`,
      [Date.now(), installmentId]
    );
  } else {
    await db.runAsync(
      `UPDATE payable_installments SET paid_at = NULL, status = 'pending' WHERE id = ?`,
      [installmentId]
    );
  }
}

export async function getPayableSummary(
  userId: string,
  year: number,
  month: number
): Promise<{ totalCents: number; paidCents: number }> {
  const db = await getDatabase();
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime();

  const total = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(pi.amount_cents), 0) as total
      FROM payable_installments pi
      JOIN accounts_payable ap ON ap.id = pi.account_id
      WHERE ap.user_id = ? AND pi.due_date BETWEEN ? AND ?`,
    [userId, start, end]
  );

  const paid = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(pi.amount_cents), 0) as total
      FROM payable_installments pi
      JOIN accounts_payable ap ON ap.id = pi.account_id
      WHERE ap.user_id = ? AND pi.due_date BETWEEN ? AND ? AND pi.paid_at IS NOT NULL`,
    [userId, start, end]
  );

  return {
    totalCents: total?.total ?? 0,
    paidCents: paid?.total ?? 0,
  };
}

export async function deleteAccountPayable(accountId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM accounts_payable WHERE id = ?', [accountId]);
}
