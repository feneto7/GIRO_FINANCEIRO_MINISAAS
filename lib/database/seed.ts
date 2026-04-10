import { type SQLiteDatabase } from 'expo-sqlite';

const PAYMENT_METHODS = [
  { id: 'pm_dinheiro', name: 'Dinheiro' },
  { id: 'pm_pix', name: 'PIX' },
  { id: 'pm_ted', name: 'TED / DOC' },
  { id: 'pm_boleto', name: 'Boleto Bancário' },
  { id: 'pm_debito', name: 'Cartão de Débito' },
  { id: 'pm_credito', name: 'Cartão de Crédito' },
  { id: 'pm_cheque', name: 'Cheque' },
  { id: 'pm_transferencia', name: 'Transferência Bancária' },
  { id: 'pm_crediario', name: 'Crediário' },
  { id: 'pm_deposito', name: 'Depósito Bancário' },
];

export async function seedPaymentMethods(db: SQLiteDatabase): Promise<void> {
  const existing = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM payment_methods'
  );
  if (existing && existing.count > 0) return;

  for (const pm of PAYMENT_METHODS) {
    await db.runAsync(
      'INSERT OR IGNORE INTO payment_methods (id, name) VALUES (?, ?)',
      [pm.id, pm.name]
    );
  }
}
