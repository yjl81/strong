export type Goal = 'muscle_gain' | 'fat_loss' | 'strength' | 'maintenance';
export type Experience = 'beginner' | 'intermediate' | 'advanced';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Equipment = 'barbell' | 'dumbbell' | 'machine' | 'cable' | 'bodyweight' | 'kettlebell' | 'smith_machine';
export type ExerciseType = 'compound' | 'isolation';
export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'core' | 'cardio' | 'full_body';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment;
  difficulty: Experience;
  type: ExerciseType;
  description: string;
  imageUrl?: string;
}

export interface PlannedExercise {
  exerciseId: string;
  sets: number;
  reps: number;
  targetWeight?: number;
  restSeconds: number;
  notes?: string;
}

export interface DayTraining {
  dayOfWeek: number; // 0-6, Sunday to Saturday
  isRestDay: boolean;
  name: string;
  exercises: PlannedExercise[];
}

export interface WeekSchedule {
  weekNumber: number;
  days: DayTraining[];
}

export interface TrainingPlan {
  id: string;
  name: string;
  goal: Goal;
  frequencyPerWeek: number;
  durationWeeks: number;
  createdAt: string;
  isTemplate: boolean;
  schedule: WeekSchedule[];
}

export interface ExerciseSet {
  setNumber: number;
  weight: number;
  reps: number;
  isCompleted: boolean;
}

export interface LoggedExercise {
  exerciseId: string;
  exerciseName: string;
  muscleGroup: string;
  sets: ExerciseSet[];
}

export interface WorkoutLog {
  id: string;
  planId?: string;
  planName: string;
  date: string;
  startTime: string;
  endTime?: string;
  durationMinutes: number;
  exercises: LoggedExercise[];
  totalVolume: number;
  totalSets: number;
  notes?: string;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DietEntry {
  id: string;
  date: string;
  mealType: MealType;
  foodName: string;
  amount: number;
  unit: 'g' | 'ml' | 'serving';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  isRecipe: boolean;
  recipeId?: string;
}

export interface RecipeIngredient {
  foodName: string;
  amount: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Recipe {
  id: string;
  name: string;
  category: 'breakfast' | 'main' | 'snack' | 'drink';
  prepTimeMinutes: number;
  difficulty: Difficulty;
  portions: number;
  imageUrl?: string;
  ingredients: RecipeIngredient[];
  steps: string[];
  nutritionPerPortion: NutritionInfo;
}

export interface BodyRecord {
  id: string;
  date: string;
  weight?: number;
  bodyFat?: number;
  chest?: number;
  waist?: number;
  arms?: number;
  thighs?: number;
  notes?: string;
}

export interface UserSettings {
  nickname: string;
  avatar?: string;
  goal: Goal;
  experience: Experience;
  dailyCalorieTarget: number;
  proteinRatio: number;
  carbsRatio: number;
  fatRatio: number;
  weeklyWorkoutGoal: number;
  targetWeight?: number;
}

export interface AppState {
  workoutPlans: TrainingPlan[];
  workoutLogs: WorkoutLog[];
  exercises: Exercise[];
  dietEntries: DietEntry[];
  recipes: Recipe[];
  bodyRecords: BodyRecord[];
  settings: UserSettings;
  isHydrated: boolean;
}

export type AppAction =
  | { type: 'SET_STATE'; payload: Partial<AppState> }
  | { type: 'ADD_PLAN'; payload: TrainingPlan }
  | { type: 'UPDATE_PLAN'; payload: TrainingPlan }
  | { type: 'DELETE_PLAN'; payload: string }
  | { type: 'ADD_WORKOUT_LOG'; payload: WorkoutLog }
  | { type: 'DELETE_WORKOUT_LOG'; payload: string }
  | { type: 'ADD_DIET_ENTRY'; payload: DietEntry }
  | { type: 'UPDATE_DIET_ENTRY'; payload: DietEntry }
  | { type: 'DELETE_DIET_ENTRY'; payload: string }
  | { type: 'ADD_RECIPE'; payload: Recipe }
  | { type: 'UPDATE_RECIPE'; payload: Recipe }
  | { type: 'DELETE_RECIPE'; payload: string }
  | { type: 'ADD_BODY_RECORD'; payload: BodyRecord }
  | { type: 'UPDATE_BODY_RECORD'; payload: BodyRecord }
  | { type: 'DELETE_BODY_RECORD'; payload: string }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<UserSettings> };
