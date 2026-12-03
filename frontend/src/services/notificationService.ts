import type { ClubNotification } from '../features/notifications/notifications.types';

const INITIAL_NOTIFICATIONS: ClubNotification[] = [
  {
    id: 'ntf-601',
    title: 'New Leave Request Pending Approval',
    message: 'Gokul M submitted a leave request for Nov 24 – Nov 25.',
    category: 'Leave',
    createdAt: '10 mins ago',
    isRead: false,
    actionLink: '/attendance',
  },
  {
    id: 'ntf-602',
    title: 'Action Item Assigned',
    message:
      'You were assigned "Complete Meetings, Documents, and Notifications UI modules".',
    category: 'Meeting',
    createdAt: '1 hour ago',
    isRead: false,
    actionLink: '/meetings',
  },
  {
    id: 'ntf-603',
    title: 'Document Updated to v2.1',
    message:
      'Punya K uploaded a new version of Frontend_Team_Allocation_Final.pdf.',
    category: 'Document',
    createdAt: '3 hours ago',
    isRead: true,
    actionLink: '/documents',
  },
  {
    id: 'ntf-604',
    title: 'Urgent Announcement Posted',
    message: 'Frontend Pull Request Freeze & Integration Window announced.',
    category: 'Announcement',
    createdAt: 'Yesterday',
    isRead: true,
    actionLink: '/announcements',
  },
];

export const notificationService = {
  async getNotifications(): Promise<ClubNotification[]> {
    return Promise.resolve([...INITIAL_NOTIFICATIONS]);
  },

  async markAsRead(id: string): Promise<string> {
    return Promise.resolve(id);
  },

  async markAllAsRead(): Promise<boolean> {
    return Promise.resolve(true);
  },
};