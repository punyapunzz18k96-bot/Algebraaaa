import React from 'react';

export interface ChartDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

interface ActivityBarChartProps {
  title: string;
  subtitle?: string;
  data: ChartDataPoint[];
  unit?: string;
  barColorClass?: string;
}

export const ActivityBarChart: React.FC<ActivityBarChartProps> = ({
  title,
  subtitle,
  data,
  unit = '%',
  barColorClass = 'bg-[#0a0a0a]',
}) => {
  const maxVal = Math.max(...data.map((d) => d.value), 100);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-neutral-300">
      <div className="mb-4">
        <h3 className="font-display text-base font-bold text-[#0a0a0a]">{title}</h3>
        {subtitle && <p className="text-xs text-neutral-500">{subtitle}</p>}
      </div>

      <div className="mt-6 flex h-52 items-end justify-between gap-3 border-b border-neutral-200 px-2 pb-2">
        {data.map((item) => {
          const heightPct = Math.min(100, Math.round((item.value / maxVal) * 100));
          return (
            <div
              key={item.label}
              className="group flex flex-1 flex-col items-center gap-2"
            >
              <span className="text-xs font-bold text-[#0a0a0a]">
                {item.value}
                {unit}
              </span>
              <div className="flex h-40 w-full max-w-[44px] items-end rounded-t-md border border-neutral-200/70 bg-neutral-100 p-0.5">
                <div
                  className={`w-full rounded-t-sm transition-all duration-300 group-hover:opacity-85 ${barColorClass}`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2.5 flex justify-between gap-3 px-2">
        {data.map((item) => (
          <span
            key={item.label}
            className="flex-1 truncate text-center text-xs font-semibold uppercase tracking-wide text-neutral-500"
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};