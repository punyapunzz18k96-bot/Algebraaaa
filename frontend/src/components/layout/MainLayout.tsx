import { useEffect, useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import HeaderBar from '../navigation/HeaderBar';
import PageShowcase from '../navigation/PageShowcase';
import { useSession } from '../../features/auth/hooks/useSession';
import { authService } from '../../services/authService';

/** How often user activity refreshes the idle timer (ms). */
const ACTIVITY_THROTTLE_MS = 60_000;

export default function MainLayout() {
  const session = useSession();
  const user = session?.user ?? null;
  const location = useLocation();
  const [showcaseOpen, setShowcaseOpen] = useState(false);

  // Open the cylindrical showcase automatically right after signing in.
  useEffect(() => {
    const state = location.state as { openShowcase?: boolean } | null;
    if (state?.openShowcase && user) {
      setShowcaseOpen(true);
    }
  }, [location.state, user]);

  // Keep the idle timer alive while the user is actually interacting. The
  // session watcher clears the session once the idle timeout is exceeded.
  useEffect(() => {
    if (!user) return;
    let lastTouched = Date.now();
    const onActivity = () => {
      const now = Date.now();
      if (now - lastTouched < ACTIVITY_THROTTLE_MS) return;
      lastTouched = now;
      authService.touchActivity();
    };
    const events: Array<keyof WindowEventMap> = [
      'mousedown',
      'keydown',
      'touchstart',
      'scroll',
    ];
    events.forEach((event) =>
      window.addEventListener(event, onActivity, { passive: true })
    );
    return () => {
      events.forEach((event) => window.removeEventListener(event, onActivity));
    };
  }, [user]);

  // Redirect users who are not logged in (this also reacts to idle expiry).
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect accounts that are not active.
  if (user.status !== 'ACTIVE') {
    return <Navigate to="/account-status" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#fafafa] text-neutral-950">
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <HeaderBar
          user={user}
          showcaseOpen={showcaseOpen}
          onToggleShowcase={() => setShowcaseOpen((open) => !open)}
        />

        <main className="flex-1 overflow-y-auto bg-[#fafafa] p-4 lg:p-6">
          <Outlet />
        </main>
      </div>

      {showcaseOpen && (
        <PageShowcase role={user.role} onClose={() => setShowcaseOpen(false)} />
      )}
    </div>
  );
}
