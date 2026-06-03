import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from '@/context/AppContext';
import BottomNav from '@/components/layout/BottomNav';
import Dashboard from '@/pages/dashboard/Dashboard';
import TrainingPlans from '@/pages/training/TrainingPlans';
import PlanDetail from '@/pages/training/PlanDetail';
import TodayTraining from '@/pages/training/TodayTraining';
import TrainingHistory from '@/pages/training/TrainingHistory';
import ExerciseLibrary from '@/pages/training/ExerciseLibrary';
import DietDiary from '@/pages/diet/DietDiary';
import Recipes from '@/pages/diet/Recipes';
import RecipeDetail from '@/pages/diet/RecipeDetail';
import BodyStats from '@/pages/body/BodyStats';
import Settings from '@/pages/settings/Settings';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/training" element={<TrainingPlans />} />
        <Route path="/training/plan/:id" element={<PlanDetail />} />
        <Route path="/training/today" element={<TodayTraining />} />
        <Route path="/training/history" element={<TrainingHistory />} />
        <Route path="/training/exercises" element={<ExerciseLibrary />} />
        <Route path="/diet" element={<DietDiary />} />
        <Route path="/diet/recipes" element={<Recipes />} />
        <Route path="/diet/recipe/:id" element={<RecipeDetail />} />
        <Route path="/body" element={<BodyStats />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen bg-bg-primary text-text-primary">
          <AnimatedRoutes />
          <BottomNav />
        </div>
      </HashRouter>
    </AppProvider>
  );
}
