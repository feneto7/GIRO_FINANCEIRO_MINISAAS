import { getDatabase } from '../database';

export interface Settings {
  user_id: string;
  late_interest_rate: number;
  late_interest_type: 'simple' | 'compound';
  late_fee_cents: number;
}

export async function getSettings(userId: string): Promise<Settings> {
  const db = await getDatabase();
  const settings = await db.getFirstAsync<Settings>(
    'SELECT * FROM settings WHERE user_id = ?',
    [userId]
  );

  if (settings) return settings;

  // Default settings
  const defaultSettings: Settings = {
    user_id: userId,
    late_interest_rate: 0,
    late_interest_type: 'simple',
    late_fee_cents: 0,
  };
  
  await saveSettings(defaultSettings);
  return defaultSettings;
}

export async function saveSettings(settings: Settings): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    `INSERT OR REPLACE INTO settings (user_id, late_interest_rate, late_interest_type, late_fee_cents)
     VALUES (?, ?, ?, ?)`,
    [settings.user_id, settings.late_interest_rate, settings.late_interest_type, settings.late_fee_cents]
  );
}
