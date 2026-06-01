import { create } from 'zustand';
import { User } from '../types';
import { mockUsers } from '../utils/mockData';

interface StoreState {
  currentUser: User | null;
  theme: 'light' | 'dark';
  setCurrentUser: (user: User | null) => void;
  toggleTheme: () => void;
}

export const useStore = create<StoreState>((set) => ({
  currentUser: mockUsers[0], // pre-login for demo purposes
  theme: 'light',
  setCurrentUser: (user) => set({ currentUser: user }),
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),
}));
