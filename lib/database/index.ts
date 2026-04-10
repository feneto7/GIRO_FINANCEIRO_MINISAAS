import * as SQLite from 'expo-sqlite';
import { CREATE_TABLES } from './schema';
import { seedPaymentMethods } from './seed';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('giro.db');
  await initDatabase(db);
  return db;
}

async function initDatabase(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(CREATE_TABLES);
  await seedPaymentMethods(database);
}

export function closeDatabase(): void {
  if (db) {
    db.closeAsync();
    db = null;
  }
}
