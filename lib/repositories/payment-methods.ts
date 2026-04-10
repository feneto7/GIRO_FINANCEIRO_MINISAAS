import { getDatabase } from '../database';
import { type SQLiteDatabase } from 'expo-sqlite';

export interface PaymentMethod {
  id: string;
  name: string;
}

export async function getAllPaymentMethods(): Promise<PaymentMethod[]> {
  const db = await getDatabase();
  return db.getAllAsync<PaymentMethod>('SELECT * FROM payment_methods ORDER BY name');
}
