import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import RoleGuard from '../components/navigation/RoleGuard';
import NotFoundPage from '../features/auth/pages/NotFoundPage';
import LoginPage from '../features/auth/pages/LoginPage';
import RegisterPage from '../features/auth/pages/RegisterPage';
import AccountStatusPage from '../features/auth/pages/AccountStatusPage';
import AccessDeniedPage from '../features/auth/pages/AccessDeniedPage';
import AnalyticsPage from '../features/analytics/AnalyticsPage';
import AttendancePage from '../features/attendance/AttendancePage';
import AnnouncementsPage from '../features/communication/AnnouncementPage';
import DocumentsPage from '../features/documents/DocumentsPage';
import MeetingsPage from '../features/meetings/MeetingsPage';
import NotificationsPage from '../features/notifications/NotificationsPage';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import MemberDirectoryPage from '../features/members/pages/MemberDirectoryPage';
import MemberProfilePage from '../features/members/pages/MemberProfilePage';
import { TasksPage } from '../modules/tasks';
import type { UserRole } from '../types';

const ALL_ROLES: UserRole[] = [
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
  'PROJECT_MANAGER',
  'TEAM_LEADER',
  'MEMBER',
];

/** Only club leadership can browse the full member directory. */
const MANAGEMENT_ROLES: UserRole[] = ['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR'];

const Placeholder = ({ title, owner }: { title: string; owner: string }) => (
  <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
      IPDC • Depth Creates Advantage
    </p>
    <h2 className="font-display mt-1 text-xl font-bold text-[#0a0a0a]">{title}</h2>
    <p className="mt-1 text-sm text-neutral-500">Assigned Module — {owner}</p>
  </div>
);

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth pages — outside MainLayout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/account-status" element={<AccountStatusPage />} />

        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <DashboardPage />
              </RoleGuard>
            }
          />
          <Route
            path="/projects"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <Placeholder title="Project Management" owner="Member 1" />
              </RoleGuard>
            }
          />
          <Route
            path="/teams"
            element={
              <RoleGuard allowedRoles={MANAGEMENT_ROLES}>
                <MemberDirectoryPage />
              </RoleGuard>
            }
          />
          <Route
            path="/tasks"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <TasksPage />
              </RoleGuard>
            }
          />
          <Route
            path="/attendance"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <AttendancePage />
              </RoleGuard>
            }
          />
          <Route
            path="/meetings"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <MeetingsPage />
              </RoleGuard>
            }
          />
          <Route
            path="/documents"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <DocumentsPage />
              </RoleGuard>
            }
          />
          <Route
            path="/analytics"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <AnalyticsPage />
              </RoleGuard>
            }
          />
          <Route
            path="/announcements"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <AnnouncementsPage />
              </RoleGuard>
            }
          />
          <Route
            path="/notifications"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <NotificationsPage />
              </RoleGuard>
            }
          />
          <Route
            path="/profile"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <MemberProfilePage />
              </RoleGuard>
            }
          />
          <Route
            path="/profile/:memberId"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <MemberProfilePage />
              </RoleGuard>
            }
          />
          <Route
            path="/access-denied"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <AccessDeniedPage />
              </RoleGuard>
            }
          />
          <Route
            path="*"
            element={
              <RoleGuard allowedRoles={ALL_ROLES}>
                <NotFoundPage />
              </RoleGuard>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
