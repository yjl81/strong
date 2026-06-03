import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useBodyStats } from '@/hooks/useBodyStats';
import { useToast } from '@/hooks/useToast';
import { BodyRecord } from '@/types';
import BottomSheet from '@/components/ui/BottomSheet';
import Button from '@/components/ui/button';

type MetricTab = 'weight' | 'bodyFat' | 'measurements';

const metricConfig: Record<string, { label: string; color: string; key: keyof BodyRecord }> = {
  weight: { label: '体重', color: '#4ADE80', key: 'weight' },
  bodyFat: { label: '体脂率', color: '#FB923C', key: 'bodyFat' },
};

const measurementConfig = [
  { label: '胸围', color: '#60A5FA', key: 'chest' },
  { label: '腰围', color: '#4ADE80', key: 'waist' },
  { label: '臂围', color: '#C084FC', key: 'arms' },
  { label: '腿围', color: '#FB923C', key: 'thighs' },
];

export default function BodyStats() {
  const { records, latestRecord, getChartData, getTrend, addRecord } = useBodyStats();
  const { success } = useToast();
  const [activeTab, setActiveTab] = useState<MetricTab>('weight');
  const [timeRange, setTimeRange] = useState<7 | 30 | 90 | 365>(30);
  const [showAdd, setShowAdd] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<BodyRecord>>({
    date: new Date().toISOString().split('T')[0],
  });

  const tabs: { value: MetricTab; label: string }[] = [
    { value: 'weight', label: '体重' },
    { value: 'bodyFat', label: '体脂' },
    { value: 'measurements', label: '围度' },
  ];

  const chartData = activeTab === 'measurements'
    ? getChartData(timeRange, 'waist')
    : getChartData(timeRange, metricConfig[activeTab].key as 'weight' | 'bodyFat');

  const weightTrend = getTrend('weight');
  const bodyFatTrend = getTrend('bodyFat');

  const handleSave = () => {
    if (!newRecord.weight && !newRecord.bodyFat) {
      return;
    }
    const record: BodyRecord = {
      id: `body-${Date.now()}`,
      date: newRecord.date || new Date().toISOString().split('T')[0],
      weight: newRecord.weight,
      bodyFat: newRecord.bodyFat,
      chest: newRecord.chest,
      waist: newRecord.waist,
      arms: newRecord.arms,
      thighs: newRecord.thighs,
      notes: newRecord.notes,
    };
    addRecord(record);
    setShowAdd(false);
    setNewRecord({ date: new Date().toISOString().split('T')[0] });
    success('身体数据已记录');
  };

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-secondary border border-border-subtle rounded-radius-md px-3 py-2 shadow-elevated">
          <p className="text-xs text-text-tertiary">{label}</p>
          <p className="text-sm font-bold text-text-primary font-mono">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <PageLayout
      title="身体数据"
      rightAction={
        <button onClick={() => setShowAdd(true)} className="px-3 py-1.5 bg-accent-green/15 rounded-full text-xs font-medium text-accent-green">
          记录
        </button>
      }
    >
      {/* Latest Stats Cards */}
      <div className="flex gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide">
        <div className="shrink-0 w-28 bg-bg-secondary rounded-radius-lg p-3 text-center">
          <span className="text-[10px] text-text-tertiary uppercase">体重</span>
          <div className="text-2xl font-bold text-text-primary font-mono mt-1">
            {latestRecord?.weight || '--'}
          </div>
          {weightTrend.change !== 0 && (
            <span className={`text-[10px] ${weightTrend.direction === 'down' ? 'text-accent-green' : 'text-accent-red'}`}>
              {weightTrend.direction === 'down' ? '↓' : '↑'} {Math.abs(weightTrend.change)}kg
            </span>
          )}
        </div>
        <div className="shrink-0 w-28 bg-bg-secondary rounded-radius-lg p-3 text-center">
          <span className="text-[10px] text-text-tertiary uppercase">体脂率</span>
          <div className="text-2xl font-bold text-text-primary font-mono mt-1">
            {latestRecord?.bodyFat || '--'}{latestRecord?.bodyFat ? '%' : ''}
          </div>
          {bodyFatTrend.change !== 0 && (
            <span className={`text-[10px] ${bodyFatTrend.direction === 'down' ? 'text-accent-green' : 'text-accent-red'}`}>
              {bodyFatTrend.direction === 'down' ? '↓' : '↑'} {Math.abs(bodyFatTrend.change)}%
            </span>
          )}
        </div>
        {measurementConfig.map(m => {
          const val = latestRecord?.[m.key as keyof BodyRecord] as number | undefined;
          return (
            <div key={m.key} className="shrink-0 w-24 bg-bg-secondary rounded-radius-lg p-3 text-center">
              <span className="text-[10px] text-text-tertiary uppercase">{m.label}</span>
              <div className="text-xl font-bold text-text-primary font-mono mt-1">{val || '--'}{val ? 'cm' : ''}</div>
            </div>
          );
        })}
      </div>

      {/* Chart Tabs */}
      <div className="flex gap-1 p-1 bg-bg-tertiary rounded-radius-md mx-4 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`flex-1 py-2 text-sm font-medium rounded-radius-sm transition-colors ${
              activeTab === tab.value ? 'bg-accent-green text-text-inverse' : 'text-text-secondary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Time Range */}
      <div className="flex gap-2 px-4 mb-4">
        {([7, 30, 90, 365] as const).map(d => (
          <button
            key={d}
            onClick={() => setTimeRange(d)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              timeRange === d ? 'bg-accent-green text-text-inverse' : 'bg-bg-tertiary text-text-secondary'
            }`}
          >
            {d === 365 ? '1年' : `${d}天`}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="mx-4 bg-bg-secondary rounded-radius-xl p-4">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="date" stroke="#737373" fontSize={11} tickLine={false} />
            <YAxis stroke="#737373" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
            <Tooltip content={<CustomTooltip />} />
            {activeTab === 'measurements' ? (
              measurementConfig.map(m => (
                <Line
                  key={m.key}
                  type="monotone"
                  dataKey="value"
                  stroke={m.color}
                  strokeWidth={2}
                  dot={{ r: 3, fill: m.color }}
                  activeDot={{ r: 5 }}
                  name={m.label}
                />
              ))
            ) : (
              <Line
                type="monotone"
                dataKey="value"
                stroke={metricConfig[activeTab].color}
                strokeWidth={2}
                dot={{ r: 3, fill: metricConfig[activeTab].color }}
                activeDot={{ r: 5 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* History List */}
      <div className="px-4 mt-4">
        <h3 className="text-sm font-semibold text-text-primary mb-3">历史记录</h3>
        <div className="space-y-2">
          {records.slice().reverse().slice(0, 10).map(record => (
            <div key={record.id} className="flex items-center justify-between bg-bg-secondary rounded-radius-md px-3 py-2.5">
              <span className="text-sm text-text-secondary">{record.date}</span>
              <div className="flex gap-3 text-xs font-mono text-text-primary">
                {record.weight && <span>{record.weight}kg</span>}
                {record.bodyFat && <span className="text-accent-orange">{record.bodyFat}%</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Record BottomSheet */}
      <BottomSheet isOpen={showAdd} onClose={() => setShowAdd(false)} title="记录身体数据">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-text-secondary mb-1 block">日期</label>
            <input
              type="date"
              value={newRecord.date}
              onChange={e => setNewRecord(prev => ({ ...prev, date: e.target.value }))}
              className="w-full h-12 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 text-text-primary focus:border-accent-green focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-text-secondary mb-1 block">体重 (kg)</label>
              <input
                type="number"
                step="0.1"
                placeholder="0.0"
                value={newRecord.weight || ''}
                onChange={e => setNewRecord(prev => ({ ...prev, weight: Number(e.target.value) }))}
                className="w-full h-12 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none font-mono"
              />
            </div>
            <div>
              <label className="text-sm text-text-secondary mb-1 block">体脂率 (%)</label>
              <input
                type="number"
                step="0.1"
                placeholder="0.0"
                value={newRecord.bodyFat || ''}
                onChange={e => setNewRecord(prev => ({ ...prev, bodyFat: Number(e.target.value) }))}
                className="w-full h-12 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none font-mono"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {measurementConfig.map(m => (
              <div key={m.key}>
                <label className="text-sm text-text-secondary mb-1 block">{m.label} (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="0.0"
                  value={(newRecord[m.key as keyof typeof newRecord] as number) || ''}
                  onChange={e => setNewRecord(prev => ({ ...prev, [m.key]: Number(e.target.value) }))}
                  className="w-full h-12 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none font-mono"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="text-sm text-text-secondary mb-1 block">备注 (可选)</label>
            <textarea
              value={newRecord.notes || ''}
              onChange={e => setNewRecord(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="例如：空腹测量"
              className="w-full h-20 bg-bg-tertiary border border-border-subtle rounded-radius-md px-4 py-2 text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none resize-none"
            />
          </div>
          <Button onClick={handleSave} className="w-full">保存记录</Button>
        </div>
      </BottomSheet>
    </PageLayout>
  );
}
