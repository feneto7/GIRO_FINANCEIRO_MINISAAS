import { getDatabase } from '../database';

export type TransactionType = 'income' | 'expense';

export interface QuickTransaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount_cents: number;
  payment_method_id: string | null;
  description: string | null;
  transaction_date: number;
  created_at: number;
  payment_method_name?: string;
}

function randomId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export async function createQuickTransaction(params: {
  userId: string;
  type: TransactionType;
  amountCents: number;
  paymentMethodId: string | null;
  description?: string;
}): Promise<void> {
  const db = await getDatabase();
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO quick_transactions
      (id, user_id, type, amount_cents, payment_method_id, description, transaction_date, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      randomId(),
      params.userId,
      params.type,
      params.amountCents,
      params.paymentMethodId,
      params.description ?? null,
      now,
      now,
    ]
  );
}

export async function getQuickTransactions(userId: string): Promise<QuickTransaction[]> {
  const db = await getDatabase();
  return db.getAllAsync<QuickTransaction>(
    `SELECT qt.*, pm.name as payment_method_name
      FROM quick_transactions qt
      LEFT JOIN payment_methods pm ON pm.id = qt.payment_method_id
      WHERE qt.user_id = ?
      ORDER BY qt.transaction_date DESC`,
    [userId]
  );
}

export async function getQuickTransactionSummary(
  userId: string,
  year: number,
  month: number
): Promise<{ incomeCents: number; expenseCents: number }> {
  const db = await getDatabase();
  const start = new Date(year, month, 1).getTime();
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime();

  const income = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(amount_cents), 0) as total
      FROM quick_transactions
      WHERE user_id = ? AND type = 'income' AND transaction_date BETWEEN ? AND ?`,
    [userId, start, end]
  );

  const expense = await db.getFirstAsync<{ total: number }>(
    `SELECT COALESCE(SUM(amount_cents), 0) as total
      FROM quick_transactions
      WHERE user_id = ? AND type = 'expense' AND transaction_date BETWEEN ? AND ?`,
    [userId, start, end]
  );

  return {
    incomeCents: income?.total ?? 0,
    expenseCents: expense?.total ?? 0,
  };
}
