import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Plus, Timer, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTraining } from '@/hooks/useTraining';
import { useToast } from '@/hooks/useToast';
import { LoggedExercise, ExerciseSet, WorkoutLog } from '@/types';
import BottomSheet from '@/components/ui/BottomSheet';
import Button from '@/components/ui/button';

export default function TodayTraining() {
  const navigate = useNavigate();
  const { exercises, addLog } = useTraining();
  const { success } = useToast();
  const [exerciseList, setExerciseList] = useState<LoggedExercise[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [showRest, setShowRest] = useState(false);
  const [restSeconds, setRestSeconds] = useState(90);
  const [restRemaining, setRestRemaining] = useState(0);
  const restInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTime = useRef(new Date().toISOString());

  useEffect(() => {
    timerInterval.current = setInterval(() => {
      setElapsed(e => e + 1);
    }, 1000);
    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, []);

  useEffect(() => {
    if (restRemaining > 0) {
      restInterval.current = setInterval(() => {
        setRestRemaining(r => {
          if (r <= 1) { setShowRest(false); return 0; }
          return r - 1;
        });
      }, 1000);
    }
    return () => { if (restInterval.current) clearInterval(restInterval.current); };
  }, [restRemaining]);

  const addExercise = useCallback(() => {
    // For demo, add a random exercise
    const randomEx = exercises[Math.floor(Math.random() * exercises.length)];
    if (!randomEx) return;
    const newEx: LoggedExercise = {
      exerciseId: randomEx.id,
      exerciseName: randomEx.name,
      muscleGroup: randomEx.muscleGroup,
      sets: [{ setNumber: 1, weight: 0, reps: 0, isCompleted: false }],
    };
    setExerciseList(prev => [...prev, newEx]);
  }, [exercises]);

  const addSet = (exIdx: number) => {
    setExerciseList(prev => {
      const updated = [...prev];
      const ex = updated[exIdx];
      ex.sets = [...ex.sets, { setNumber: ex.sets.length + 1, weight: 0, reps: 0, isCompleted: false }];
      return updated;
    });
  };

  const updateSet = (exIdx: number, setIdx: number, field: 'weight' | 'reps', value: number) => {
    setExerciseList(prev => {
      const updated = [...prev];
      updated[exIdx] = { ...updated[exIdx], sets: [...updated[exIdx].sets] };
      updated[exIdx].sets[setIdx] = { ...updated[exIdx].sets[setIdx], [field]: value };
      return updated;
    });
  };

  const toggleSetComplete = (exIdx: number, setIdx: number) => {
    setExerciseList(prev => {
      const updated = [...prev];
      updated[exIdx] = { ...updated[exIdx], sets: [...updated[exIdx].sets] };
      updated[exIdx].sets[setIdx] = {
        ...updated[exIdx].sets[setIdx],
        isCompleted: !updated[exIdx].sets[setIdx].isCompleted,
      };
      return updated;
    });
  };

  const removeExercise = (exIdx: number) => {
    setExerciseList(prev => prev.filter((_, i) => i !== exIdx));
  };

  const startRest = (seconds: number) => {
    setRestSeconds(seconds);
    setRestRemaining(seconds);
    setShowRest(true);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const handleComplete = () => {
    const totalSets = exerciseList.reduce((s, e) => s + e.sets.length, 0);
    const completedSets = exerciseList.reduce((s, e) => s + e.sets.filter(set => set.isCompleted).length, 0);
    const totalVolume = exerciseList.reduce((s, e) =>
      s + e.sets.reduce((ss, set) => ss + (set.weight * set.reps), 0), 0
    );

    const log: WorkoutLog = {
      id: `log-${Date.now()}`,
      planName: '自由训练',
      date: new Date().toISOString().split('T')[0],
      startTime: startTime.current,
      endTime: new Date().toISOString(),
      durationMinutes: Math.round(elapsed / 60),
      exercises: exerciseList,
      totalVolume: Math.round(totalVolume),
      totalSets: completedSets,
    };
    addLog(log);
    setShowComplete(true);
    if (timerInterval.current) clearInterval(timerInterval.current);
  };

  if (showComplete) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center px-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full bg-accent-green/20 flex items-center justify-center mb-6"
        >
          <Check size={40} className="text-accent-green" />
        </motion.div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">训练完成！</h2>
        <p className="text-text-secondary text-center mb-8">{formatTime(elapsed)} · {exerciseList.reduce((s, e) => s + e.sets.filter(set => set.isCompleted).length, 0)} 组完成</p>
        <Button onClick={() => navigate('/dashboard')} className="w-full">返回首页</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-bg-primary border-b border-border-subtle">
        <div className="flex items-center justify-between h-14 px-4">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <ArrowLeft size={22} className="text-text-primary" />
          </button>
          <h1 className="text-base font-semibold text-text-primary">自由训练</h1>
          <div className="font-mono text-accent-green text-base">{formatTime(elapsed)}</div>
        </div>
      </header>

      {/* Exercise List */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-24">
        <AnimatePresence>
          {exerciseList.map((ex, exIdx) => (
            <motion.div
              key={exIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-bg-secondary rounded-radius-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-base font-semibold text-text-primary">{ex.exerciseName}</h3>
                  <span className="text-xs text-text-tertiary capitalize">{ex.muscleGroup}</span>
                </div>
                <button onClick={() => removeExercise(exIdx)} className="text-text-tertiary text-xs">移除</button>
              </div>

              {/* Sets Table */}
              <div className="space-y-2">
                <div className="grid grid-cols-4 gap-2 text-xs text-text-tertiary px-1">
                  <span>组</span>
                  <span>重量(kg)</span>
                  <span>次数</span>
                  <span className="text-center">完成</span>
                </div>
                {ex.sets.map((set, setIdx) => (
                  <div key={setIdx} className="grid grid-cols-4 gap-2 items-center">
                    <span className="text-sm text-text-secondary font-mono">{set.setNumber}</span>
                    <input
                      type="number"
                      value={set.weight || ''}
                      onChange={e => updateSet(exIdx, setIdx, 'weight', Number(e.target.value))}
                      className="h-9 bg-bg-tertiary border border-border-subtle rounded text-center text-sm text-text-primary font-mono focus:border-accent-green focus:outline-none"
                    />
                    <input
                      type="number"
                      value={set.reps || ''}
                      onChange={e => updateSet(exIdx, setIdx, 'reps', Number(e.target.value))}
                      className="h-9 bg-bg-tertiary border border-border-subtle rounded text-center text-sm text-text-primary font-mono focus:border-accent-green focus:outline-none"
                    />
                    <button
                      onClick={() => toggleSetComplete(exIdx, setIdx)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center mx-auto transition-all ${
                        set.isCompleted ? 'bg-accent-green' : 'border-2 border-border-subtle'
                      }`}
                    >
                      {set.isCompleted && <Check size={16} className="text-text-inverse" />}
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-3">
                <button onClick={() => addSet(exIdx)} className="flex items-center gap-1 text-sm text-accent-green">
                  <Plus size={14} /> 添加组
                </button>
                <button onClick={() => startRest(90)} className="flex items-center gap-1 text-sm text-accent-orange">
                  <Timer size={14} /> 休息计时
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {exerciseList.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-tertiary text-sm mb-4">还没有添加动作</p>
            <Button onClick={addExercise} size="sm">添加动作</Button>
          </div>
        )}
      </main>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary border-t border-border-subtle p-4 z-40">
        <div className="flex gap-3 max-w-lg mx-auto">
          <Button variant="secondary" onClick={addExercise} className="flex-1">
            <Plus size={18} className="mr-1" /> 添加动作
          </Button>
          <Button onClick={handleComplete} className="flex-[2]">
            完成训练
          </Button>
        </div>
      </div>

      {/* Rest Timer BottomSheet */}
      <BottomSheet isOpen={showRest} onClose={() => setShowRest(false)} title="休息计时">
        <div className="text-center py-6">
          <div className="text-6xl font-bold text-text-primary font-mono mb-6">
            {formatTime(restRemaining)}
          </div>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[30, 60, 90, 120, 180, 240].map(s => (
              <button
                key={s}
                onClick={() => startRest(s)}
                className={`py-2 rounded-radius-md text-sm font-medium ${
                  restSeconds === s ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-secondary'
                }`}
              >
                {s}s
              </button>
            ))}
          </div>
          <Button variant="ghost" onClick={() => setShowRest(false)}>
            <SkipForward size={16} className="mr-1" /> 跳过休息
          </Button>
        </div>
      </BottomSheet>
    </div>
  );
}
