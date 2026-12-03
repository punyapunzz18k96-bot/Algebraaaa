import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_TITLES: Record<string, string> = {
  projects: 'Projects',
  teams: 'Members Directory',
  tasks: 'Tasks & Progress',
  attendance: 'Attendance',
  meetings: 'Meetings',
  documents: 'Documents',
  analytics: 'Analytics & Reports',
  profile: 'My Profile & Skills',
  'access-denied': 'Access Denied',
};

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
      <Link to="/" className="inline-flex items-center gap-1 hover:text-indigo-600 font-medium">
        <Home className="w-3.5 h-3.5" />
        <span>Dashboard</span>
      </Link>

      {segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}`;
        const isLast = index === segments.length - 1;
        const label = ROUTE_TITLES[segment] || segment.replace(/-/g, ' ');

        return (
          <span key={path} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            {isLast ? (
              <span className="font-semibold text-slate-800 capitalize">{label}</span>
            ) : (
              <Link to={path} className="hover:text-indigo-600 capitalize">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}