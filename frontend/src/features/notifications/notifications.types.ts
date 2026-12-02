export type NotificationCategory =
  | 'Attendance'
  | 'Leave'
  | 'Meeting'
  | 'Document'
  | 'Announcement';

export interface ClubNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  createdAt: string;
  isRead: boolean;
  actionLink?: string;
}