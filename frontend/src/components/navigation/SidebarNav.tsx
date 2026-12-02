import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  CheckSquare,
  Camera,
  Calendar,
  FileText,
  BarChart3,
  UserCircle,
  ClipboardCheck,
  X,
} from 'lucide-react';
import type { UserRole } from '../../types';

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  allowedRoles: UserRole[];
}

const ALL_ROLES: UserRole[] = [
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
  'PROJECT_MANAGER',
  'TEAM_LEADER',
  'MEMBER',
];
const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, allowedRoles: ALL_ROLES },
  { to: '/projects', label: 'Projects', icon: FolderKanban, allowedRoles: ALL_ROLES },
  { to: '/teams', label: 'Members Directory', icon: Users, allowedRoles: ALL_ROLES },
  { to: '/tasks', label: 'Tasks & Progress', icon: CheckSquare, allowedRoles: ALL_ROLES },
  { to: '/attendance', label: 'Attendance & Leave', icon: Camera, allowedRoles: ALL_ROLES },
  { to: '/meetings', label: 'Meetings', icon: Calendar, allowedRoles: ALL_ROLES },
  { to: '/documents', label: 'Documents', icon: FileText, allowedRoles: ALL_ROLES },
  {
    to: '/analytics',
    label: 'Analytics & Reports',
    icon: BarChart3,
    allowedRoles: ['ADMIN', 'COORDINATOR', 'PROJECT_MANAGER', 'TEAM_LEADER'],
  },
  {
    to: '/audit',
    label: 'Audit & Activity Logs',
    icon: ClipboardCheck,
    allowedRoles: ['ADMIN', 'COORDINATOR'],
  },
  { to: '/profile', label: 'My Profile & Skills', icon: UserCircle, allowedRoles: ALL_ROLES },
];

interface SidebarNavProps {
  role: UserRole;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function SidebarNav({ role, isOpen = true, onClose }: SidebarNavProps) {
  const visibleItems = NAV_ITEMS.filter((item) => item.allowedRoles.includes(role));

  return (
    <>
      {isOpen && onClose && (
        <div
          className="fixed inset-0 bg-slate-950/50 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col transform transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight">Club Activity Tracker</h1>
            <p className="text-xs text-slate-400 mt-0.5">Team Algebra</p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden text-slate-400 hover:text-white p-1"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {visibleItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}