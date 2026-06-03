import { useNavigate } from 'react-router-dom';
import { Dumbbell, UtensilsCrossed, BookOpen, Scale, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppState } from '@/context/AppContext';
import { useDiet } from '@/hooks/useDiet';
import ProgressRing from '@/components/ui/ProgressRing';
import { useMemo } from 'react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { state } = useAppState();
  const { getNutritionByDate, macroTargets } = useDiet();

  const today = new Date().toISOString().split('T')[0];
  const todayNutrition = getNutritionByDate(today);
  const todayLogs = state.workoutLogs.filter(l => l.date === today);
  const hasWorkoutToday = todayLogs.length > 0;

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekDates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    weekDates.push(d.toISOString().split('T')[0]);
  }
  const weekWorkouts = state.workoutLogs.filter(l => weekDates.includes(l.date));
  const weekVolume = weekWorkouts.reduce((s, l) => s + l.totalVolume, 0);

  const avgProtein = useMemo(() => {
    const days = weekDates.map(d => getNutritionByDate(d));
    const totalP = days.reduce((s, d) => s + d.protein, 0);
    return Math.round(totalP / 7);
  }, [weekDates, getNutritionByDate]);

  const latestWeight = state.bodyRecords.length > 0
    ? [...state.bodyRecords].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].weight
    : undefined;

  const quickActions = [
    { label: '开始训练', icon: Dumbbell, color: 'bg-accent-green/15 text-accent-green', path: '/training/today' },
    { label: '记录饮食', icon: UtensilsCrossed, color: 'bg-accent-orange/15 text-accent-orange', path: '/diet' },
    { label: '动作库', icon: BookOpen, color: 'bg-accent-blue/15 text-accent-blue', path: '/training/exercises' },
    { label: '记体重', icon: Scale, color: 'bg-accent-purple/15 text-accent-purple', path: '/body' },
  ];

  const recentActivities = [
    ...todayLogs.slice(0, 3).map(l => ({ type: 'workout' as const, title: `${l.planName} · ${l.exercises.length}个动作`, time: '今天' })),
    ...state.dietEntries.filter(e => e.date === today).slice(0, 2).map(e => ({ type: 'diet' as const, title: `${e.mealType === 'breakfast' ? '早餐' : e.mealType === 'lunch' ? '午餐' : e.mealType === 'dinner' ? '晚餐' : '加餐'} · ${e.foodName}`, time: '今天' })),
  ].slice(0, 5);

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-bg-primary/95 backdrop-blur-sm border-b border-border-subtle">
        <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
          <div>
            <h1 className="text-xl font-bold text-text-primary">FitFlow</h1>
            <p className="text-[11px] text-text-tertiary">
              {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
            </p>
          </div>
          <button
            onClick={() => navigate('/settings')}
            className="w-9 h-9 rounded-full bg-bg-secondary flex items-center justify-center active:bg-bg-tertiary transition-colors"
          >
            <span className="text-sm font-semibold text-accent-green">{state.settings.nickname[0]}</span>
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 pt-4 space-y-5">
        {/* Today Overview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-radius-xl p-5"
        >
          <div className="grid grid-cols-3 gap-4">
            {/* Training */}
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-bg-tertiary flex items-center justify-center mb-2">
                {hasWorkoutToday ? (
                  <CheckCircle2 size={24} className="text-accent-green" />
                ) : (
                  <Dumbbell size={24} className="text-text-tertiary" />
                )}
              </div>
              <span className="text-xs text-text-tertiary">
                {hasWorkoutToday ? '已完成' : '今日训练'}
              </span>
            </div>

            {/* Calories */}
            <div className="flex flex-col items-center">
              <ProgressRing size={100} progress={todayNutrition.calories / macroTargets.calories} strokeWidth={7}>
                <div className="text-center">
                  <span className="text-base font-bold text-text-primary font-mono">
                    {Math.round(todayNutrition.calories)}
                  </span>
                  <span className="text-[10px] text-text-tertiary block">/ {macroTargets.calories}</span>
                </div>
              </ProgressRing>
              <span className="text-xs text-text-tertiary mt-1">千卡</span>
            </div>

            {/* Weight */}
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-bg-tertiary flex items-center justify-center mb-2">
                <span className="text-lg font-bold text-text-primary font-mono">
                  {latestWeight ? Math.round(latestWeight) : '--'}
                </span>
              </div>
              <span className="text-xs text-text-tertiary">{latestWeight ? 'kg' : '体重'}</span>
            </div>
          </div>
        </motion.div>

        {/* Week Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-text-primary">本周统计</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-bg-secondary rounded-radius-lg p-3 text-center">
              <div className="text-2xl font-bold text-text-primary font-mono">
                {weekWorkouts.length}<span className="text-sm font-normal text-text-tertiary"> / {state.settings.weeklyWorkoutGoal}次</span>
              </div>
              <span className="text-[11px] text-text-tertiary">本周训练</span>
            </div>
            <div className="bg-bg-secondary rounded-radius-lg p-3 text-center">
              <div className="text-2xl font-bold text-text-primary font-mono">
                {weekVolume > 1000 ? `${(weekVolume / 1000).toFixed(1)}k` : weekVolume}
              </div>
              <span className="text-[11px] text-text-tertiary">训练容量(kg)</span>
            </div>
            <div className="bg-bg-secondary rounded-radius-lg p-3 text-center">
              <div className="text-2xl font-bold text-text-primary font-mono">{avgProtein}</div>
              <span className="text-[11px] text-text-tertiary">蛋白质(g/天)</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-base font-semibold text-text-primary mb-3">快速开始</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map(action => (
              <motion.button
                key={action.label}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(action.path)}
                className={`flex items-center gap-3 p-4 rounded-radius-lg ${action.color} bg-opacity-100`}
                style={{ backgroundColor: action.color.includes('green') ? 'rgba(74,222,128,0.12)' : action.color.includes('orange') ? 'rgba(251,146,60,0.12)' : action.color.includes('blue') ? 'rgba(96,165,250,0.12)' : 'rgba(192,132,252,0.12)' }}
              >
                <action.icon size={28} />
                <span className="text-sm font-medium text-text-primary">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-base font-semibold text-text-primary mb-3">最近活动</h2>
          {recentActivities.length === 0 ? (
            <div className="bg-bg-secondary rounded-radius-lg p-6 text-center">
              <p className="text-sm text-text-tertiary">暂无活动，开始训练或记录饮食吧</p>
            </div>
          ) : (
            <div className="space-y-1">
              {recentActivities.map((act, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-3 bg-bg-secondary rounded-radius-md">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    act.type === 'workout' ? 'bg-accent-green/15' : 'bg-accent-orange/15'
                  }`}>
                    {act.type === 'workout' ? (
                      <Dumbbell size={16} className="text-accent-green" />
                    ) : (
                      <UtensilsCrossed size={16} className="text-accent-orange" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{act.title}</p>
                    <p className="text-xs text-text-tertiary">{act.time}</p>
                  </div>
                  <ChevronRight size={16} className="text-text-tertiary" />
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
