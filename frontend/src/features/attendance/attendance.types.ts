export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'On Leave';

export type VerificationSource = 'Camera' | 'Manual';

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface AttendanceSession {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  venue: string;
  sessionType: 'General Meet' | 'Sprint Review' | 'Workshop' | 'Hackathon';
  createdBy: string;
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  memberId: string;
  memberName: string;
  usn: string;
  teamName: string;
  status: AttendanceStatus;
  verificationSource: VerificationSource;
  checkInTime: string | null;
  remarks?: string;
}

export interface MemberAttendanceSummary {
  memberId: string;
  memberName: string;
  usn: string;
  teamName: string;
  totalSessions: number;
  presentCount: number;
  lateCount: number;
  absentCount: number;
  onLeaveCount: number;
  attendancePercentage: number;
}

export interface LeaveRequest {
  id: string;
  memberId: string;
  memberName: string;
  usn: string;
  teamName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  submittedAt: string;
  reviewedBy?: string;
}