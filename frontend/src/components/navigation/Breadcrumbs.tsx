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
  announcements: 'Announcements',
  notifications: 'Notifications',
  profile: 'My Profile & Skills',
  'access-denied': 'Access Denied',
};

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-neutral-500">
      <Link to="/" className="inline-flex items-center gap-1 font-medium transition hover:text-[#0a0a0a]">
        <Home className="h-3.5 w-3.5" />
        <span>Dashboard</span>
      </Link>

      {segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}`;
        const isLast = index === segments.length - 1;
        const label = ROUTE_TITLES[segment] || segment.replace(/-/g, ' ');

        return (
          <span key={path} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            {isLast ? (
              <span className="font-semibold capitalize text-[#0a0a0a]">{label}</span>
            ) : (
              <Link to={path} className="capitalize transition hover:text-[#0a0a0a]">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}