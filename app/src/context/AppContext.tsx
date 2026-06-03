import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { AppState, AppAction, UserSettings } from '@/types';
import { appReducer, initialState } from './appReducer';
import { initialExercises, templatePlans, initialRecipes } from '@/data/seedData';

const STORAGE_KEY = 'fitflow_data';

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | null>(null);

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...parsed, isHydrated: true };
    }
  } catch {
    // ignore
  }
  return { ...initialState, isHydrated: true };
}

function saveState(state: AppState) {
  try {
    const { isHydrated, ...toSave } = state;
    void isHydrated;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // ignore
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    const loaded = loadState();
    if (loaded.exercises.length === 0) {
      loaded.exercises = initialExercises;
    }
    if (loaded.workoutPlans.length === 0) {
      loaded.workoutPlans = templatePlans;
    }
    if (loaded.recipes.length === 0) {
      loaded.recipes = initialRecipes;
    }
    return { ...init, ...loaded };
  });

  useEffect(() => {
    if (state.isHydrated) {
      saveState(state);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}

export function useSettings() {
  const { state, dispatch } = useAppState();
  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: partial });
  }, [dispatch]);
  return { settings: state.settings, updateSettings };
}
