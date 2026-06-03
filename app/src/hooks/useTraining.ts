import { useMemo, useCallback } from 'react';
import { useAppState } from '@/context/AppContext';
import { TrainingPlan, WorkoutLog, Exercise } from '@/types';

export function useTraining() {
  const { state, dispatch } = useAppState();

  const myPlans = useMemo(
    () => state.workoutPlans.filter(p => !p.isTemplate),
    [state.workoutPlans]
  );

  const templates = useMemo(
    () => state.workoutPlans.filter(p => p.isTemplate),
    [state.workoutPlans]
  );

  const logs = state.workoutLogs;
  const exercises = state.exercises;

  const addPlan = useCallback((plan: TrainingPlan) => {
    dispatch({ type: 'ADD_PLAN', payload: plan });
  }, [dispatch]);

  const updatePlan = useCallback((plan: TrainingPlan) => {
    dispatch({ type: 'UPDATE_PLAN', payload: plan });
  }, [dispatch]);

  const deletePlan = useCallback((id: string) => {
    dispatch({ type: 'DELETE_PLAN', payload: id });
  }, [dispatch]);

  const addLog = useCallback((log: WorkoutLog) => {
    dispatch({ type: 'ADD_WORKOUT_LOG', payload: log });
  }, [dispatch]);

  const getExerciseById = useCallback(
    (id: string): Exercise | undefined => exercises.find(e => e.id === id),
    [exercises]
  );

  return {
    myPlans,
    templates,
    logs,
    exercises,
    addPlan,
    updatePlan,
    deletePlan,
    addLog,
    getExerciseById,
  };
}
