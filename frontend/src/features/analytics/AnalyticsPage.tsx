import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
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

// DEMO DATA: Replace with backend API data later.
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
  Exceeding: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
  'On Track': 'bg-neutral-100 text-[#0a0a0a] border-neutral-300',
  'Needs Attention': 'bg-white text-[#0a0a0a] border-2 border-[#0a0a0a] font-bold',
};

const MemberReportCard: React.FC<{
  member: MemberProgressReport;
}> = ({ member }) => {
  const completionRate =
    member.totalTasks > 0
      ? Math.round(
          (member.tasksCompleted / member.totalTasks) * 100
        )
      : 0;

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="border-b border-neutral-100 pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600">
          Member Progress Report
        </span>

        <h3 className="mt-1 text-lg font-bold text-neutral-900">
          {member.name}
        </h3>

        <p className="text-xs text-neutral-500">
          {member.usn} • {member.roleTitle}
        </p>

        <p className="mt-1 text-xs text-neutral-500">
          {member.team}
        </p>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <div className="flex justify-between text-xs font-medium text-neutral-600">
            <span>Task Completion</span>
            <span>
              {completionRate}% ({member.tasksCompleted}/{member.totalTasks})
            </span>
          </div>

          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full rounded-full bg-[#0a0a0a]"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
            <p className="text-xs text-neutral-500">Attendance</p>
            <p className="mt-0.5 text-lg font-bold text-neutral-700">
              {member.attendanceRate}%
            </p>
          </div>

          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
            <p className="text-xs text-neutral-500">Meetings</p>
            <p className="mt-0.5 text-lg font-bold text-neutral-900">
              {member.meetingsAttended} / 8
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-neutral-200 bg-neutral-50/80 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Latest Progress Update
          </p>

          <p className="mt-1.5 text-sm text-neutral-700">
            {member.recentUpdate}
          </p>
        </div>

        <div>
          <p className="mb-1 text-xs font-medium text-neutral-500">
            Current Standing
          </p>

          <span
            className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${STATUS_PILL[member.status]}`}
          >
            {member.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export const AnalyticsPage: React.FC = () => {
  const { user, hasRole } = useAuth();

  const isClubWide = hasRole(['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR']);
  const isTeamScoped = hasRole(['PROJECT_MANAGER', 'TEAM_LEADER']);
  const isManagement = isClubWide || isTeamScoped;

  const canViewAnalytics = hasRole([
    'ADMIN',
    'CEO',
    'DIRECTOR',
    'COORDINATOR',
    'PROJECT_MANAGER',
    'TEAM_LEADER',
    'MEMBER',
  ]);

  const [timeframe, setTimeframe] = useState<'30D' | 'SEMESTER'>('30D');
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState(
    MEMBER_PROGRESS_REPORTS[0].id
  );

  // Find the logged-in member's own report.
  const ownMemberReport = useMemo(() => {
    if (!user) return null;

    const userUsn = user.usn?.trim().toLowerCase();
    const userName = user.full_name?.trim().toLowerCase();

    if (userUsn) {
      const reportByUsn = MEMBER_PROGRESS_REPORTS.find(
        (member) => member.usn.toLowerCase() === userUsn
      );

      if (reportByUsn) return reportByUsn;
    }

    if (userName) {
      return (
        MEMBER_PROGRESS_REPORTS.find(
          (member) => member.name.toLowerCase() === userName
        ) || null
      );
    }

    return null;
  }, [user]);

  // Club-wide roles see every report; managers see only their own team.
  const scopedMembers = useMemo(() => {
    if (isClubWide) return MEMBER_PROGRESS_REPORTS;
    if (isTeamScoped) {
      const team = user?.team_name;
      if (!team) return [];
      return MEMBER_PROGRESS_REPORTS.filter((member) => member.team === team);
    }
    return [];
  }, [isClubWide, isTeamScoped, user?.team_name]);

  const filteredMembers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();

    if (!q) return scopedMembers;

    return scopedMembers.filter(
      (member) =>
        member.name.toLowerCase().includes(q) ||
        member.usn.toLowerCase().includes(q) ||
        member.team.toLowerCase().includes(q)
    );
  }, [scopedMembers, memberSearch]);

  const selectedMember = useMemo(
    () =>
      scopedMembers.find((member) => member.id === selectedMemberId) ||
      scopedMembers[0] ||
      null,
    [scopedMembers, selectedMemberId]
  );

  if (!canViewAnalytics) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-neutral-50 p-6">
        <div className="max-w-md rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-lg font-bold text-neutral-900">
            Access Restricted
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            You do not have permission to access Analytics & Reports.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 text-[#0a0a0a]">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0a0a0a]">
            Analytics & Reports
          </h1>

          <p className="mt-1 text-sm text-neutral-500">
            {isManagement
              ? 'Club-wide attendance, task completion, and member progress overview.'
              : 'View club activity trends and your individual progress.'}
          </p>

          <p className="mt-1 text-xs text-neutral-500">
            Demo data — actual reports will be connected to the backend.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setTimeframe('30D')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              timeframe === '30D'
                ? 'bg-[#0a0a0a] text-white'
                : 'border border-neutral-200 bg-white text-neutral-600 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
            }`}
          >
            Last 30 Days
          </button>

          <button
            onClick={() => setTimeframe('SEMESTER')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              timeframe === 'SEMESTER'
                ? 'bg-[#0a0a0a] text-white'
                : 'border border-neutral-200 bg-white text-neutral-600 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
            }`}
          >
            Current Semester
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Avg Attendance
            </span>
            <Users className="h-4 w-4 text-neutral-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-neutral-900">
            {timeframe === '30D' ? '89.4%' : '86.2%'}
          </p>

          <p className="mt-1 text-xs font-medium text-neutral-600">
            +4.2% vs previous period
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Tasks Completed
            </span>
            <CheckCircle2 className="h-4 w-4 text-neutral-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-neutral-900">
            {timeframe === '30D' ? '48 / 56' : '142 / 160'}
          </p>

          <p className="mt-1 text-xs text-neutral-500">
            85.7% completion rate
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Action Items Closed
            </span>
            <TrendingUp className="h-4 w-4 text-neutral-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-neutral-900">
            {timeframe === '30D' ? '19' : '54'}
          </p>

          <p className="mt-1 text-xs text-neutral-500">
            Across 8 club meetings
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              On-Time Check-In
            </span>
            <Clock className="h-4 w-4 text-neutral-600" />
          </div>

          <p className="mt-2 text-2xl font-bold text-neutral-900">
            93.0%
          </p>

          <p className="mt-1 text-xs text-neutral-500">
            Demo attendance records
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ActivityBarChart
          title="Weekly Session Attendance Rate"
          subtitle="Percentage of active club members marked Present or Late"
          data={ATTENDANCE_TREND}
          barColorClass="bg-[#0a0a0a]"
        />

        <ActivityBarChart
          title="Sprint Deliverable Completion by Team"
          subtitle="Current milestone completion across club tracks"
          data={TASK_COMPLETION_BY_TEAM}
          barColorClass="bg-[#0a0a0a]"
        />
      </div>

      {/* Management: Club-wide Individual Reports */}
      {isManagement && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm lg:col-span-2">
            <div className="flex flex-col justify-between gap-3 border-b border-neutral-200 px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-neutral-600" />

                <h2 className="text-base font-semibold text-neutral-900">
                  Individual Member Progress
                </h2>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-neutral-400" />

                <input
                  type="text"
                  placeholder="Filter by name, USN, team..."
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 bg-white py-1.5 pl-8 pr-3 text-xs text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="px-5 py-3">Member</th>
                    <th className="px-5 py-3">Team</th>
                    <th className="px-5 py-3 text-center">Attendance</th>
                    <th className="px-5 py-3 text-center">Tasks</th>
                    <th className="px-5 py-3">Standing</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-neutral-200">
                  {filteredMembers.map((member) => {
                    const isSelected = member.id === selectedMember.id;

                    return (
                      <tr
                        key={member.id}
                        onClick={() => setSelectedMemberId(member.id)}
                        className={`cursor-pointer transition ${
                          isSelected
                            ? 'bg-neutral-100'
                            : 'hover:bg-neutral-50'
                        }`}
                      >
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-neutral-900">
                            {member.name}
                          </div>

                          <div className="text-xs text-neutral-500">
                            {member.usn} • {member.roleTitle}
                          </div>
                        </td>

                        <td className="px-5 py-3.5 text-xs text-neutral-600">
                          {member.team}
                        </td>

                        <td className="px-5 py-3.5 text-center font-semibold text-neutral-700">
                          {member.attendanceRate}%
                        </td>

                        <td className="px-5 py-3.5 text-center text-neutral-700">
                          {member.tasksCompleted}/{member.totalTasks}
                        </td>

                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_PILL[member.status]}`}
                          >
                            {member.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

                  {filteredMembers.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-8 text-center text-sm text-neutral-500"
                      >
                        No members match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {selectedMember ? (
            <MemberReportCard member={selectedMember} />
          ) : (
            <div className="rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm">
              <p className="text-sm font-medium text-neutral-700">
                No team progress reports are available yet.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Club Member: Own Report Only */}
      {!isManagement && (
        <div className="mt-6">
          {ownMemberReport ? (
            <div className="max-w-xl">
              <MemberReportCard member={ownMemberReport} />
            </div>
          ) : (
            <div className="rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm">
              <UserCheck className="mx-auto h-8 w-8 text-neutral-400" />

              <h2 className="mt-3 font-semibold text-neutral-900">
                Your Progress Report Is Not Available Yet
              </h2>

              <p className="mt-1 text-sm text-neutral-500">
                Your individual report will appear here when your account is
                linked with the attendance and task records.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Team Activity Summary */}
      <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-neutral-200 px-5 py-4">
          <BarChart3 className="h-4 w-4 text-neutral-600" />

          <h2 className="text-base font-semibold text-neutral-900">
            Team Activity Summary
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-5 py-3">Team</th>
                <th className="px-5 py-3">Members</th>
                <th className="px-5 py-3">Sessions Held</th>
                <th className="px-5 py-3">Avg Attendance</th>
                <th className="px-5 py-3">Sprint Velocity</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-200">
              <tr>
                <td className="px-5 py-3.5 font-medium text-neutral-900">
                  Frontend Architecture & UI
                </td>
                <td className="px-5 py-3.5 text-neutral-600">4</td>
                <td className="px-5 py-3.5 text-neutral-600">6</td>
                <td className="px-5 py-3.5 font-semibold text-neutral-700">
                  94%
                </td>
                <td className="px-5 py-3.5 text-neutral-700">
                  High (86%)
                </td>
              </tr>

              <tr>
                <td className="px-5 py-3.5 font-medium text-neutral-900">
                  Backend REST Services
                </td>
                <td className="px-5 py-3.5 text-neutral-600">3</td>
                <td className="px-5 py-3.5 text-neutral-600">5</td>
                <td className="px-5 py-3.5 font-semibold text-neutral-700">
                  88%
                </td>
                <td className="px-5 py-3.5 text-neutral-700">
                  On Track (78%)
                </td>
              </tr>

              <tr>
                <td className="px-5 py-3.5 font-medium text-neutral-900">
                  Database & Schema Design
                </td>
                <td className="px-5 py-3.5 text-neutral-600">2</td>
                <td className="px-5 py-3.5 text-neutral-600">5</td>
                <td className="px-5 py-3.5 font-semibold text-neutral-700">
                  90%
                </td>
                <td className="px-5 py-3.5 text-neutral-700">
                  Completed (94%)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
