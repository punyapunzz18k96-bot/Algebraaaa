import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  CheckSquare,
  Calendar,
  Bell,
  ArrowRight,
  Plus,
  Loader2,
  AlertCircle,
  Camera,
  TrendingUp,
  Users,
  Search,
  ExternalLink,
} from 'lucide-react';
import { authService } from '../../../services/authService';
import RoleGuard from '../../../components/navigation/RoleGuard';
import Breadcrumbs from '../../../components/navigation/Breadcrumbs';

interface MemberProgressDetail {
  user_id: string;
  usn: string;
  memberName: string;
  email: string;
  section: 'Frontend' | 'Backend' | 'Database';
  role: string;
  completionPercent: number;
  tasksCompleted: number;
  tasksTotal: number;
  latestWorkLog: string;
  lastUpdated: string;
  attendancePercent: number;
  todayAttendance: 'Present' | 'Late' | 'Absent';
}

interface DashboardOverview {
  activeProjectsCount: number;
  pendingTasksCount: number;
  attendanceRatePercent: number;
  overallProgressPercent: number;
  upcomingMeetings: Array<{ id: string; title: string; date: string; time: string }>;
  recentNotifications: Array<{ id: string; message: string; timestamp: string; unread: boolean }>;
  allMembersProgress: MemberProgressDetail[];
}

const STUB_DASHBOARD_DATA: DashboardOverview = {
  activeProjectsCount: 4,
  pendingTasksCount: 7,
  attendanceRatePercent: 92,
  overallProgressPercent: 78,
  upcomingMeetings: [
    { id: 'mtg-1', title: 'Sprint Sync — Frontend & Backend', date: 'Dec 4, 2026', time: '04:00 PM' },
    { id: 'mtg-2', title: 'Database ERD & API Contract Review', date: 'Dec 6, 2026', time: '11:00 AM' },
  ],
  recentNotifications: [
    { id: 'ntf-1', message: 'Your profile skills update was verified.', timestamp: '2h ago', unread: true },
    { id: 'ntf-2', message: 'New task assigned: Role-based sidebar navigation.', timestamp: '1d ago', unread: false },
  ],
  allMembersProgress: [
    {
      user_id: 'usr-001',
      usn: '4AI23CS001',
      memberName: 'Member 1 (Frontend Lead)',
      email: 'lead.frontend@aiet.org.in',
      section: 'Frontend',
      role: 'TEAM_LEADER',
      completionPercent: 88,
      tasksCompleted: 7,
      tasksTotal: 8,
      latestWorkLog: 'Configured MainLayout, AppRoutes, and project overview UI',
      lastUpdated: 'Today, 03:45 PM',
      attendancePercent: 96,
      todayAttendance: 'Present',
    },
    {
      user_id: 'usr-002',
      usn: '4AI23CS002',
      memberName: 'Rishmitha (Member 2)',
      email: 'rishmitha@aiet.org.in',
      section: 'Frontend',
      role: 'MEMBER',
      completionPercent: 95,
      tasksCompleted: 9,
      tasksTotal: 10,
      latestWorkLog: 'Completed multi-portal auth, role guards, dashboard & member profiles',
      lastUpdated: 'Today, 04:30 PM',
      attendancePercent: 98,
      todayAttendance: 'Present',
    },
    {
      user_id: 'usr-003',
      usn: '4AI23CS003',
      memberName: 'Member 3 (Tasks & Progress)',
      email: 'member3@aiet.org.in',
      section: 'Frontend',
      role: 'MEMBER',
      completionPercent: 75,
      tasksCompleted: 6,
      tasksTotal: 8,
      latestWorkLog: 'Built daily work log submission form and camera attendance view',
      lastUpdated: 'Today, 02:15 PM',
      attendancePercent: 90,
      todayAttendance: 'Present',
    },
    {
      user_id: 'usr-004',
      usn: '4AI23IS014',
      memberName: 'Backend Developer',
      email: 'backend.dev@aiet.org.in',
      section: 'Backend',
      role: 'MEMBER',
      completionPercent: 70,
      tasksCompleted: 7,
      tasksTotal: 10,
      latestWorkLog: 'Implemented JWT auth endpoints and role middleware',
      lastUpdated: 'Yesterday, 06:00 PM',
      attendancePercent: 85,
      todayAttendance: 'Late',
    },
    {
      user_id: 'usr-005',
      usn: '4AI23CS042',
      memberName: 'Database Architect',
      email: 'db.lead@aiet.org.in',
      section: 'Database',
      role: 'MEMBER',
      completionPercent: 80,
      tasksCompleted: 4,
      tasksTotal: 5,
      latestWorkLog: 'Finalized users, skills, tasks, and attendance schema constraints',
      lastUpdated: 'Today, 01:10 PM',
      attendancePercent: 92,
      todayAttendance: 'Present',
    },
  ],
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [memberSearch, setMemberSearch] = useState('');
  const [sectionFilter, setSectionFilter] = useState<string>('ALL');

  const isAdminOrCoordinator =
    user?.role === 'ADMIN' ||
    user?.role === 'CEO' ||
    user?.role === 'DIRECTOR' ||
    user?.role === 'COORDINATOR';

  useEffect(() => {
    let mounted = true;
    const loadSummary = async () => {
      try {
        await new Promise((r) => setTimeout(r, 300));
        if (mounted) setData(STUB_DASHBOARD_DATA);
      } catch {
        if (mounted) setError('Unable to load dashboard summary.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadSummary();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredMemberProgress = useMemo(() => {
    if (!data) return [];
    const q = memberSearch.toLowerCase();
    return data.allMembersProgress.filter((m) => {
      const matchesQuery =
        m.memberName.toLowerCase().includes(q) ||
        m.usn.toLowerCase().includes(q) ||
        m.latestWorkLog.toLowerCase().includes(q);
      const matchesSection = sectionFilter === 'ALL' || m.section === sectionFilter;
      return matchesQuery && matchesSection;
    });
  }, [data, memberSearch, sectionFilter]);

  const openMemberFullDetails = (progressRow: MemberProgressDetail) => {
    // Navigate by id only. The profile page re-resolves the record from its own
    // authorized data source instead of trusting router state / PII in history.
    navigate(`/profile/${progressRow.user_id}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-neutral-500 gap-2 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-neutral-600" />
        Loading dashboard overview...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-700 text-sm flex items-center gap-2">
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>{error || 'No dashboard data available.'}</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-900">
            Welcome back, {user?.full_name || 'Club Member'}
          </h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            {isAdminOrCoordinator
              ? 'Full Club-Wide Oversight — All Members, Progress Logs, Attendance & Analytics'
              : `${user?.team_name || 'IPDC'} • ${user?.section || 'Frontend'} Section`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <RoleGuard allowedRoles={['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR', 'PROJECT_MANAGER']} hideOnly>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0a0a0a] hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Project
            </button>
          </RoleGuard>

          <RoleGuard allowedRoles={['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR', 'PROJECT_MANAGER', 'TEAM_LEADER']} hideOnly>
            <button
              type="button"
              onClick={() => navigate('/tasks')}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:border-[#0a0a0a] text-[#0a0a0a] border border-neutral-300 text-xs font-semibold rounded-lg transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Assign Task
            </button>
          </RoleGuard>

          <RoleGuard allowedRoles={['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR']} hideOnly>
            <button
              type="button"
              onClick={() => navigate('/attendance')}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0a0a0a] hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              Attendance Logs
            </button>
          </RoleGuard>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => navigate('/projects')}
          className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm hover:border-neutral-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase">Active Projects</span>
            <div className="w-8 h-8 rounded-lg bg-neutral-50 text-neutral-600 flex items-center justify-center">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mt-3">{data.activeProjectsCount}</p>
          <span className="inline-flex items-center gap-1 text-xs text-neutral-600 font-medium mt-2">
            View projects <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => navigate('/tasks')}
          className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm hover:border-neutral-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase">Pending Tasks</span>
            <div className="w-8 h-8 rounded-lg bg-neutral-50 text-neutral-600 flex items-center justify-center">
              <CheckSquare className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mt-3">{data.pendingTasksCount}</p>
          <span className="inline-flex items-center gap-1 text-xs text-neutral-600 font-medium mt-2">
            Open task board <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => navigate('/meetings')}
          className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm hover:border-neutral-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase">Upcoming Meetings</span>
            <div className="w-8 h-8 rounded-lg bg-neutral-50 text-neutral-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mt-3">{data.upcomingMeetings.length}</p>
          <span className="inline-flex items-center gap-1 text-xs text-neutral-600 font-medium mt-2">
            View schedule <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-neutral-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase">Recent Notifications</span>
            <div className="w-8 h-8 rounded-lg bg-neutral-50 text-neutral-600 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-neutral-900 mt-3">{data.recentNotifications.length}</p>
          <span className="text-xs text-neutral-500 mt-2 block">
            {data.recentNotifications.filter((n) => n.unread).length} unread updates
          </span>
        </div>
      </div>

      {/* The stub overview is club-wide data with no per-team ids yet, so only
          club-wide roles may see it. Team-scoped roles use the Tasks module,
          which is properly scoped by team. */}
      <RoleGuard allowedRoles={['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR']} hideOnly>
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-neutral-600" />
                {isAdminOrCoordinator
                  ? 'All Members — Progress, Daily Work Logs & Attendance'
                  : 'Team Members — Progress & Attendance'}
              </h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Club Attendance Rate: <strong className="text-neutral-700">{data.attendanceRatePercent}%</strong> • Overall Completion: <strong className="text-neutral-700">{data.overallProgressPercent}%</strong> • Click any member to inspect full details
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder="Search member, USN, or log..."
                  className="pl-8 pr-3 py-1.5 text-xs border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-500"
                />
              </div>

              <select
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500"
              >
                <option value="ALL">All Sections</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-xs font-semibold text-neutral-600 uppercase">
                  <th className="py-2.5 px-3">Member & USN</th>
                  <th className="py-2.5 px-3">Section</th>
                  <th className="py-2.5 px-3">Tasks & Progress</th>
                  <th className="py-2.5 px-3 hidden md:table-cell">Latest Daily Work Log</th>
                  <th className="py-2.5 px-3">Attendance</th>
                  <th className="py-2.5 px-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs">
                {filteredMemberProgress.map((row) => (
                  <tr
                    key={row.user_id}
                    onClick={() => openMemberFullDetails(row)}
                    className="hover:bg-neutral-50 transition cursor-pointer"
                  >
                    <td className="py-3 px-3">
                      <div className="font-semibold text-neutral-900 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        {row.memberName}
                      </div>
                      <p className="text-[11px] text-neutral-500 mt-0.5">{row.usn}</p>
                    </td>

                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-neutral-50 text-neutral-700 font-medium">
                        {row.section}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-neutral-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#0a0a0a] rounded-full"
                            style={{ width: `${row.completionPercent}%` }}
                          />
                        </div>
                        <span className="font-semibold text-[#0a0a0a]">{row.completionPercent}%</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 mt-0.5">
                        {row.tasksCompleted}/{row.tasksTotal} tasks completed
                      </p>
                    </td>

                    <td className="py-3 px-3 hidden md:table-cell max-w-xs">
                      <p className="text-neutral-700 truncate">{row.latestWorkLog}</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{row.lastUpdated}</p>
                    </td>

                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold ${
                          row.todayAttendance === 'Present'
                            ? 'bg-neutral-100 text-neutral-700'
                            : row.todayAttendance === 'Late'
                            ? 'bg-neutral-100 text-neutral-700'
                            : 'bg-neutral-100 text-neutral-700'
                        }`}
                      >
                        {row.todayAttendance} ({row.attendancePercent}%)
                      </span>
                    </td>

                    <td className="py-3 px-3 text-right">
                      <span className="inline-flex items-center gap-1 font-semibold text-neutral-600 hover:underline">
                        Inspect <ExternalLink className="w-3 h-3" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </RoleGuard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
          <h2 className="text-sm font-bold text-neutral-900 mb-3">Upcoming Meetings</h2>
          {data.upcomingMeetings.length === 0 ? (
            <p className="text-xs text-neutral-500 py-4">No upcoming meetings scheduled.</p>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {data.upcomingMeetings.map((mtg) => (
                <li key={mtg.id} className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-neutral-800">{mtg.title}</p>
                    <p className="text-xs text-neutral-500">{mtg.date} at {mtg.time}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/meetings')}
                    className="text-xs text-neutral-600 hover:underline font-medium shrink-0 cursor-pointer"
                  >
                    Details
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#0a0a0a]">Recent Notifications</h2>
            <button
              type="button"
              onClick={() => navigate('/notifications')}
              className="text-xs font-semibold text-[#0a0a0a] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>
          {data.recentNotifications.length === 0 ? (
            <p className="text-xs text-neutral-500 py-4">You are all caught up.</p>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {data.recentNotifications.map((notif) => (
                <li key={notif.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        notif.unread ? 'bg-[#0a0a0a]' : 'bg-neutral-300'
                      }`}
                    />
                    <p className="text-sm text-neutral-700">{notif.message}</p>
                  </div>
                  <span className="text-xs text-neutral-400 shrink-0">{notif.timestamp}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}