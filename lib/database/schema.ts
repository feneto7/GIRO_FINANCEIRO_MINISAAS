/**
 * Database schema - all CREATE TABLE statements
 * Amounts are stored as INTEGER (cents)
 */
export const CREATE_TABLES = `
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS payment_methods (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS accounts_receivable (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    client_id TEXT REFERENCES clients(id) ON DELETE SET NULL,
    description TEXT,
    total_amount_cents INTEGER NOT NULL,
    installments INTEGER NOT NULL DEFAULT 1,
    first_due_date INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS receivable_installments (
    id TEXT PRIMARY KEY NOT NULL,
    account_id TEXT NOT NULL REFERENCES accounts_receivable(id) ON DELETE CASCADE,
    installment_number INTEGER NOT NULL,
    amount_cents INTEGER NOT NULL,
    due_date INTEGER NOT NULL,
    paid_at INTEGER,
    status TEXT NOT NULL DEFAULT 'pending'
  );

  CREATE TABLE IF NOT EXISTS accounts_payable (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    client_id TEXT REFERENCES clients(id) ON DELETE SET NULL,
    description TEXT,
    total_amount_cents INTEGER NOT NULL,
    installments INTEGER NOT NULL DEFAULT 1,
    first_due_date INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS payable_installments (
    id TEXT PRIMARY KEY NOT NULL,
    account_id TEXT NOT NULL REFERENCES accounts_payable(id) ON DELETE CASCADE,
    installment_number INTEGER NOT NULL,
    amount_cents INTEGER NOT NULL,
    due_date INTEGER NOT NULL,
    paid_at INTEGER,
    status TEXT NOT NULL DEFAULT 'pending'
  );

  CREATE TABLE IF NOT EXISTS quick_transactions (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    amount_cents INTEGER NOT NULL,
    payment_method_id TEXT REFERENCES payment_methods(id) ON DELETE SET NULL,
    description TEXT,
    transaction_date INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS settings (
    user_id TEXT PRIMARY KEY NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    late_interest_rate REAL NOT NULL DEFAULT 0,
    late_interest_type TEXT NOT NULL DEFAULT 'simple',
    late_fee_cents INTEGER NOT NULL DEFAULT 0
  );
`;
