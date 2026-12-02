import type { Meeting } from './meetings.types';

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'mtg-301',
    title: 'Frontend Architecture & Component Handoff Sync',
    date: '2026-11-20',
    startTime: '18:00',
    endTime: '19:00',
    venue: 'CS Lab 302',
    status: 'Completed',
    organizer: 'Member 1 (Frontend Lead)',
    agenda: [
      'Confirm final 4-member folder ownership and branch protection rules',
      'Review 60-30-10 Tailwind color palette and semantic status tokens',
      'Finalize mock data contracts ahead of Backend API integration',
    ],
    participants: [
      { memberId: 'mem-01', name: 'Punya K', role: 'Frontend Lead', attended: true },
      { memberId: 'mem-02', name: 'Rishmitha R', role: 'Auth & Dashboard', attended: true },
      { memberId: 'mem-03', name: 'Gokul M', role: 'Projects & Tasks', attended: true },
      { memberId: 'mem-04', name: 'Ananya S', role: 'Attendance & Activities', attended: true },
    ],
    minutes:
      'Team confirmed all local environments are running on Vite + React + TypeScript. Agreed not to modify shared router.tsx or App.tsx directly from feature branches. Member 4 demonstrated the Attendance & Leave module structure.',
    decisions: [
      'Enforce strict slate, indigo, emerald, amber, and rose Tailwind classes across all modules.',
      'Submit feature PRs into main after local tsc --noEmit verification.',
    ],
    actionItems: [
      {
        id: 'act-1',
        title: 'Complete Meetings, Documents, and Notifications UI modules',
        assigneeName: 'Ananya S (Member 4)',
        dueDate: '2026-11-23',
        status: 'In Progress',
      },
      {
        id: 'act-2',
        title: 'Publish central route definitions in router.tsx',
        assigneeName: 'Punya K (Member 1)',
        dueDate: '2026-11-22',
        status: 'Completed',
      },
      {
        id: 'act-3',
        title: 'Finalize Kanban task board filters and daily progress form',
        assigneeName: 'Gokul M (Member 3)',
        dueDate: '2026-11-24',
        status: 'Pending',
      },
    ],
  },
  {
    id: 'mtg-302',
    title: 'Backend API Contract & Database Schema Alignment',
    date: '2026-11-23',
    startTime: '17:30',
    endTime: '18:30',
    venue: 'Seminar Hall A / Google Meet',
    status: 'Scheduled',
    organizer: 'Admin Coordinator',
    agenda: [
      'Verify PostgreSQL column names for attendance_records and leave_requests',
      'Align JWT token storage and role-based route guard payloads',
      'Schedule end-to-end integration testing window',
    ],
    participants: [
      { memberId: 'mem-01', name: 'Punya K', role: 'Frontend Lead', attended: true },
      { memberId: 'mem-04', name: 'Ananya S', role: 'Attendance & Activities', attended: true },
      { memberId: 'mem-05', name: 'Karthik V', role: 'Backend API', attended: true },
      { memberId: 'mem-06', name: 'Sneha D', role: 'Database & Schema', attended: false },
    ],
    minutes: 'Meeting scheduled. Pre-read schema notes shared in club repository.',
    decisions: [
      'Use ISO YYYY-MM-DD date strings across all REST endpoints.',
    ],
    actionItems: [
      {
        id: 'act-4',
        title: 'Share sample JSON payloads for meetings and announcements',
        assigneeName: 'Karthik V (Backend)',
        dueDate: '2026-11-23',
        status: 'Pending',
      },
    ],
  },
];