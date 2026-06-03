import { useMemo, useCallback } from 'react';
import { useAppState } from '@/context/AppContext';
import { BodyRecord } from '@/types';

export function useBodyStats() {
  const { state, dispatch } = useAppState();
  const records = state.bodyRecords;

  const sortedRecords = useMemo(
    () => [...records].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [records]
  );

  const latestRecord = useMemo(
    () => (sortedRecords.length > 0 ? sortedRecords[sortedRecords.length - 1] : undefined),
    [sortedRecords]
  );

  const getChartData = useCallback(
    (days: number, metric: keyof Pick<BodyRecord, 'weight' | 'bodyFat' | 'chest' | 'waist' | 'arms' | 'thighs'>) => {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      return sortedRecords
        .filter(r => new Date(r.date) >= cutoff && r[metric] != null)
        .map(r => ({
          date: r.date.slice(5), // MM-DD
          fullDate: r.date,
          value: r[metric] as number,
        }));
    },
    [sortedRecords]
  );

  const getTrend = useCallback(
    (metric: keyof Pick<BodyRecord, 'weight' | 'bodyFat'>) => {
      const valid = sortedRecords.filter(r => r[metric] != null);
      if (valid.length < 2) return { change: 0, direction: 'neutral' as const };
      const latest = valid[valid.length - 1][metric] as number;
      const previous = valid[valid.length - 2][metric] as number;
      const change = latest - previous;
      return {
        change: Math.round(change * 10) / 10,
        direction: change < 0 ? ('down' as const) : change > 0 ? ('up' as const) : ('neutral' as const),
      };
    },
    [sortedRecords]
  );

  const addRecord = useCallback((record: BodyRecord) => {
    dispatch({ type: 'ADD_BODY_RECORD', payload: record });
  }, [dispatch]);

  const deleteRecord = useCallback((id: string) => {
    dispatch({ type: 'DELETE_BODY_RECORD', payload: id });
  }, [dispatch]);

  return {
    records: sortedRecords,
    latestRecord,
    getChartData,
    getTrend,
    addRecord,
    deleteRecord,
  };
}
