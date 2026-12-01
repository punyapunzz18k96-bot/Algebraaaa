import React, { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ActivityBarChart,
  type ChartDataPoint,
} from '../../components/charts/ActivityBarChar.tsx';

const ATTENDANCE_TREND: ChartDataPoint[] = [
  { label: 'Wk 1', value: 82 },
  { label: 'Wk 2', value: 88 },
  { label: 'Wk 3', value: 79 },
  { label: 'Wk 4', value: 92 },
  { label: 'Wk 5', value: 95 },
  { label: 'Wk 6', value: 91 },
];

const TASK_COMPLETION_BY_TEAM: ChartDataPoint[] = [
  { label: 'Frontend', value: 86 },
  { label: 'Backend', value: 78 },
  { label: 'Database', value: 94 },
  { label: 'UI/UX', value: 90 },
];

export const AnalyticsPage: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'30D' | 'SEMESTER'>('30D');

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-800">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Club Analytics & Activity Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Session attendance trends, sprint task velocity, and team
            participation metrics.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setTimeframe('30D')}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              timeframe === '30D'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Last 30 Days
          </button>
          <button
            onClick={() => setTimeframe('SEMESTER')}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              timeframe === 'SEMESTER'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Current Semester
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Avg Attendance
            </span>
            <Users className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {timeframe === '30D' ? '89.4%' : '86.2%'}
          </p>
          <p className="mt-1 text-xs font-medium text-emerald-600">
            +4.2% vs previous period
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Tasks Completed
            </span>
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {timeframe === '30D' ? '48 / 56' : '142 / 160'}
          </p>
          <p className="mt-1 text-xs text-slate-500">85.7% completion rate</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Action Items Closed
            </span>
            <TrendingUp className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {timeframe === '30D' ? '19' : '54'}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across 8 club meetings</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              On-Time Check-In
            </span>
            <Clock className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">93.0%</p>
          <p className="mt-1 text-xs text-slate-500">Camera & manual logs</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ActivityBarChart
          title="Weekly Session Attendance Rate"
          subtitle="Percentage of active club members marked Present or Late"
          data={ATTENDANCE_TREND}
          barColorClass="bg-emerald-600"
        />

        <ActivityBarChart
          title="Sprint Deliverable Completion by Team"
          subtitle="Current milestone completion across club tracks"
          data={TASK_COMPLETION_BY_TEAM}
          barColorClass="bg-indigo-600"
        />
      </div>

      {/* Activity Breakdown Table */}
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4">
          <BarChart3 className="h-4 w-4 text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Team Activity Summary
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3">Team</th>
                <th className="px-5 py-3">Members</th>
                <th className="px-5 py-3">Sessions Held</th>
                <th className="px-5 py-3">Avg Attendance</th>
                <th className="px-5 py-3">Sprint Velocity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="px-5 py-3.5 font-medium text-slate-900">
                  Frontend Architecture & UI
                </td>
                <td className="px-5 py-3.5 text-slate-600">4</td>
                <td className="px-5 py-3.5 text-slate-600">6</td>
                <td className="px-5 py-3.5 font-semibold text-emerald-700">
                  94%
                </td>
                <td className="px-5 py-3.5 text-slate-700">High (86%)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-medium text-slate-900">
                  Backend REST Services
                </td>
                <td className="px-5 py-3.5 text-slate-600">3</td>
                <td className="px-5 py-3.5 text-slate-600">5</td>
                <td className="px-5 py-3.5 font-semibold text-emerald-700">
                  88%
                </td>
                <td className="px-5 py-3.5 text-slate-700">On Track (78%)</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-medium text-slate-900">
                  Database & Schema Design
                </td>
                <td className="px-5 py-3.5 text-slate-600">2</td>
                <td className="px-5 py-3.5 text-slate-600">5</td>
                <td className="px-5 py-3.5 font-semibold text-emerald-700">
                  90%
                </td>
                <td className="px-5 py-3.5 text-slate-700">Completed (94%)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;