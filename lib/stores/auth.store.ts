import { create } from 'zustand';
import { getDatabase } from '../database';

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loadSession: () => Promise<void>;
}

function hashPassword(password: string): string {
  // Simple hash for local-only usage. In production use bcrypt.
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return hash.toString(36);
}

function randomId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,

  loadSession: async () => {
    // For simplicity, auto-login is not persisted. User must log in each session.
    // In a real app, use SecureStore to persist the session token.
    set({ isLoading: false });
  },

  login: async (email: string, password: string): Promise<boolean> => {
    try {
      const db = await getDatabase();
      const hash = hashPassword(password);
      const user = await db.getFirstAsync<User>(
        'SELECT id, name, email FROM users WHERE email = ? AND password_hash = ?',
        [email.toLowerCase().trim(), hash]
      );
      if (user) {
        set({ user });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  register: async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const db = await getDatabase();
      const existing = await db.getFirstAsync(
        'SELECT id FROM users WHERE email = ?',
        [email.toLowerCase().trim()]
      );
      if (existing) return false;

      const user: User & { password_hash: string; created_at: number } = {
        id: randomId(),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password_hash: hashPassword(password),
        created_at: Date.now(),
      };

      await db.runAsync(
        'INSERT INTO users (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)',
        [user.id, user.name, user.email, user.password_hash, user.created_at]
      );

      set({ user: { id: user.id, name: user.name, email: user.email } });
      return true;
    } catch {
      return false;
    }
  },

  logout: () => set({ user: null }),
}));
