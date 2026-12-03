import { useNavigate } from 'react-router-dom';
import { ShieldOff, ArrowLeft } from 'lucide-react';
import { authService } from '../../../services/authService';

export default function AccessDeniedPage() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 shadow-sm p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldOff className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-slate-900 mt-4">Access Denied</h2>
        <p className="text-sm text-slate-600 mt-1.5">
          You do not have permission to view this page or perform this action.
        </p>
        {user && (
          <p className="text-xs text-slate-500 mt-3 bg-slate-50 py-1.5 px-3 rounded-lg border border-slate-200 inline-block">
            Signed in as <span className="font-semibold text-slate-700">{user.full_name}</span> ({user.role})
          </p>
        )}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}