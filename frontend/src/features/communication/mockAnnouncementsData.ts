import type { Announcement } from './communication.types';

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-501',
    title: 'Frontend Pull Request Freeze & Integration Window',
    content:
      'All feature branches (frontend-auth-members, frontend-projects-tasks, frontend-club-activities) must pass local tsc --noEmit checks and submit Pull Requests by Sunday 8:00 PM for Member 1 integration.',
    priority: 'Urgent',
    audience: 'Frontend Team',
    authorName: 'Punya K',
    authorRole: 'Frontend Team Leader',
    postedAt: '2026-11-20 19:30',
    pinned: true,
  },
  {
    id: 'ann-502',
    title: 'Mandatory Attendance Check-In Enabled for Sprint Reviews',
    content:
      'Camera verification and manual backup attendance tracking are now active for all scheduled lab sessions. Submit leave requests at least 24 hours in advance.',
    priority: 'Important',
    audience: 'All Members',
    authorName: 'Ananya S',
    authorRole: 'Activity Coordinator',
    postedAt: '2026-11-20 16:15',
    pinned: true,
  },
  {
    id: 'ann-503',
    title: 'REST API Base URL & Auth Token Staging Update',
    content:
      'Staging endpoints for attendance, meetings, and notifications will go live on Monday morning. Keep mock data adapters isolated so endpoint swaps remain clean.',
    priority: 'Normal',
    audience: 'All Members',
    authorName: 'Karthik V',
    authorRole: 'Backend Lead',
    postedAt: '2026-11-19 14:00',
    pinned: false,
  },
];