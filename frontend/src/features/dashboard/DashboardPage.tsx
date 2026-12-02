
const stats = [
  { title: 'Total Members', value: '120', description: 'Registered club members' },
  { title: 'Active Projects', value: '08', description: 'Projects in progress' },
  { title: 'Upcoming Meetings', value: '04', description: 'Scheduled meetings' },
  { title: 'Club Activities', value: '15', description: 'Activities this month' },
];

const recentActivities = [
  { name: 'Annual Tech Fest', date: '02 Dec 2026', status: 'Completed' },
  { name: 'Web Development Workshop', date: '01 Dec 2026', status: 'Ongoing' },
  { name: 'Club General Meeting', date: '05 Dec 2026', status: 'Upcoming' },
  { name: 'Coding Competition', date: '08 Dec 2026', status: 'Upcoming' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Club Dashboard
        </h1>
        <p className="text-slate-500 mt-1">
          Welcome back! Here's an overview of your club.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
          >
            <p className="text-sm text-slate-500">{stat.title}</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {stat.value}
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Recent Club Activities
        </h2>

        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div
              key={activity.name}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3 last:border-0"
            >
              <div>
                <p className="font-medium text-slate-800">
                  {activity.name}
                </p>
                <p className="text-sm text-slate-500">{activity.date}</p>
              </div>

              <span className="text-sm font-medium text-slate-600">
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
