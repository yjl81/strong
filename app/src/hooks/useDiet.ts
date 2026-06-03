import { useMemo, useCallback } from 'react';
import { useAppState } from '@/context/AppContext';
import { DietEntry, Recipe, NutritionInfo } from '@/types';

export function useDiet() {
  const { state, dispatch } = useAppState();

  const entries = state.dietEntries;
  const recipes = state.recipes;
  const settings = state.settings;

  const getEntriesByDate = useCallback(
    (date: string): DietEntry[] => {
      return entries.filter(e => e.date === date);
    },
    [entries]
  );

  const getNutritionByDate = useCallback(
    (date: string): NutritionInfo => {
      const dayEntries = entries.filter(e => e.date === date);
      return dayEntries.reduce(
        (sum, e) => ({
          calories: sum.calories + e.calories,
          protein: sum.protein + e.protein,
          carbs: sum.carbs + e.carbs,
          fat: sum.fat + e.fat,
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      );
    },
    [entries]
  );

  const macroTargets = useMemo(() => {
    const cal = settings.dailyCalorieTarget;
    return {
      calories: cal,
      protein: Math.round((cal * (settings.proteinRatio / 100)) / 4),
      carbs: Math.round((cal * (settings.carbsRatio / 100)) / 4),
      fat: Math.round((cal * (settings.fatRatio / 100)) / 9),
    };
  }, [settings]);

  const addEntry = useCallback((entry: DietEntry) => {
    dispatch({ type: 'ADD_DIET_ENTRY', payload: entry });
  }, [dispatch]);

  const deleteEntry = useCallback((id: string) => {
    dispatch({ type: 'DELETE_DIET_ENTRY', payload: id });
  }, [dispatch]);

  const addRecipe = useCallback((recipe: Recipe) => {
    dispatch({ type: 'ADD_RECIPE', payload: recipe });
  }, [dispatch]);

  const updateRecipe = useCallback((recipe: Recipe) => {
    dispatch({ type: 'UPDATE_RECIPE', payload: recipe });
  }, [dispatch]);

  const deleteRecipe = useCallback((id: string) => {
    dispatch({ type: 'DELETE_RECIPE', payload: id });
  }, [dispatch]);

  return {
    entries,
    recipes,
    getEntriesByDate,
    getNutritionByDate,
    macroTargets,
    addEntry,
    deleteEntry,
    addRecipe,
    updateRecipe,
    deleteRecipe,
  };
}
