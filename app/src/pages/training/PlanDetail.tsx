import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useTraining } from '@/hooks/useTraining';
import Button from '@/components/ui/button';

export default function PlanDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { myPlans, getExerciseById } = useTraining();
  const plan = myPlans.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState<'schedule' | 'history'>('schedule');
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([0]);

  if (!plan) {
    return (
      <PageLayout title="计划详情" showBack>
        <div className="flex items-center justify-center py-20">
          <p className="text-text-tertiary">计划不存在</p>
        </div>
      </PageLayout>
    );
  }

  const toggleWeek = (w: number) => {
    setExpandedWeeks(prev => prev.includes(w) ? prev.filter(x => x !== w) : [...prev, w]);
  };

  const muscleGroupMap: Record<string, string> = {
    chest: '胸部', back: '背部', shoulders: '肩部', arms: '手臂',
    legs: '腿部', core: '核心', cardio: '有氧', full_body: '全身',
  };

  return (
    <PageLayout title={plan.name} showBack>
      {/* Plan Info */}
      <div className="mx-4 mb-4 bg-bg-secondary rounded-radius-lg p-4">
        <div className="flex items-center gap-4 text-sm text-text-secondary">
          <span className="capitalize">
            {plan.goal === 'muscle_gain' ? '增肌' : plan.goal === 'fat_loss' ? '减脂' : plan.goal === 'strength' ? '力量' : '维持'}
          </span>
          <span className="text-border-subtle">|</span>
          <span>{plan.frequencyPerWeek}天/周</span>
          <span className="text-border-subtle">|</span>
          <span>共{plan.durationWeeks}周</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-bg-tertiary rounded-radius-md mx-4 mb-4">
        {(['schedule', 'history'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm font-medium rounded-radius-sm transition-colors ${
              activeTab === tab ? 'bg-accent-green text-text-inverse' : 'text-text-secondary'
            }`}
          >
            {tab === 'schedule' ? '日程安排' : '历史记录'}
          </button>
        ))}
      </div>

      {/* Schedule */}
      {activeTab === 'schedule' && (
        <div className="px-4 space-y-2">
          {plan.schedule.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-text-tertiary text-sm mb-4">暂无训练安排</p>
              <Button size="sm" onClick={() => navigate('/training/today')}>
                <Play size={16} className="mr-1" /> 开始自由训练
              </Button>
            </div>
          ) : (
            plan.schedule.map(week => (
              <div key={week.weekNumber} className="bg-bg-secondary rounded-radius-lg overflow-hidden">
                <button
                  onClick={() => toggleWeek(week.weekNumber)}
                  className="w-full flex items-center justify-between px-4 py-3"
                >
                  <span className="text-sm font-semibold text-text-primary">第 {week.weekNumber} 周</span>
                  <motion.div animate={{ rotate: expandedWeeks.includes(week.weekNumber) ? 180 : 0 }}>
                    <ChevronDown size={18} className="text-text-tertiary" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {expandedWeeks.includes(week.weekNumber) && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-3 space-y-2">
                        {week.days.map((day, idx) => {
                          const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
                          return (
                            <div key={idx} className="bg-bg-tertiary rounded-radius-md p-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-text-tertiary w-10">{dayNames[day.dayOfWeek]}</span>
                                  {day.isRestDay ? (
                                    <span className="text-sm text-text-tertiary">休息日</span>
                                  ) : (
                                    <span className="text-sm text-text-primary">{day.name} · {day.exercises.length}个动作</span>
                                  )}
                                </div>
                                {!day.isRestDay && (
                                  <button
                                    onClick={() => navigate('/training/today')}
                                    className="p-1 bg-accent-green/15 rounded-full"
                                  >
                                    <Play size={12} className="text-accent-green" />
                                  </button>
                                )}
                              </div>
                              {!day.isRestDay && day.exercises.length > 0 && (
                                <div className="mt-2 space-y-1">
                                  {day.exercises.map((ex, i) => {
                                    const exercise = getExerciseById(ex.exerciseId);
                                    return (
                                      <div key={i} className="text-xs text-text-secondary pl-12">
                                        {i + 1}. {exercise?.name || '未知动作'} · {ex.sets}×{ex.reps}
                                        {ex.targetWeight ? ` · ${ex.targetWeight}kg` : ''}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          )}
        </div>
      )}

      {/* History Placeholder */}
      {activeTab === 'history' && (
        <div className="px-4">
          <div className="text-center py-12">
            <p className="text-text-tertiary text-sm">该计划暂无训练记录</p>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
