import { useState, useMemo } from 'react';
import { Search, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useTraining } from '@/hooks/useTraining';
import { Exercise, MuscleGroup } from '@/types';
import BottomSheet from '@/components/ui/BottomSheet';

const muscleGroups: { value: MuscleGroup | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'chest', label: '胸部' },
  { value: 'back', label: '背部' },
  { value: 'shoulders', label: '肩部' },
  { value: 'arms', label: '手臂' },
  { value: 'legs', label: '腿部' },
  { value: 'core', label: '核心' },
  { value: 'cardio', label: '有氧' },
];

const muscleGroupMap: Record<string, string> = {
  chest: '胸部', back: '背部', shoulders: '肩部', arms: '手臂',
  legs: '腿部', core: '核心', cardio: '有氧', full_body: '全身',
};

const equipmentMap: Record<string, string> = {
  barbell: '杠铃', dumbbell: '哑铃', machine: '器械', cable: '绳索',
  bodyweight: '自重', kettlebell: '壶铃', smith_machine: '史密斯机',
};

export default function ExerciseLibrary() {
  const { exercises } = useTraining();
  const [search, setSearch] = useState('');
  const [activeGroup, setActiveGroup] = useState<MuscleGroup | 'all'>('all');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = useMemo(() => {
    let result = exercises;
    if (activeGroup !== 'all') {
      result = result.filter(e => e.muscleGroup === activeGroup);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(e => e.name.toLowerCase().includes(q) || e.muscleGroup.includes(q));
    }
    return result;
  }, [exercises, activeGroup, search]);

  return (
    <PageLayout title="动作库">
      {/* Search */}
      <div className="px-4 mb-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索动作..."
            className="w-full h-11 pl-10 pr-10 bg-bg-tertiary border border-border-subtle rounded-full text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none transition-colors"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X size={16} className="text-text-tertiary" />
            </button>
          )}
        </div>
      </div>

      {/* Muscle Group Tabs */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
        {muscleGroups.map(g => (
          <button
            key={g.value}
            onClick={() => setActiveGroup(g.value)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeGroup === g.value
                ? 'bg-accent-green text-text-inverse'
                : 'bg-bg-tertiary text-text-secondary'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Exercise List */}
      <div className="px-4 space-y-1">
        <AnimatePresence mode="popLayout">
          {filteredExercises.map(ex => (
            <motion.div
              key={ex.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedExercise(ex)}
              className="flex items-center gap-3 px-3 py-3 bg-bg-secondary rounded-radius-md cursor-pointer"
            >
              <div className="w-12 h-12 rounded-radius-md bg-bg-tertiary flex items-center justify-center text-lg">
                {ex.muscleGroup === 'chest' ? '' : ''}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-text-primary">{ex.name}</h4>
                <p className="text-xs text-text-tertiary">{muscleGroupMap[ex.muscleGroup]} · {equipmentMap[ex.equipment]}</p>
              </div>
              <ChevronRight size={16} className="text-text-tertiary" />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredExercises.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-tertiary text-sm">未找到匹配的动作</p>
          </div>
        )}
      </div>

      {/* Exercise Detail BottomSheet */}
      <BottomSheet
        isOpen={!!selectedExercise}
        onClose={() => setSelectedExercise(null)}
        title={selectedExercise?.name}
      >
        {selectedExercise && (
          <div className="space-y-4">
            {/* Image Placeholder */}
            <div className="w-full aspect-video bg-bg-tertiary rounded-radius-lg flex items-center justify-center">
              <span className="text-text-tertiary text-sm">{selectedExercise.name}示意图</span>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-bg-tertiary rounded-radius-md p-3">
                <span className="text-[10px] text-text-tertiary uppercase">目标肌群</span>
                <p className="text-sm font-medium text-text-primary">{muscleGroupMap[selectedExercise.muscleGroup]}</p>
              </div>
              <div className="bg-bg-tertiary rounded-radius-md p-3">
                <span className="text-[10px] text-text-tertiary uppercase">器械类型</span>
                <p className="text-sm font-medium text-text-primary">{equipmentMap[selectedExercise.equipment]}</p>
              </div>
              <div className="bg-bg-tertiary rounded-radius-md p-3">
                <span className="text-[10px] text-text-tertiary uppercase">难度</span>
                <p className="text-sm font-medium text-text-primary">
                  {selectedExercise.difficulty === 'beginner' ? '初级' : selectedExercise.difficulty === 'intermediate' ? '中级' : '高级'}
                </p>
              </div>
              <div className="bg-bg-tertiary rounded-radius-md p-3">
                <span className="text-[10px] text-text-tertiary uppercase">类型</span>
                <p className="text-sm font-medium text-text-primary">
                  {selectedExercise.type === 'compound' ? '复合动作' : '孤立动作'}
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-sm font-medium text-text-primary mb-2">动作说明</h4>
              <p className="text-sm text-text-secondary leading-relaxed">{selectedExercise.description}</p>
            </div>
          </div>
        )}
      </BottomSheet>
    </PageLayout>
  );
}
