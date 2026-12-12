import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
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
          <Route path="/" element={<DashboardPage />} />
          <Route
            path="/projects"
            element={<Placeholder title="Project Management" owner="Member 1" />}
          />
          <Route path="/teams" element={<MemberDirectoryPage />} />
          <Route
            path="/tasks"
            element={<Placeholder title="Tasks & Progress Tracking" owner="Member 3" />}
          />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/meetings" element={<MeetingsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<MemberProfilePage />} />
          <Route path="/profile/:memberId" element={<MemberProfilePage />} />
          <Route path="/access-denied" element={<AccessDeniedPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
