import { useState } from 'react';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useTraining } from '@/hooks/useTraining';
import BottomSheet from '@/components/ui/BottomSheet';

export default function TrainingHistory() {
  const { logs } = useTraining();
  const [showFilter, setShowFilter] = useState(false);
  const [timeRange, setTimeRange] = useState<'month' | '3months' | 'year' | 'all'>('all');
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  const filteredLogs = logs.filter(log => {
    const logDate = new Date(log.date);
    const now = new Date();
    switch (timeRange) {
      case 'month':
        return logDate.getMonth() === now.getMonth() && logDate.getFullYear() === now.getFullYear();
      case '3months':
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
        return logDate >= threeMonthsAgo;
      case 'year':
        return logDate.getFullYear() === now.getFullYear();
      default:
        return true;
    }
  });

  const groupedLogs = filteredLogs.reduce((groups, log) => {
    const date = log.date;
    if (!groups[date]) groups[date] = [];
    groups[date].push(log);
    return groups;
  }, {} as Record<string, typeof logs>);

  return (
    <PageLayout
      title="训练记录"
      rightAction={
        <button onClick={() => setShowFilter(true)} className="p-2 active:bg-bg-tertiary rounded-full">
          <Filter size={20} className="text-text-secondary" />
        </button>
      }
    >
      {/* Stats Summary */}
      <div className="mx-4 mb-4 grid grid-cols-3 gap-3">
        <div className="bg-bg-secondary rounded-radius-lg p-3 text-center">
          <div className="text-xl font-bold text-text-primary font-mono">{filteredLogs.length}</div>
          <span className="text-[11px] text-text-tertiary">训练次数</span>
        </div>
        <div className="bg-bg-secondary rounded-radius-lg p-3 text-center">
          <div className="text-xl font-bold text-text-primary font-mono">
            {filteredLogs.reduce((s, l) => s + l.totalVolume, 0).toLocaleString()}
          </div>
          <span className="text-[11px] text-text-tertiary">总容量(kg)</span>
        </div>
        <div className="bg-bg-secondary rounded-radius-lg p-3 text-center">
          <div className="text-xl font-bold text-text-primary font-mono">
            {filteredLogs.length > 0 ? Math.round(filteredLogs.reduce((s, l) => s + l.durationMinutes, 0) / filteredLogs.length) : 0}
          </div>
          <span className="text-[11px] text-text-tertiary">平均时长(分)</span>
        </div>
      </div>

      {/* Log List */}
      <div className="px-4 space-y-4">
        {Object.entries(groupedLogs).sort((a, b) => b[0].localeCompare(a[0])).map(([date, dayLogs]) => (
          <div key={date}>
            <h3 className="text-xs text-text-tertiary mb-2 uppercase tracking-wide">
              {new Date(date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', weekday: 'short' })}
            </h3>
            <div className="space-y-2">
              {dayLogs.map(log => (
                <motion.div
                  key={log.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
                  className="bg-bg-secondary rounded-radius-lg p-4 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-text-primary">{log.planName}</h4>
                      <p className="text-xs text-text-tertiary mt-0.5">
                        {log.exercises.length}个动作 · {log.totalSets}组 · {log.durationMinutes}分钟 · {log.totalVolume}kg
                      </p>
                    </div>
                    {expandedLog === log.id ? (
                      <ChevronUp size={16} className="text-text-tertiary" />
                    ) : (
                      <ChevronDown size={16} className="text-text-tertiary" />
                    )}
                  </div>
                  <AnimatePresence>
                    {expandedLog === log.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 pt-3 border-t border-border-subtle space-y-2">
                          {log.exercises.map((ex, i) => (
                            <div key={i}>
                              <p className="text-xs font-medium text-text-secondary mb-1">{ex.exerciseName}</p>
                              <div className="flex flex-wrap gap-1">
                                {ex.sets.map((set, j) => (
                                  <span
                                    key={j}
                                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                                      set.isCompleted ? 'bg-accent-green/20 text-accent-green' : 'bg-bg-tertiary text-text-tertiary'
                                    }`}
                                  >
                                    {set.weight}kg × {set.reps}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-tertiary text-sm">暂无训练记录</p>
          </div>
        )}
      </div>

      {/* Filter BottomSheet */}
      <BottomSheet isOpen={showFilter} onClose={() => setShowFilter(false)} title="筛选">
        <div className="space-y-3">
          {([
            { value: 'month', label: '本月' },
            { value: '3months', label: '近3个月' },
            { value: 'year', label: '今年' },
            { value: 'all', label: '全部' },
          ] as const).map(opt => (
            <button
              key={opt.value}
              onClick={() => { setTimeRange(opt.value); setShowFilter(false); }}
              className={`w-full py-3 px-4 rounded-radius-md text-sm font-medium text-left transition-colors ${
                timeRange === opt.value ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-secondary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </BottomSheet>
    </PageLayout>
  );
}
