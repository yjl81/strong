import { AppState, AppAction } from '@/types';

export const initialState: AppState = {
  workoutPlans: [],
  workoutLogs: [],
  exercises: [],
  dietEntries: [],
  recipes: [],
  bodyRecords: [],
  settings: {
    nickname: 'FitFlow 用户',
    goal: 'muscle_gain',
    experience: 'intermediate',
    dailyCalorieTarget: 2000,
    proteinRatio: 30,
    carbsRatio: 40,
    fatRatio: 30,
    weeklyWorkoutGoal: 4,
    targetWeight: 70,
  },
  isHydrated: false,
};

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_STATE':
      return { ...state, ...action.payload, isHydrated: true };

    case 'ADD_PLAN':
      return { ...state, workoutPlans: [...state.workoutPlans, action.payload] };
    case 'UPDATE_PLAN':
      return {
        ...state,
        workoutPlans: state.workoutPlans.map(p => p.id === action.payload.id ? action.payload : p),
      };
    case 'DELETE_PLAN':
      return {
        ...state,
        workoutPlans: state.workoutPlans.filter(p => p.id !== action.payload),
      };

    case 'ADD_WORKOUT_LOG':
      return { ...state, workoutLogs: [action.payload, ...state.workoutLogs] };
    case 'DELETE_WORKOUT_LOG':
      return {
        ...state,
        workoutLogs: state.workoutLogs.filter(l => l.id !== action.payload),
      };

    case 'ADD_DIET_ENTRY':
      return { ...state, dietEntries: [...state.dietEntries, action.payload] };
    case 'UPDATE_DIET_ENTRY':
      return {
        ...state,
        dietEntries: state.dietEntries.map(e => e.id === action.payload.id ? action.payload : e),
      };
    case 'DELETE_DIET_ENTRY':
      return {
        ...state,
        dietEntries: state.dietEntries.filter(e => e.id !== action.payload),
      };

    case 'ADD_RECIPE':
      return { ...state, recipes: [...state.recipes, action.payload] };
    case 'UPDATE_RECIPE':
      return {
        ...state,
        recipes: state.recipes.map(r => r.id === action.payload.id ? action.payload : r),
      };
    case 'DELETE_RECIPE':
      return {
        ...state,
        recipes: state.recipes.filter(r => r.id !== action.payload),
      };

    case 'ADD_BODY_RECORD':
      return { ...state, bodyRecords: [...state.bodyRecords, action.payload] };
    case 'UPDATE_BODY_RECORD':
      return {
        ...state,
        bodyRecords: state.bodyRecords.map(r => r.id === action.payload.id ? action.payload : r),
      };
    case 'DELETE_BODY_RECORD':
      return {
        ...state,
        bodyRecords: state.bodyRecords.filter(r => r.id !== action.payload),
      };

    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    default:
      return state;
  }
}
