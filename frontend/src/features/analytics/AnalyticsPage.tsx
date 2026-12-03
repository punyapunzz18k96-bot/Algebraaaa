import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Lock,
  Search,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  ActivityBarChart,
  type ChartDataPoint,
} from '../../components/charts/ActivityBarChar.tsx';
import { useAuth } from '../auth/hooks/useAuth';

interface MemberProgressReport {
  id: string;
  name: string;
  usn: string;
  roleTitle: string;
  team: string;
  attendanceRate: number;
  tasksCompleted: number;
  totalTasks: number;
  meetingsAttended: number;
  recentUpdate: string;
  status: 'On Track' | 'Needs Attention' | 'Exceeding';
}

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

const MEMBER_PROGRESS_REPORTS: MemberProgressReport[] = [
  {
    id: 'mem-01',
    name: 'Maria',
    usn: '4NI22CS001',
    roleTitle: 'Frontend Team Lead',
    team: 'Frontend Architecture & UI',
    attendanceRate: 96,
    tasksCompleted: 14,
    totalTasks: 15,
    meetingsAttended: 8,
    recentUpdate: 'Merged role-based navigation and dashboard routes.',
    status: 'Exceeding',
  },
  {
    id: 'mem-02',
    name: 'Karthik V',
    usn: '4NI22CS008',
    roleTitle: 'Backend Developer',
    team: 'Backend REST Services',
    attendanceRate: 88,
    tasksCompleted: 11,
    totalTasks: 14,
    meetingsAttended: 7,
    recentUpdate: 'Implemented JWT role middleware for protected endpoints.',
    status: 'On Track',
  },
  {
    id: 'mem-03',
    name: 'Sneha D',
    usn: '4NI22CS102',
    roleTitle: 'Database Engineer',
    team: 'Database & Schema Design',
    attendanceRate: 92,
    tasksCompleted: 12,
    totalTasks: 12,
    meetingsAttended: 8,
    recentUpdate: 'Finalized PostgreSQL schema indexes and seed scripts.',
    status: 'Exceeding',
  },
  {
    id: 'mem-04',
    name: 'Ananya S',
    usn: '4NI22CS014',
    roleTitle: 'Frontend Developer',
    team: 'Frontend Architecture & UI',
    attendanceRate: 94,
    tasksCompleted: 13,
    totalTasks: 14,
    meetingsAttended: 8,
    recentUpdate: 'Wired RBAC visibility across Attendance and Analytics.',
    status: 'Exceeding',
  },
  {
    id: 'mem-05',
    name: 'Gokul M',
    usn: '4NI22IS032',
    roleTitle: 'Frontend Developer',
    team: 'Frontend Architecture & UI',
    attendanceRate: 76,
    tasksCompleted: 8,
    totalTasks: 12,
    meetingsAttended: 6,
    recentUpdate: 'Working on task board drag-and-drop state sync.',
    status: 'Needs Attention',
  },
];

const STATUS_PILL: Record<MemberProgressReport['status'], string> = {
  Exceeding: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'On Track': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Needs Attention': 'bg-amber-50 text-amber-700 border-amber-200',
};

export const AnalyticsPage: React.FC = () => {
  const { hasRole } = useAuth();
  const canViewAnalytics = hasRole([
    'ADMIN',
    'COORDINATOR',
    'PROJECT_MANAGER',
    'TEAM_LEADER',
  ]);

  const [timeframe, setTimeframe] = useState<'30D' | 'SEMESTER'>('30D');
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    MEMBER_PROGRESS_REPORTS[0].id
  );

  const filteredMembers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return MEMBER_PROGRESS_REPORTS;
    return MEMBER_PROGRESS_REPORTS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.usn.toLowerCase().includes(q) ||
        m.team.toLowerCase().includes(q)
    );
  }, [memberSearch]);

  const selectedMember = useMemo(
    () =>
      MEMBER_PROGRESS_REPORTS.find((m) => m.id === selectedMemberId) ||
      MEMBER_PROGRESS_REPORTS[0],
    [selectedMemberId]
  );

  if (!canViewAnalytics) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Admin & Leadership Access Only
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Club-wide analytics and individual member progress reports are
            restricted to Coordinators, Admins, Project Managers, and Team
            Leaders.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-800">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Club Analytics & Individual Progress Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organization-wide session attendance trends, sprint velocity, and
            per-member progress tracking.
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

      {/* Individual Member Progress Reports (Admin Oversight) */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Member List */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-indigo-600" />
              <h2 className="text-base font-semibold text-slate-900">
                Individual Member Progress
              </h2>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by name, USN, team..."
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Member</th>
                  <th className="px-5 py-3">Team</th>
                  <th className="px-5 py-3 text-center">Attendance</th>
                  <th className="px-5 py-3 text-center">Tasks</th>
                  <th className="px-5 py-3">Standing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredMembers.map((member) => {
                  const isSelected = member.id === selectedMember.id;
                  return (
                    <tr
                      key={member.id}
                      onClick={() => setSelectedMemberId(member.id)}
                      className={`cursor-pointer transition ${
                        isSelected
                          ? 'bg-indigo-50/70'
                          : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-slate-900">
                          {member.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {member.usn} • {member.roleTitle}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-600">
                        {member.team}
                      </td>
                      <td className="px-5 py-3.5 text-center font-semibold text-emerald-700">
                        {member.attendanceRate}%
                      </td>
                      <td className="px-5 py-3.5 text-center text-slate-700">
                        {member.tasksCompleted}/{member.totalTasks}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            STATUS_PILL[member.status]
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Member Detail Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Member Report Card
            </span>
            <h3 className="mt-1 text-lg font-bold text-slate-900">
              {selectedMember.name}
            </h3>
            <p className="text-xs text-slate-500">
              {selectedMember.usn} • {selectedMember.roleTitle}
            </p>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>Task Completion</span>
                <span>
                  {Math.round(
                    (selectedMember.tasksCompleted /
                      selectedMember.totalTasks) *
                      100
                  )}
                  % ({selectedMember.tasksCompleted}/{selectedMember.totalTasks}
                  )
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-indigo-600"
                  style={{
                    width: `${Math.round(
                      (selectedMember.tasksCompleted /
                        selectedMember.totalTasks) *
                        100
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Attendance</p>
                <p className="mt-0.5 text-lg font-bold text-emerald-700">
                  {selectedMember.attendanceRate}%
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-xs text-slate-500">Meetings</p>
                <p className="mt-0.5 text-lg font-bold text-slate-900">
                  {selectedMember.meetingsAttended} / 8
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Latest Progress Update
              </p>
              <p className="mt-1.5 text-sm text-slate-700">
                {selectedMember.recentUpdate}
              </p>
            </div>
          </div>
        </div>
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