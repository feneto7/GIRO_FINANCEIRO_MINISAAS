import { getDatabase } from '../database';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

export interface Client {
  id: string;
  user_id: string;
  name: string;
  created_at: number;
}

function generateId(): string {
  return uuidv4();
}

export async function getClientsByUser(userId: string): Promise<Client[]> {
  const db = await getDatabase();
  return db.getAllAsync<Client>(
    'SELECT * FROM clients WHERE user_id = ? ORDER BY name',
    [userId]
  );
}

export async function createClient(userId: string, name: string): Promise<Client> {
  const db = await getDatabase();
  const client: Client = {
    id: generateId(),
    user_id: userId,
    name: name.trim(),
    created_at: Date.now(),
  };
  await db.runAsync(
    'INSERT INTO clients (id, user_id, name, created_at) VALUES (?, ?, ?, ?)',
    [client.id, client.user_id, client.name, client.created_at]
  );
  return client;
}

export async function deleteClient(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM clients WHERE id = ?', [id]);
}
