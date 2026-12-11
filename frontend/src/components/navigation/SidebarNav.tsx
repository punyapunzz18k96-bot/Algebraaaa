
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
  Megaphone,
  Bell,
  UserCircle,
  X,
} from 'lucide-react';
import IpdcBrand from '../brand/IpdcBrand';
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

const MANAGEMENT_ROLES: UserRole[] = [
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
];

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, allowedRoles: ALL_ROLES },
  { to: '/projects', label: 'Projects', icon: FolderKanban, allowedRoles: ALL_ROLES },
  { to: '/teams', label: 'Members Directory', icon: Users, allowedRoles: MANAGEMENT_ROLES },
  { to: '/tasks', label: 'Tasks & Progress', icon: CheckSquare, allowedRoles: ALL_ROLES },
  { to: '/attendance', label: 'Attendance & Leave', icon: Camera, allowedRoles: ALL_ROLES },
  { to: '/meetings', label: 'Meetings', icon: Calendar, allowedRoles: ALL_ROLES },
  { to: '/documents', label: 'Documents', icon: FileText, allowedRoles: ALL_ROLES },
  { to: '/analytics', label: 'Analytics & Reports', icon: BarChart3, allowedRoles: ALL_ROLES },
  { to: '/announcements', label: 'Announcements', icon: Megaphone, allowedRoles: ALL_ROLES },
  { to: '/notifications', label: 'Notifications', icon: Bell, allowedRoles: ALL_ROLES },
  { to: '/profile', label: 'My Profile & Skills', icon: UserCircle, allowedRoles: ALL_ROLES },
];

interface SidebarNavProps {
  role: UserRole;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function SidebarNav({
  role,
  isOpen = true,
  onClose,
}: SidebarNavProps) {
  const visibleItems = NAV_ITEMS.filter((item) =>
    item.allowedRoles.includes(role)
  );

  return (
    <>
      {isOpen && onClose && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 transform flex-col border-r border-neutral-800 bg-[#0a0a0a] text-white transition-transform duration-200 lg:static ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-800/90 px-4 py-4">
          <IpdcBrand variant="sidebar" />

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 text-neutral-400 hover:text-white lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {visibleItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-white text-[#0a0a0a] font-semibold shadow-sm'
                    : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-neutral-800/90 px-4 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            IPDC • Depth Creates Advantage
          </p>
        </div>
      </aside>
    </>
  );
}
