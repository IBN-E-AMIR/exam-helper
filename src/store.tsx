import React, { createContext, useContext, useEffect, useState } from 'react';
import { Lang } from './i18n';

export type Theme = 'light' | 'dark';

export interface AppState {
  lang: Lang;
  theme: Theme;
  studentNameEn: string;
  studentNameUr: string;
  sapId: string;
  examDate: string;
  streakDays: number;
  studiedMinutesToday: number;
  completedTaskIds: string[];
}

const STORAGE_KEY = 'exam_helper_state_v1';

const DEFAULT_STATE: AppState = {
  lang: 'en',
  theme: 'light',
  studentNameEn: 'Abdullah',
  studentNameUr: 'عبداللہ',
  sapId: '70195396',
  examDate: '2026-12-10',
  streakDays: 6,
  studiedMinutesToday: 85,
  completedTaskIds: ['task-1'],
};

interface StoreContextValue {
  state: AppState;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  updateProfile: (nameEn: string, sapId: string) => void;
  toggleTask: (taskId: string) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const setLang = (lang: Lang) => setState((prev) => ({ ...prev, lang }));
  const toggleLang = () => setState((prev) => ({ ...prev, lang: prev.lang === 'en' ? 'ur' : 'en' }));
  const setTheme = (theme: Theme) => setState((prev) => ({ ...prev, theme }));
  const toggleTheme = () =>
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));

  const updateProfile = (studentNameEn: string, sapId: string) =>
    setState((prev) => ({ ...prev, studentNameEn, sapId }));

  const toggleTask = (taskId: string) =>
    setState((prev) => {
      const exists = prev.completedTaskIds.includes(taskId);
      const completedTaskIds = exists
        ? prev.completedTaskIds.filter((id) => id !== taskId)
        : [...prev.completedTaskIds, taskId];
      return { ...prev, completedTaskIds };
    });

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  return (
    <StoreContext.Provider
      value={{ state, setLang, toggleLang, setTheme, toggleTheme, updateProfile, toggleTask, resetDemo }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = (): StoreContextValue => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
