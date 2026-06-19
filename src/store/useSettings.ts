import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SettingsState {
  darkMode: boolean;
  language: 'en' | 'hi';
  notifications: boolean;
  comfortSettings: Record<string, 'love' | 'maybe' | 'no' | 'ask'>;
  toggleDarkMode: () => void;
  setLanguage: (l: 'en' | 'hi') => void;
  toggleNotifications: () => void;
  setComfort: (topic: string, level: 'love' | 'maybe' | 'no' | 'ask') => void;
  resetSettings: () => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      darkMode: false,
      language: 'en',
      notifications: true,
      comfortSettings: {},
      toggleDarkMode: () => {
        document.documentElement.classList.remove('dark');
        return set({ darkMode: false });
      },
      setLanguage: (l) => set({ language: l }),
      toggleNotifications: () => set((s) => ({ notifications: !s.notifications })),
      setComfort: (topic, level) => set((s) => ({
        comfortSettings: { ...s.comfortSettings, [topic]: level },
      })),
      resetSettings: () => {
        document.documentElement.classList.remove('dark');
        return set({
          darkMode: false, language: 'en', notifications: true, comfortSettings: {},
        });
      },
    }),
    {
      name: 'flirt-school-settings',
      version: 2,
      migrate: (persistedState) => {
        const state = (persistedState as Partial<SettingsState> | undefined) ?? {};

        return {
          ...state,
          darkMode: false,
        } as SettingsState;
      },
    }
  )
);
