import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, Clock, Ban, ArrowLeft } from 'lucide-react';
import IpdcBrand from '../../../components/brand/IpdcBrand';
import { authService, type AccountStatus } from '../../../services/authService';

interface LocationState {
  status?: AccountStatus;
  email?: string;
}

const STATUS_DETAILS: Record<
  Exclude<AccountStatus, 'ACTIVE'>,
  {
    title: string;
    description: string;
    icon: typeof Clock;
    badge: string;
  }
> = {
  PENDING: {
    title: 'Account Pending Approval',
    description:
      'Your IPDC membership request is currently awaiting verification by an Admin or Coordinator.',
    icon: Clock,
    badge: 'PENDING REVIEW',
  },
  INACTIVE: {
    title: 'Account Inactive',
    description:
      'Your account is currently marked inactive. Contact your IPDC Coordinator to reactivate access.',
    icon: ShieldAlert,
    badge: 'INACTIVE',
  },
  SUSPENDED: {
    title: 'Account Suspended',
    description:
      'Access to the IPDC portal has been temporarily suspended. Please reach out to club leadership.',
    icon: Ban,
    badge: 'SUSPENDED',
  },
};

export default function AccountStatusPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = authService.getCurrentUser();
  const state = (location.state as LocationState) || {};

  const status = state.status || currentUser?.status || 'PENDING';
  const email = state.email || currentUser?.email;
  const resolvedKey: Exclude<AccountStatus, 'ACTIVE'> =
    status === 'ACTIVE' ? 'PENDING' : status;
  const detail = STATUS_DETAILS[resolvedKey];
  const Icon = detail.icon;

  const handleBackToLogin = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafafa] p-6 text-[#0a0a0a]">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
        <div className="mb-6 flex justify-center">
          <IpdcBrand variant="compact" />
        </div>

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0a0a0a] text-white">
          <Icon className="h-6 w-6" />
        </div>

        <span className="mt-4 inline-block rounded-full border border-[#0a0a0a] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0a0a0a]">
          {detail.badge}
        </span>

        <h1 className="font-display mt-3 text-xl font-bold text-[#0a0a0a]">
          {detail.title}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          {detail.description}
        </p>

        {email && (
          <p className="mt-4 inline-block rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-600">
            Account: <span className="font-semibold text-[#0a0a0a]">{email}</span>
          </p>
        )}

        <div className="mt-6">
          <button
            type="button"
            onClick={handleBackToLogin}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0a0a0a] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Login
          </button>
        </div>
      </div>
    </div>
  );
}
