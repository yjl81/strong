import { useState } from 'react';
import { User, Target, Database, Info, Download, Upload, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useSettings } from '@/context/AppContext';
import { useAppState } from '@/context/AppContext';
import { useToast } from '@/hooks/useToast';
import Button from '@/components/ui/button';
import BottomSheet from '@/components/ui/BottomSheet';

export default function Settings() {
  const { settings, updateSettings } = useSettings();
  const { dispatch } = useAppState();
  const { success } = useToast();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [clearInput, setClearInput] = useState('');

  const handleExport = () => {
    const data = localStorage.getItem('fitflow_data');
    if (!data) return;
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitflow-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    success('数据已导出');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target?.result as string);
          dispatch({ type: 'SET_STATE', payload: data });
          success('数据已导入');
        } catch {
          // ignore
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClear = () => {
    if (clearInput !== 'DELETE') return;
    localStorage.removeItem('fitflow_data');
    dispatch({
      type: 'SET_STATE',
      payload: {
        workoutPlans: [],
        workoutLogs: [],
        dietEntries: [],
        bodyRecords: [],
      },
    });
    setShowClearConfirm(false);
    setClearInput('');
    success('所有数据已清除');
  };

  const goalMap = { muscle_gain: '增肌', fat_loss: '减脂', strength: '力量', maintenance: '维持' };
  const expMap = { beginner: '新手', intermediate: '中级', advanced: '高级' };

  return (
    <PageLayout title="设置">
      <div className="px-4 space-y-6">
        {/* User Profile */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-3 flex items-center gap-2">
            <User size={14} /> 用户资料
          </h2>
          <div className="bg-bg-secondary rounded-radius-lg divide-y divide-border-subtle">
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-text-secondary">昵称</span>
              <input
                type="text"
                value={settings.nickname}
                onChange={e => updateSettings({ nickname: e.target.value })}
                className="bg-transparent text-sm text-text-primary text-right outline-none"
              />
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-text-secondary">健身目标</span>
              <div className="flex gap-1">
                {(Object.keys(goalMap) as Array<keyof typeof goalMap>).map(g => (
                  <button
                    key={g}
                    onClick={() => updateSettings({ goal: g })}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      settings.goal === g ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-tertiary'
                    }`}
                  >
                    {goalMap[g]}
                  </button>
                ))}
              </div>
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-text-secondary">经验水平</span>
              <div className="flex gap-1">
                {(Object.keys(expMap) as Array<keyof typeof expMap>).map(e => (
                  <button
                    key={e}
                    onClick={() => updateSettings({ experience: e })}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      settings.experience === e ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-tertiary'
                    }`}
                  >
                    {expMap[e]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Goals */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-3 flex items-center gap-2">
            <Target size={14} /> 目标设置
          </h2>
          <div className="bg-bg-secondary rounded-radius-lg divide-y divide-border-subtle">
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-text-secondary">每日热量目标</span>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={settings.dailyCalorieTarget}
                  onChange={e => updateSettings({ dailyCalorieTarget: Number(e.target.value) })}
                  className="w-16 bg-transparent text-sm text-text-primary text-right outline-none font-mono"
                />
                <span className="text-xs text-text-tertiary">千卡</span>
              </div>
            </div>
            <div className="px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-text-secondary">宏量营养素比例</span>
                <span className="text-xs text-text-tertiary font-mono">
                  {settings.proteinRatio}:{settings.carbsRatio}:{settings.fatRatio}
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-accent-blue">蛋白质 {settings.proteinRatio}%</span>
                    <span className="text-text-tertiary font-mono">{Math.round(settings.dailyCalorieTarget * (settings.proteinRatio / 100) / 4)}g</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={60}
                    value={settings.proteinRatio}
                    onChange={e => {
                      const p = Number(e.target.value);
                      const remaining = 100 - p;
                      const ratio = settings.carbsRatio / (settings.carbsRatio + settings.fatRatio || 1);
                      updateSettings({
                        proteinRatio: p,
                        carbsRatio: Math.round(remaining * ratio),
                        fatRatio: Math.round(remaining * (1 - ratio)),
                      });
                    }}
                    className="w-full h-1.5 bg-bg-tertiary rounded-full appearance-none cursor-pointer accent-accent-blue"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-accent-orange">碳水 {settings.carbsRatio}%</span>
                    <span className="text-text-tertiary font-mono">{Math.round(settings.dailyCalorieTarget * (settings.carbsRatio / 100) / 4)}g</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={70}
                    value={settings.carbsRatio}
                    onChange={e => {
                      const c = Number(e.target.value);
                      const remaining = 100 - c;
                      const ratio = settings.proteinRatio / (settings.proteinRatio + settings.fatRatio || 1);
                      updateSettings({
                        carbsRatio: c,
                        proteinRatio: Math.round(remaining * ratio),
                        fatRatio: Math.round(remaining * (1 - ratio)),
                      });
                    }}
                    className="w-full h-1.5 bg-bg-tertiary rounded-full appearance-none cursor-pointer accent-accent-orange"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-accent-red">脂肪 {settings.fatRatio}%</span>
                    <span className="text-text-tertiary font-mono">{Math.round(settings.dailyCalorieTarget * (settings.fatRatio / 100) / 9)}g</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    value={settings.fatRatio}
                    onChange={e => {
                      const f = Number(e.target.value);
                      const remaining = 100 - f;
                      const ratio = settings.proteinRatio / (settings.proteinRatio + settings.carbsRatio || 1);
                      updateSettings({
                        fatRatio: f,
                        proteinRatio: Math.round(remaining * ratio),
                        carbsRatio: Math.round(remaining * (1 - ratio)),
                      });
                    }}
                    className="w-full h-1.5 bg-bg-tertiary rounded-full appearance-none cursor-pointer accent-accent-red"
                  />
                </div>
              </div>
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-text-secondary">每周训练目标</span>
              <div className="flex items-center bg-bg-tertiary rounded-radius-md">
                <button
                  onClick={() => updateSettings({ weeklyWorkoutGoal: Math.max(1, settings.weeklyWorkoutGoal - 1) })}
                  className="px-3 py-1 text-accent-green font-bold"
                >-</button>
                <span className="w-8 text-center text-sm text-text-primary font-mono">{settings.weeklyWorkoutGoal}</span>
                <button
                  onClick={() => updateSettings({ weeklyWorkoutGoal: Math.min(7, settings.weeklyWorkoutGoal + 1) })}
                  className="px-3 py-1 text-accent-green font-bold"
                >+</button>
              </div>
            </div>
            <div className="px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-text-secondary">目标体重</span>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  value={settings.targetWeight || ''}
                  onChange={e => updateSettings({ targetWeight: Number(e.target.value) })}
                  placeholder="--"
                  className="w-12 bg-transparent text-sm text-text-primary text-right outline-none font-mono"
                />
                <span className="text-xs text-text-tertiary">kg</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Data Management */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-3 flex items-center gap-2">
            <Database size={14} /> 数据管理
          </h2>
          <div className="bg-bg-secondary rounded-radius-lg divide-y divide-border-subtle">
            <button onClick={handleExport} className="w-full px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Download size={16} className="text-accent-blue" />
                <span className="text-sm text-text-primary">导出数据</span>
              </div>
            </button>
            <button onClick={handleImport} className="w-full px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Upload size={16} className="text-accent-green" />
                <span className="text-sm text-text-primary">导入数据</span>
              </div>
            </button>
            <button onClick={() => setShowClearConfirm(true)} className="w-full px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Trash2 size={16} className="text-accent-red" />
                <span className="text-sm text-accent-red">清除所有数据</span>
              </div>
            </button>
          </div>
        </motion.section>

        {/* About */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-3 flex items-center gap-2">
            <Info size={14} /> 关于
          </h2>
          <div className="bg-bg-secondary rounded-radius-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-radius-lg bg-accent-green/15 flex items-center justify-center">
                <span className="text-lg font-bold text-accent-green">F</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary">FitFlow</h3>
                <p className="text-xs text-text-tertiary">v1.0.0</p>
              </div>
            </div>
            <p className="text-xs text-text-tertiary leading-relaxed">
              FitFlow 是一款个人健身与饮食追踪应用，帮助你记录训练、管理饮食、追踪身体数据，达成健身目标。
            </p>
          </div>
        </motion.section>
      </div>

      {/* Clear Confirm BottomSheet */}
      <BottomSheet isOpen={showClearConfirm} onClose={() => setShowClearConfirm(false)} title="确认清除数据">
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">此操作将删除所有训练记录、饮食记录和身体数据，且无法恢复。</p>
          <p className="text-sm text-text-secondary">请输入 <span className="font-mono text-accent-red">DELETE</span> 以确认：</p>
          <input
            type="text"
            value={clearInput}
            onChange={e => setClearInput(e.target.value)}
            placeholder="DELETE"
            className="w-full h-12 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 text-text-primary placeholder:text-text-tertiary focus:border-accent-red focus:outline-none font-mono"
          />
          <Button variant="danger" onClick={handleClear} className="w-full" disabled={clearInput !== 'DELETE'}>
            确认删除所有数据
          </Button>
        </div>
      </BottomSheet>
    </PageLayout>
  );
}
