import { useState, useEffect } from 'react';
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
} from 'lucide-react';
import { authService } from '../../../services/authService';
import RoleGuard from '../../../components/navigation/RoleGuard';
import Breadcrumbs from '../../../components/navigation/Breadcrumbs';

interface DashboardOverview {
  activeProjectsCount: number;
  pendingTasksCount: number;
  upcomingMeetings: Array<{ id: string; title: string; date: string; time: string }>;
  recentNotifications: Array<{ id: string; message: string; timestamp: string; unread: boolean }>;
}

const STUB_DASHBOARD_DATA: DashboardOverview = {
  activeProjectsCount: 4,
  pendingTasksCount: 7,
  upcomingMeetings: [
    { id: 'mtg-1', title: 'Sprint Sync — Frontend & Backend', date: 'Dec 4, 2026', time: '04:00 PM' },
    { id: 'mtg-2', title: 'Database ERD & API Contract Review', date: 'Dec 6, 2026', time: '11:00 AM' },
  ],
  recentNotifications: [
    { id: 'ntf-1', message: 'Your profile skills update was verified.', timestamp: '2h ago', unread: true },
    { id: 'ntf-2', message: 'New task assigned: Role-based sidebar navigation.', timestamp: '1d ago', unread: false },
  ],
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500 gap-2 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
        Loading dashboard overview...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>{error || 'No dashboard data available.'}</span>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumbs />

      {/* Welcome Banner & Role-Aware Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Welcome back, {user?.full_name || 'Club Member'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {user?.team_name || 'Team Algebra'} • {user?.section || 'Frontend'} Section
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <RoleGuard allowedRoles={['ADMIN', 'PROJECT_MANAGER']} hideOnly>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Project
            </button>
          </RoleGuard>

          <RoleGuard allowedRoles={['ADMIN', 'PROJECT_MANAGER', 'TEAM_LEADER']} hideOnly>
            <button
              type="button"
              onClick={() => navigate('/tasks')}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold rounded-lg transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Assign Task
            </button>
          </RoleGuard>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div
          onClick={() => navigate('/projects')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">Active Projects</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">{data.activeProjectsCount}</p>
          <span className="inline-flex items-center gap-1 text-xs text-indigo-600 font-medium mt-2">
            View projects <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => navigate('/tasks')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-amber-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">Pending Tasks</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <CheckSquare className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">{data.pendingTasksCount}</p>
          <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-medium mt-2">
            Open task board <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => navigate('/meetings')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-emerald-300 transition cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">Upcoming Meetings</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">{data.upcomingMeetings.length}</p>
          <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium mt-2">
            View schedule <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase">Recent Notifications</span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-3">{data.recentNotifications.length}</p>
          <span className="text-xs text-slate-500 mt-2 block">
            {data.recentNotifications.filter((n) => n.unread).length} unread updates
          </span>
        </div>
      </div>

      {/* Upcoming Meetings & Recent Notifications Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-bold text-slate-900 mb-3">Upcoming Meetings</h2>
          {data.upcomingMeetings.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">No upcoming meetings scheduled.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.upcomingMeetings.map((mtg) => (
                <li key={mtg.id} className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{mtg.title}</p>
                    <p className="text-xs text-slate-500">{mtg.date} at {mtg.time}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/meetings')}
                    className="text-xs text-indigo-600 hover:underline font-medium shrink-0 cursor-pointer"
                  >
                    Details
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-sm font-bold text-slate-900 mb-3">Recent Notifications</h2>
          {data.recentNotifications.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">You are all caught up.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.recentNotifications.map((notif) => (
                <li key={notif.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        notif.unread ? 'bg-indigo-600' : 'bg-slate-300'
                      }`}
                    />
                    <p className="text-sm text-slate-700">{notif.message}</p>
                  </div>
                  <span className="text-xs text-slate-400 shrink-0">{notif.timestamp}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}