import { create } from 'zustand';
import { getSettings, saveSettings, type Settings } from '../repositories/settings';

interface SettingsState {
  settings: Settings | null;
  isLoading: boolean;
  loadSettings: (userId: string) => Promise<void>;
  updateSettings: (settings: Settings) => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: null,
  isLoading: true,

  loadSettings: async (userId: string) => {
    set({ isLoading: true });
    try {
      const settings = await getSettings(userId);
      set({ settings, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  updateSettings: async (settings: Settings) => {
    try {
      await saveSettings(settings);
      set({ settings });
    } catch (error) {
      console.error('Failed to update settings:', error);
      throw error;
    }
  },
}));
