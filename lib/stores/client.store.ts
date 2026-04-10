import { create } from 'zustand';
import { getClientsByUser, type Client } from '../repositories/clients';

interface ClientState {
  clients: Client[];
  lastCreatedClientId: string | null;
  isLoading: boolean;
  fetchClients: (userId: string) => Promise<void>;
  addClient: (client: Client) => void;
  clearLastCreatedId: () => void;
}

export const useClientStore = create<ClientState>((set) => ({
  clients: [],
  lastCreatedClientId: null,
  isLoading: false,

  fetchClients: async (userId: string) => {
    set({ isLoading: true });
    try {
      const clients = await getClientsByUser(userId);
      set({ clients, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addClient: (client: Client) => {
    set((state) => ({
      clients: [...state.clients, client].sort((a, b) => a.name.localeCompare(b.name)),
      lastCreatedClientId: client.id,
    }));
  },

  clearLastCreatedId: () => set({ lastCreatedClientId: null }),
}));
