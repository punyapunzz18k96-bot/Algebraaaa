import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  Plus,
  Search,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import type {
  AttendanceRecord,
  AttendanceSession,
  AttendanceStatus,
  LeaveRequest,
  LeaveStatus,
  MemberAttendanceSummary,
} from './attendance.types';
import {
  MOCK_ATTENDANCE_RECORDS,
  MOCK_LEAVE_REQUESTS,
  MOCK_SESSIONS,
} from './mockAttendanceData';

type ActiveTab = 'sessions' | 'history' | 'leaves';

const STATUS_BADGE_STYLES: Record<AttendanceStatus, string> = {
  Present: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
  Late: 'bg-neutral-200 text-[#0a0a0a] border-neutral-300',
  Absent: 'bg-white text-[#0a0a0a] border-2 border-[#0a0a0a] font-bold',
  'On Leave': 'bg-neutral-100 text-neutral-700 border-neutral-300',
};

const LEAVE_BADGE_STYLES: Record<LeaveStatus, string> = {
  Approved: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
  Pending: 'bg-neutral-200 text-[#0a0a0a] border-neutral-300',
  Rejected: 'bg-white text-[#0a0a0a] border-2 border-[#0a0a0a] font-bold',
};

export const AttendancePage: React.FC = () => {
  const { user, hasRole } = useAuth();
  const isClubWide = hasRole(['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR']);
  const isTeamScoped = hasRole(['PROJECT_MANAGER', 'TEAM_LEADER']);
  const isAdmin = isClubWide || isTeamScoped;

  const [activeTab, setActiveTab] = useState<ActiveTab>('sessions');

  // State
  const [sessions, setSessions] = useState<AttendanceSession[]>(MOCK_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    MOCK_SESSIONS[0].id
  );
  const [records, setRecords] = useState<AttendanceRecord[]>(
    MOCK_ATTENDANCE_RECORDS
  );
  const [leaveRequests, setLeaveRequests] =
    useState<LeaveRequest[]>(MOCK_LEAVE_REQUESTS);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AttendanceStatus>(
    'ALL'
  );

  // Create Session Modal State
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDate, setSessionDate] = useState('2026-11-22');
  const [sessionStartTime, setSessionStartTime] = useState('17:00');
  const [sessionEndTime, setSessionEndTime] = useState('18:30');
  const [sessionVenue, setSessionVenue] = useState('');
  const [sessionType, setSessionType] =
    useState<AttendanceSession['sessionType']>('Sprint Review');
  const [sessionFormError, setSessionFormError] = useState('');

  // Leave Request Form State
  const [leaveStartDate, setLeaveStartDate] = useState('');
  const [leaveEndDate, setLeaveEndDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveFormMessage, setLeaveFormMessage] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const isOwnEntry = React.useCallback(
    (entryUsn?: string, entryName?: string) => {
      if (!user) return false;
      if (entryUsn && user.usn) {
        return entryUsn.toLowerCase() === user.usn.toLowerCase();
      }
      if (entryName && user.full_name) {
        return entryName
          .toLowerCase()
          .includes(user.full_name.toLowerCase());
      }
      return false;
    },
    [user]
  );

  // Scope records and leaves by role: club-wide sees everything, managers see
  // their own team only, and members see only their own entries.
  const visibleRecords = useMemo(() => {
    if (isClubWide) return records;
    if (isTeamScoped) {
      const team = user?.team_name;
      if (!team) return [];
      return records.filter((rec) => rec.teamName === team);
    }
    return records.filter((rec) => isOwnEntry(rec.usn, rec.memberName));
  }, [records, isClubWide, isTeamScoped, user?.team_name, isOwnEntry]);

  const visibleLeaveRequests = useMemo(() => {
    if (isClubWide) return leaveRequests;
    if (isTeamScoped) {
      const team = user?.team_name;
      if (!team) return [];
      return leaveRequests.filter((lv) => lv.teamName === team);
    }
    return leaveRequests.filter((lv) => isOwnEntry(lv.usn, lv.memberName));
  }, [leaveRequests, isClubWide, isTeamScoped, user?.team_name, isOwnEntry]);

  const selectedSession = useMemo(
    () => sessions.find((s) => s.id === selectedSessionId) || sessions[0],
    [sessions, selectedSessionId]
  );

  const currentSessionRecords = useMemo(() => {
    return visibleRecords.filter((rec) => {
      if (rec.sessionId !== selectedSessionId) return false;
      const matchesSearch =
        rec.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.usn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.teamName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === 'ALL' || rec.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [visibleRecords, selectedSessionId, searchQuery, statusFilter]);

  // Session KPI counts (scoped to visible records)
  const sessionStats = useMemo(() => {
    const allForSession = visibleRecords.filter(
      (r) => r.sessionId === selectedSessionId
    );
    return {
      total: allForSession.length,
      present: allForSession.filter((r) => r.status === 'Present').length,
      late: allForSession.filter((r) => r.status === 'Late').length,
      absent: allForSession.filter((r) => r.status === 'Absent').length,
      onLeave: allForSession.filter((r) => r.status === 'On Leave').length,
    };
  }, [visibleRecords, selectedSessionId]);

  // Member-wise attendance percentage summary (scoped to visible records)
  const memberSummaries = useMemo<MemberAttendanceSummary[]>(() => {
    const map = new Map<string, MemberAttendanceSummary>();

    visibleRecords.forEach((rec) => {
      const existing = map.get(rec.memberId) || {
        memberId: rec.memberId,
        memberName: rec.memberName,
        usn: rec.usn,
        teamName: rec.teamName,
        totalSessions: 0,
        presentCount: 0,
        lateCount: 0,
        absentCount: 0,
        onLeaveCount: 0,
        attendancePercentage: 0,
      };

      existing.totalSessions += 1;
      if (rec.status === 'Present') existing.presentCount += 1;
      if (rec.status === 'Late') existing.lateCount += 1;
      if (rec.status === 'Absent') existing.absentCount += 1;
      if (rec.status === 'On Leave') existing.onLeaveCount += 1;

      const attended = existing.presentCount + existing.lateCount;
      existing.attendancePercentage = Math.round(
        (attended / existing.totalSessions) * 100
      );

      map.set(rec.memberId, existing);
    });

    return Array.from(map.values());
  }, [visibleRecords]);

  // Handlers
  const handleStatusChange = (
    recordId: string,
    newStatus: AttendanceStatus
  ) => {
    if (!isAdmin) return;
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === recordId
          ? {
              ...rec,
              status: newStatus,
              verificationSource: 'Manual',
              checkInTime:
                newStatus === 'Present' || newStatus === 'Late'
                  ? rec.checkInTime ||
                    new Date().toTimeString().slice(0, 5)
                  : null,
            }
          : rec
      )
    );
  };

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!sessionTitle.trim() || !sessionVenue.trim() || !sessionDate) {
      setSessionFormError('Please fill in session title, date, and venue.');
      return;
    }

    const newSessionId = `sess-${Date.now()}`;
    const newSession: AttendanceSession = {
      id: newSessionId,
      title: sessionTitle.trim(),
      date: sessionDate,
      startTime: sessionStartTime,
      endTime: sessionEndTime,
      venue: sessionVenue.trim(),
      sessionType,
      createdBy: user?.full_name || 'Coordinator',
    };

    const uniqueMembers = Array.from(
      new Map(records.map((r) => [r.memberId, r])).values()
    );
    const seededRecords: AttendanceRecord[] = uniqueMembers.map((m, idx) => ({
      id: `rec-${Date.now()}-${idx}`,
      sessionId: newSessionId,
      memberId: m.memberId,
      memberName: m.memberName,
      usn: m.usn,
      teamName: m.teamName,
      status: 'Present',
      verificationSource: 'Manual',
      checkInTime: sessionStartTime,
    }));

    setSessions((prev) => [newSession, ...prev]);
    setRecords((prev) => [...seededRecords, ...prev]);
    setSelectedSessionId(newSessionId);
    setSessionTitle('');
    setSessionVenue('');
    setSessionFormError('');
    setIsSessionModalOpen(false);
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveStartDate || !leaveEndDate || !leaveReason.trim()) {
      setLeaveFormMessage({
        type: 'error',
        text: 'Start date, end date, and reason are required.',
      });
      return;
    }
    if (leaveEndDate < leaveStartDate) {
      setLeaveFormMessage({
        type: 'error',
        text: 'End date cannot be earlier than start date.',
      });
      return;
    }

    const newLeave: LeaveRequest = {
      id: `lv-${Date.now()}`,
      memberId: user?.user_id || 'mem-current',
      memberName: user?.full_name || 'Club Member',
      usn: user?.usn || 'N/A',
      teamName: user?.team_name || user?.section || 'Club Member',
      startDate: leaveStartDate,
      endDate: leaveEndDate,
      reason: leaveReason.trim(),
      status: 'Pending',
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    setLeaveRequests((prev) => [newLeave, ...prev]);
    setLeaveStartDate('');
    setLeaveEndDate('');
    setLeaveReason('');
    setLeaveFormMessage({
      type: 'success',
      text: 'Leave request submitted for coordinator review.',
    });
  };

  const handleLeaveDecision = (leaveId: string, decision: LeaveStatus) => {
    if (!isAdmin) return;
    setLeaveRequests((prev) =>
      prev.map((lv) =>
        lv.id === leaveId
          ? {
              ...lv,
              status: decision,
              reviewedBy: user?.full_name || 'Coordinator',
            }
          : lv
      )
    );
  };

  const pendingLeavesCount = visibleLeaveRequests.filter(
    (l) => l.status === 'Pending'
  ).length;

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 text-[#0a0a0a]">
      {/* Page Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0a0a0a]">
            {isAdmin ? 'Attendance & Leave Management' : 'My Attendance & Leave'}
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {isAdmin
              ? 'Track session check-ins, backend camera/manual verification, and member leave approvals.'
              : 'View your personal session attendance history and manage your leave requests.'}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsSessionModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
          >
            <Plus className="h-4 w-4" />
            New Attendance Session
          </button>
        )}
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-neutral-200 pb-3">
        <button
          onClick={() => setActiveTab('sessions')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'sessions'
              ? 'bg-[#0a0a0a] text-white shadow-sm'
              : 'bg-white text-neutral-600 border border-neutral-200 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
          }`}
        >
          <UserCheck className="h-4 w-4" />
          Session Attendance
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'history'
              ? 'bg-[#0a0a0a] text-white shadow-sm'
              : 'bg-white text-neutral-600 border border-neutral-200 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
          }`}
        >
          <Users className="h-4 w-4" />
          {isAdmin ? 'Member History & Summary' : 'My Attendance Summary'}
        </button>

        <button
          onClick={() => setActiveTab('leaves')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'leaves'
              ? 'bg-[#0a0a0a] text-white shadow-sm'
              : 'bg-white text-neutral-600 border border-neutral-200 hover:border-[#0a0a0a] hover:text-[#0a0a0a]'
          }`}
        >
          <FileCheck2 className="h-4 w-4" />
          {isAdmin ? 'Leave Requests & Approvals' : 'My Leave Requests'}
          {pendingLeavesCount > 0 && (
            <span
              className={`ml-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                activeTab === 'leaves'
                  ? 'bg-white text-[#0a0a0a]'
                  : 'bg-[#0a0a0a] text-white'
              }`}
            >
              {pendingLeavesCount}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: SESSION ATTENDANCE */}
      {activeTab === 'sessions' && (
        <div className="space-y-6">
          {/* Session Selector & Details Card */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="flex-1">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Select Club Session
                </label>
                <select
                  value={selectedSessionId}
                  onChange={(e) => setSelectedSessionId(e.target.value)}
                  className="w-full max-w-xl rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm font-medium text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                >
                  {sessions.map((sess) => (
                    <option key={sess.id} value={sess.id}>
                      {sess.date} — {sess.title} ({sess.sessionType})
                    </option>
                  ))}
                </select>
              </div>

              {selectedSession && (
                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-neutral-600" />
                    <span>{selectedSession.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-neutral-600" />
                    <span>
                      {selectedSession.startTime} – {selectedSession.endTime}
                    </span>
                  </div>
                  <span className="rounded-md bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 border border-neutral-200">
                    {selectedSession.venue}
                  </span>
                </div>
              )}
            </div>

            {/* Session KPI Strip (Admin only) */}
            {isAdmin && (
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-neutral-100 pt-4 sm:grid-cols-5">
                <div className="rounded-lg bg-neutral-50 p-3 border border-neutral-200/70">
                  <p className="text-xs text-neutral-500">Total Roster</p>
                  <p className="mt-1 text-xl font-bold text-neutral-900">
                    {sessionStats.total}
                  </p>
                </div>
                <div className="rounded-lg bg-neutral-50/60 p-3 border border-neutral-200/70">
                  <p className="text-xs text-neutral-700">Present</p>
                  <p className="mt-1 text-xl font-bold text-neutral-700">
                    {sessionStats.present}
                  </p>
                </div>
                <div className="rounded-lg bg-neutral-50/60 p-3 border border-neutral-200/70">
                  <p className="text-xs text-neutral-700">Late</p>
                  <p className="mt-1 text-xl font-bold text-neutral-700">
                    {sessionStats.late}
                  </p>
                </div>
                <div className="rounded-lg bg-neutral-50/60 p-3 border border-neutral-200/70">
                  <p className="text-xs text-neutral-700">Absent</p>
                  <p className="mt-1 text-xl font-bold text-neutral-700">
                    {sessionStats.absent}
                  </p>
                </div>
                <div className="rounded-lg bg-neutral-50/60 p-3 border border-neutral-200/70">
                  <p className="text-xs text-neutral-700">On Leave</p>
                  <p className="mt-1 text-xl font-bold text-neutral-700">
                    {sessionStats.onLeave}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Search & Status Filter Toolbar (Admin only) */}
          {isAdmin && (
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search member, USN, or team..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm text-neutral-800 placeholder-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  ['ALL', 'Present', 'Late', 'Absent', 'On Leave'] as const
                ).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      statusFilter === status
                        ? 'bg-neutral-900 text-white'
                        : 'bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100'
                    }`}
                  >
                    {status === 'ALL' ? 'All Members' : status}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Attendance Roster Table */}
          <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  <tr>
                    <th className="px-5 py-3.5">Member</th>
                    <th className="px-5 py-3.5">Team</th>
                    <th className="px-5 py-3.5">Verification</th>
                    <th className="px-5 py-3.5">Check-In</th>
                    <th className="px-5 py-3.5">Current Status</th>
                    {isAdmin && (
                      <th className="px-5 py-3.5">Manual Override</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {currentSessionRecords.length === 0 ? (
                    <tr>
                      <td
                        colSpan={isAdmin ? 6 : 5}
                        className="px-5 py-10 text-center text-sm text-neutral-500"
                      >
                        No attendance records found for this session.
                      </td>
                    </tr>
                  ) : (
                    currentSessionRecords.map((rec) => (
                      <tr
                        key={rec.id}
                        className="transition hover:bg-neutral-50/80"
                      >
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-neutral-900">
                            {rec.memberName}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {rec.usn}
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-neutral-600">
                          {rec.teamName}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium ${
                              rec.verificationSource === 'Camera'
                                ? 'border-neutral-200 bg-neutral-50 text-neutral-700'
                                : 'border-neutral-200 bg-neutral-100 text-neutral-600'
                            }`}
                          >
                            {rec.verificationSource === 'Camera' ? (
                              <Camera className="h-3.5 w-3.5" />
                            ) : (
                              <UserCheck className="h-3.5 w-3.5" />
                            )}
                            {rec.verificationSource}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-neutral-600">
                          {rec.checkInTime || '—'}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                              STATUS_BADGE_STYLES[rec.status]
                            }`}
                          >
                            {rec.status}
                          </span>
                        </td>
                        {isAdmin && (
                          <td className="px-5 py-3.5">
                            <div className="flex flex-wrap gap-1">
                              {(
                                [
                                  'Present',
                                  'Late',
                                  'Absent',
                                  'On Leave',
                                ] as AttendanceStatus[]
                              ).map((st) => (
                                <button
                                  key={st}
                                  onClick={() => handleStatusChange(rec.id, st)}
                                  className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                                    rec.status === st
                                      ? 'bg-[#0a0a0a] text-white'
                                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-[#0a0a0a]'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MEMBER HISTORY & PERCENTAGE SUMMARY */}
      {activeTab === 'history' && (
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
          <div className="border-b border-neutral-200 px-5 py-4">
            <h2 className="text-base font-semibold text-neutral-900">
              {isAdmin
                ? 'Member Attendance Percentage Summary'
                : 'My Attendance Percentage Summary'}
            </h2>
            <p className="text-xs text-neutral-500">
              Calculated across all recorded club sessions (Present + Late
              counted toward attendance).
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="px-5 py-3.5">Member</th>
                  <th className="px-5 py-3.5">Team</th>
                  <th className="px-5 py-3.5 text-center">Present</th>
                  <th className="px-5 py-3.5 text-center">Late</th>
                  <th className="px-5 py-3.5 text-center">Absent</th>
                  <th className="px-5 py-3.5 text-center">On Leave</th>
                  <th className="px-5 py-3.5">Attendance %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {memberSummaries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-10 text-center text-sm text-neutral-500"
                    >
                      No attendance summary records available yet.
                    </td>
                  </tr>
                ) : (
                  memberSummaries.map((m) => (
                    <tr key={m.memberId} className="hover:bg-neutral-50/80">
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-neutral-900">
                          {m.memberName}
                        </div>
                        <div className="text-xs text-neutral-500">{m.usn}</div>
                      </td>
                      <td className="px-5 py-3.5 text-neutral-600">
                        {m.teamName}
                      </td>
                      <td className="px-5 py-3.5 text-center font-medium text-neutral-700">
                        {m.presentCount}
                      </td>
                      <td className="px-5 py-3.5 text-center font-medium text-neutral-700">
                        {m.lateCount}
                      </td>
                      <td className="px-5 py-3.5 text-center font-medium text-neutral-700">
                        {m.absentCount}
                      </td>
                      <td className="px-5 py-3.5 text-center font-medium text-neutral-700">
                        {m.onLeaveCount}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-28 overflow-hidden rounded-full bg-neutral-200">
                            <div
                              className={`h-full rounded-full ${
                                m.attendancePercentage >= 75
                                  ? 'bg-[#0a0a0a]'
                                  : m.attendancePercentage >= 50
                                    ? 'bg-neutral-600'
                                    : 'bg-neutral-400'
                              }`}
                              style={{ width: `${m.attendancePercentage}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-neutral-800">
                            {m.attendancePercentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: LEAVE REQUESTS & COORDINATOR APPROVALS */}
      {activeTab === 'leaves' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Submit Leave Form */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm lg:col-span-1">
            <h2 className="text-base font-semibold text-neutral-900">
              Submit Leave Request
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Notify coordinators ahead of scheduled sessions.
            </p>

            <form onSubmit={handleLeaveSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Start Date
                </label>
                <input
                  type="date"
                  value={leaveStartDate}
                  onChange={(e) => setLeaveStartDate(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  End Date
                </label>
                <input
                  type="date"
                  value={leaveEndDate}
                  onChange={(e) => setLeaveEndDate(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Reason for Leave
                </label>
                <textarea
                  rows={3}
                  placeholder="Provide session conflict, medical, or academic reason..."
                  value={leaveReason}
                  onChange={(e) => setLeaveReason(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>

              {leaveFormMessage && (
                <div
                  className={`rounded-lg border p-3 text-xs font-medium ${
                    leaveFormMessage.type === 'error'
                      ? 'border-neutral-200 bg-neutral-50 text-neutral-700'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700'
                  }`}
                >
                  {leaveFormMessage.text}
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-[#0a0a0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
              >
                Submit Request
              </button>
            </form>
          </div>

          {/* Coordinator Approval & Tracking Queue */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm lg:col-span-2">
            <h2 className="text-base font-semibold text-neutral-900">
              {isAdmin
                ? 'Leave Requests & Approval Queue'
                : 'My Leave Request History'}
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              {isAdmin
                ? 'Review pending leave applications or track request status.'
                : 'Track approval status for your submitted leave applications.'}
            </p>

            <div className="mt-4 space-y-3">
              {visibleLeaveRequests.length === 0 ? (
                <p className="rounded-xl border border-dashed border-neutral-200 p-6 text-center text-sm text-neutral-500">
                  No leave requests submitted yet.
                </p>
              ) : (
                visibleLeaveRequests.map((lv) => (
                  <div
                    key={lv.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50/60 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-neutral-900">
                          {lv.memberName}
                        </span>
                        <span className="text-xs text-neutral-500">
                          ({lv.usn} • {lv.teamName})
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            LEAVE_BADGE_STYLES[lv.status]
                          }`}
                        >
                          {lv.status}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-neutral-700">
                        {lv.startDate} to {lv.endDate}
                      </p>
                      <p className="text-sm text-neutral-600">{lv.reason}</p>
                      {lv.reviewedBy && (
                        <p className="text-xs text-neutral-400">
                          Reviewed by {lv.reviewedBy}
                        </p>
                      )}
                    </div>

                    {isAdmin && lv.status === 'Pending' && (
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          onClick={() => handleLeaveDecision(lv.id, 'Approved')}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0a0a0a] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleLeaveDecision(lv.id, 'Rejected')}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#0a0a0a] bg-white px-3 py-1.5 text-xs font-semibold text-[#0a0a0a] transition hover:bg-neutral-100"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* CREATE SESSION MODAL (Admin only) */}
      {isAdmin && isSessionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-lg font-semibold text-neutral-900">
                Create Attendance Session
              </h3>
              <button
                onClick={() => setIsSessionModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Session Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Sprint 2 Demo & Code Review"
                  value={sessionTitle}
                  onChange={(e) => setSessionTitle(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Date
                  </label>
                  <input
                    type="date"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Session Type
                  </label>
                  <select
                    value={sessionType}
                    onChange={(e) =>
                      setSessionType(
                        e.target.value as AttendanceSession['sessionType']
                      )
                    }
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                  >
                    <option value="Sprint Review">Sprint Review</option>
                    <option value="General Meet">General Meet</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Hackathon">Hackathon</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={sessionStartTime}
                    onChange={(e) => setSessionStartTime(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={sessionEndTime}
                    onChange={(e) => setSessionEndTime(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Venue / Location
                </label>
                <input
                  type="text"
                  placeholder="e.g., CS Lab 302 or Google Meet"
                  value={sessionVenue}
                  onChange={(e) => setSessionVenue(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
                />
              </div>

              {sessionFormError && (
                <p className="rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 text-xs text-neutral-700">
                  {sessionFormError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSessionModalOpen(false)}
                  className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  Create Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendancePage;