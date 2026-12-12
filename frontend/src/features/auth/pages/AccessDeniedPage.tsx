import { useNavigate } from 'react-router-dom';
import { ShieldOff, ArrowLeft } from 'lucide-react';
import { authService } from '../../../services/authService';

export default function AccessDeniedPage() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0a0a0a] text-white">
          <ShieldOff className="h-6 w-6" />
        </div>
        <h2 className="font-display mt-4 text-lg font-bold text-[#0a0a0a]">Access Denied</h2>
        <p className="mt-1.5 text-sm text-neutral-600">
          You do not have permission to view this page or perform this action.
        </p>
        {user && (
          <p className="mt-3 inline-block rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-600">
            Signed in as <span className="font-semibold text-[#0a0a0a]">{user.full_name}</span> ({user.role})
          </p>
        )}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}