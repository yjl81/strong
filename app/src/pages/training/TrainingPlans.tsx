import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ChevronRight, Copy } from 'lucide-react';
import { motion } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useTraining } from '@/hooks/useTraining';
import { useToast } from '@/hooks/useToast';
import { TrainingPlan } from '@/types';
import BottomSheet from '@/components/ui/BottomSheet';
import Button from '@/components/ui/button';

export default function TrainingPlans() {
  const navigate = useNavigate();
  const { myPlans, templates, addPlan } = useTraining();
  const { success } = useToast();
  const [activeTab, setActiveTab] = useState<'my' | 'template'>('my');
  const [showNewPlan, setShowNewPlan] = useState(false);
  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanGoal, setNewPlanGoal] = useState<TrainingPlan['goal']>('muscle_gain');
  const [newPlanFreq, setNewPlanFreq] = useState(4);
  const [newPlanWeeks, setNewPlanWeeks] = useState(8);

  const handleCreatePlan = () => {
    if (!newPlanName.trim()) return;
    const plan: TrainingPlan = {
      id: `plan-${Date.now()}`,
      name: newPlanName,
      goal: newPlanGoal,
      frequencyPerWeek: newPlanFreq,
      durationWeeks: newPlanWeeks,
      createdAt: new Date().toISOString(),
      isTemplate: false,
      schedule: [],
    };
    addPlan(plan);
    setShowNewPlan(false);
    setNewPlanName('');
    success('训练计划已创建');
  };

  const handleUseTemplate = (tpl: TrainingPlan) => {
    const newPlan: TrainingPlan = {
      ...tpl,
      id: `plan-${Date.now()}`,
      isTemplate: false,
      name: `${tpl.name} (副本)`,
      createdAt: new Date().toISOString(),
    };
    addPlan(newPlan);
    success('模板已应用');
  };

  const plans = activeTab === 'my' ? myPlans : templates;

  return (
    <PageLayout
      title="训练计划"
      rightAction={
        <button onClick={() => setShowNewPlan(true)} className="p-2 active:bg-bg-tertiary rounded-full">
          <Plus size={22} className="text-accent-green" />
        </button>
      }
    >
      {/* Tab Switcher */}
      <div className="flex gap-1 p-1 bg-bg-tertiary rounded-radius-md mx-4 mb-4">
        {(['my', 'template'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm font-medium rounded-radius-sm transition-colors ${
              activeTab === tab ? 'bg-accent-green text-text-inverse' : 'text-text-secondary'
            }`}
          >
            {tab === 'my' ? '我的计划' : '模板库'}
          </button>
        ))}
      </div>

      {/* Plan List */}
      <div className="px-4 space-y-3">
        {plans.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-text-tertiary text-sm">暂无训练计划</p>
          </div>
        ) : (
          plans.map(plan => (
            <motion.div
              key={plan.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => activeTab === 'my' && navigate(`/training/plan/${plan.id}`)}
              className="bg-bg-secondary rounded-radius-lg p-4 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-text-primary">{plan.name}</h3>
                    {activeTab === 'my' && (
                      <span className="text-[10px] px-2 py-0.5 bg-bg-tertiary text-text-tertiary rounded-full">
                        第1周 / 共{plan.durationWeeks}周
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-tertiary mt-1 capitalize">
                    {plan.goal === 'muscle_gain' ? '增肌' : plan.goal === 'fat_loss' ? '减脂' : plan.goal === 'strength' ? '力量' : '维持'}
                    {' · '}
                    {plan.frequencyPerWeek}天/周
                    {' · '}
                    {plan.durationWeeks}周
                  </p>
                  {/* Week progress dots */}
                  {activeTab === 'my' && plan.schedule.length > 0 && (
                    <div className="flex gap-1 mt-3">
                      {plan.schedule[0]?.days.map((d, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            d.isRestDay ? 'bg-bg-tertiary' : 'bg-accent-green'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
                {activeTab === 'template' ? (
                  <button
                    onClick={(e) => { e.stopPropagation(); handleUseTemplate(plan); }}
                    className="p-2 bg-accent-green/15 rounded-full active:bg-accent-green/25"
                  >
                    <Copy size={16} className="text-accent-green" />
                  </button>
                ) : (
                  <ChevronRight size={18} className="text-text-tertiary mt-1" />
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* New Plan BottomSheet */}
      <BottomSheet isOpen={showNewPlan} onClose={() => setShowNewPlan(false)} title="新建训练计划">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-text-secondary mb-1 block">计划名称</label>
            <input
              type="text"
              value={newPlanName}
              onChange={e => setNewPlanName(e.target.value)}
              placeholder="如：我的增肌计划"
              className="w-full h-12 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none focus:ring-2 focus:ring-accent-green/15 transition-all"
            />
          </div>
          <div>
            <label className="text-sm text-text-secondary mb-1 block">训练目标</label>
            <div className="grid grid-cols-2 gap-2">
              {(['muscle_gain', 'fat_loss', 'strength', 'maintenance'] as const).map(g => (
                <button
                  key={g}
                  onClick={() => setNewPlanGoal(g)}
                  className={`py-2.5 rounded-radius-md text-sm font-medium transition-colors ${
                    newPlanGoal === g
                      ? 'bg-accent-green text-text-inverse'
                      : 'bg-bg-tertiary text-text-secondary'
                  }`}
                >
                  {g === 'muscle_gain' ? '增肌' : g === 'fat_loss' ? '减脂' : g === 'strength' ? '力量' : '维持'}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-text-secondary mb-1 block">每周训练 (天)</label>
              <div className="flex items-center bg-bg-tertiary rounded-radius-md">
                <button onClick={() => setNewPlanFreq(Math.max(1, newPlanFreq - 1))} className="px-3 py-3 text-accent-green font-bold">-</button>
                <span className="flex-1 text-center text-text-primary font-mono">{newPlanFreq}</span>
                <button onClick={() => setNewPlanFreq(Math.min(7, newPlanFreq + 1))} className="px-3 py-3 text-accent-green font-bold">+</button>
              </div>
            </div>
            <div>
              <label className="text-sm text-text-secondary mb-1 block">计划周数</label>
              <div className="flex items-center bg-bg-tertiary rounded-radius-md">
                <button onClick={() => setNewPlanWeeks(Math.max(1, newPlanWeeks - 1))} className="px-3 py-3 text-accent-green font-bold">-</button>
                <span className="flex-1 text-center text-text-primary font-mono">{newPlanWeeks}</span>
                <button onClick={() => setNewPlanWeeks(Math.min(24, newPlanWeeks + 1))} className="px-3 py-3 text-accent-green font-bold">+</button>
              </div>
            </div>
          </div>
          <Button onClick={handleCreatePlan} className="w-full mt-4">创建计划</Button>
        </div>
      </BottomSheet>
    </PageLayout>
  );
}
