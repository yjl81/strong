import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface DatePickerProps {
  selectedDate: string; // YYYY-MM-DD
  onChange: (date: string) => void;
  days?: number;
}

function getDateStr(d: Date): string {
  return d.toISOString().split('T')[0];
}

function formatDateLabel(d: Date): { weekday: string; date: string; isToday: boolean } {
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const today = getDateStr(new Date());
  return {
    weekday: weekdays[d.getDay()],
    date: `${d.getMonth() + 1}/${d.getDate()}`,
    isToday: getDateStr(d) === today,
  };
}

export default function DatePicker({ selectedDate, onChange, days = 14 }: DatePickerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  const dates: Date[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    dates.push(d);
  }

  useEffect(() => {
    if (selectedRef.current && scrollRef.current) {
      selectedRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [selectedDate]);

  return (
    <div ref={scrollRef} className="flex gap-2 overflow-x-auto py-2 px-4 scrollbar-hide">
      {dates.map(d => {
        const dateStr = getDateStr(d);
        const { weekday, date, isToday } = formatDateLabel(d);
        const isSelected = dateStr === selectedDate;

        return (
          <button
            key={dateStr}
            ref={isSelected ? selectedRef : undefined}
            onClick={() => onChange(dateStr)}
            className={`flex flex-col items-center justify-center min-w-[52px] h-[68px] rounded-full transition-all duration-150 ${
              isSelected
                ? 'bg-accent-green text-text-inverse'
                : isToday
                ? 'border border-accent-green text-text-primary'
                : 'text-text-secondary hover:bg-bg-tertiary'
            }`}
          >
            <span className="text-[10px] font-medium opacity-80">{weekday}</span>
            <span className="text-sm font-semibold mt-0.5">{date}</span>
          </button>
        );
      })}
    </div>
  );
}
