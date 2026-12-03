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
    <header className="h-14 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <span className="text-sm font-medium text-slate-600 hidden sm:inline">
          Internal Club Management Portal
        </span>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <>
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 text-xs text-slate-700 hover:text-indigo-600 font-medium cursor-pointer"
            >
              <User className="w-4 h-4 text-slate-400" />
              <span className="hidden md:inline">{user.full_name}</span>
            </button>

            <span className="text-xs bg-indigo-100 text-indigo-700 font-semibold px-2.5 py-1 rounded-full">
              {ROLE_LABELS[user.role] || user.role}
            </span>
          </>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-rose-600 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 transition cursor-pointer"
          title="Sign out"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}