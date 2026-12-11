
import { authService } from '../../services/authService';
import { getDashboardType } from '../../utils/roleUtils';

const managementStats = [
  { title: 'Total Members', value: '120', description: 'Registered club members' },
  { title: 'Active Projects', value: '08', description: 'Projects in progress' },
  { title: 'Pending Leave Approvals', value: '—', description: 'Requests awaiting review' },
  { title: 'Pending Task Assignments', value: '—', description: 'Tasks awaiting assignment' },
];

const memberStats = [
  { title: 'My Tasks', value: '—', description: 'Tasks assigned to me' },
  { title: 'Completed Tasks', value: '—', description: 'Tasks completed by me' },
  { title: 'My Attendance', value: '—', description: 'Attendance summary' },
  { title: 'Upcoming Meetings', value: '04', description: 'Scheduled meetings' },
];

const recentActivities = [
  { name: 'Annual Tech Fest', date: '02 Dec 2026', status: 'Completed' },
  { name: 'Web Development Workshop', date: '01 Dec 2026', status: 'Ongoing' },
  { name: 'Club General Meeting', date: '05 Dec 2026', status: 'Upcoming' },
  { name: 'Coding Competition', date: '08 Dec 2026', status: 'Upcoming' },
];

export default function DashboardPage() {
  const user = authService.getCurrentUser();

  if (!user) {
    return null;
  }

  const dashboardType = getDashboardType(user.role);
  const isManagement = dashboardType === 'ADMIN';

  const stats = isManagement ? managementStats : memberStats;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 border-b border-neutral-200 pb-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
          IPDC • Depth Creates Advantage
        </p>
        <h1 className="font-display text-2xl font-bold text-[#0a0a0a]">
          {isManagement ? 'Management Dashboard' : 'Club Members Dashboard'}
        </h1>

        <p className="mt-0.5 text-sm text-neutral-500">
          Welcome back, {user.full_name}. Here is your operational overview.
        </p>
      </div>

      {/* Role-based Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-[#0a0a0a]"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
              {stat.title}
            </p>

            <h2 className="font-display mt-2 text-3xl font-bold text-[#0a0a0a]">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-neutral-500">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="font-display mb-4 text-lg font-bold text-[#0a0a0a]">
          {isManagement ? 'Recent Club Activities' : 'Club Activities'}
        </h2>

        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div
              key={activity.name}
              className="flex flex-col justify-between gap-2 border-b border-neutral-100 pb-3 last:border-0 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-[#0a0a0a]">
                  {activity.name}
                </p>
                <p className="text-xs text-neutral-500">{activity.date}</p>
              </div>

              <span
                className={`inline-flex w-fit rounded-full px-3 py-0.5 text-xs font-semibold ${
                  activity.status === 'Completed'
                    ? 'bg-[#0a0a0a] text-white'
                    : activity.status === 'Ongoing'
                    ? 'border border-[#0a0a0a] bg-white text-[#0a0a0a]'
                    : 'border border-neutral-300 bg-neutral-100 text-neutral-700'
                }`}
              >
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
