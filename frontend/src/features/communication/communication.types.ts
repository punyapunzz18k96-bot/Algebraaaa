export type AnnouncementPriority = 'Normal' | 'Important' | 'Urgent';

export type AnnouncementAudience =
  | 'All Members'
  | 'Team Leaders'
  | 'Frontend Team'
  | 'Backend & DB';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: AnnouncementPriority;
  audience: AnnouncementAudience;
  authorName: string;
  authorRole: string;
  postedAt: string; // YYYY-MM-DD HH:mm
  pinned: boolean;
}