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
  barColorClass = 'bg-indigo-600',
}) => {
  const maxVal = Math.max(...data.map((d) => d.value), 100);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>

      <div className="mt-6 flex h-52 items-end justify-between gap-3 border-b border-slate-200 px-2 pb-2">
        {data.map((item) => {
          const heightPct = Math.min(100, Math.round((item.value / maxVal) * 100));
          return (
            <div
              key={item.label}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <span className="text-xs font-semibold text-slate-700">
                {item.value}
                {unit}
              </span>
              <div className="flex h-40 w-full max-w-[44px] items-end rounded-t-md bg-slate-100 p-0.5">
                <div
                  className={`w-full rounded-t-sm transition-all duration-300 ${barColorClass}`}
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
            className="flex-1 truncate text-center text-xs font-medium text-slate-500"
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};