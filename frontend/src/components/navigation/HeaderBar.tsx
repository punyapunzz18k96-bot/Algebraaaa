import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, User } from 'lucide-react';
import { authService, type AuthUser } from '../../services/authService';

interface HeaderBarProps {
  user: AuthUser | null;
  onToggleSidebar?: () => void;
}

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Admin',
  COORDINATOR: 'Coordinator',
  PROJECT_MANAGER: 'Project Manager',
  TEAM_LEADER: 'Team Leader',
  MEMBER: 'Student / Member',
  CEO: 'CEO',
  DIRECTOR: 'Director',
};

export default function HeaderBar({ user, onToggleSidebar }: HeaderBarProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="rounded-lg p-1.5 text-neutral-700 hover:bg-neutral-100 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}
        <span className="hidden text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500 sm:inline">
          IPDC • Operations &amp; Activity Portal
        </span>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <>
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-800 transition hover:text-black"
            >
              <User className="h-4 w-4 text-neutral-500" />
              <span className="hidden md:inline">{user.full_name}</span>
            </button>

            <span className="rounded-full border border-neutral-900 bg-[#0a0a0a] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">
              {ROLE_LABELS[user.role] || user.role}
            </span>
          </>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-200 hover:bg-neutral-100 hover:text-black"
          title="Sign out"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}