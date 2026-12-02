
const stats = [
  { title: 'Total Members', value: '120', description: 'Registered club members' },
  { title: 'Active Projects', value: '08', description: 'Projects in progress' },
  { title: 'Upcoming Meetings', value: '04', description: 'Scheduled meetings' },
  { title: 'Club Activities', value: '15', description: 'Activities this month' },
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
    </div>
  );
}
