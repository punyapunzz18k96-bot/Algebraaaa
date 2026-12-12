
import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import SidebarNav from '../navigation/SidebarNav';
import HeaderBar from '../navigation/HeaderBar';
import { authService } from '../../services/authService';

export default function MainLayout() {
  const user = authService.getCurrentUser();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Redirect users who are not logged in.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect accounts that are not active.
  if (user.status !== 'ACTIVE') {
    return <Navigate to="/account-status" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#fafafa] text-neutral-950">
      <SidebarNav
        role={user.role}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <HeaderBar
          user={user}
          onToggleSidebar={() => setIsSidebarOpen((previous) => !previous)}
        />

        <main className="flex-1 overflow-y-auto bg-[#fafafa] p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
