export type MeetingStatus = 'Scheduled' | 'Completed' | 'Cancelled';

export type ActionItemStatus = 'Pending' | 'In Progress' | 'Completed';

export interface MeetingParticipant {
  memberId: string;
  name: string;
  role: string;
  attended: boolean;
}

export interface ActionItem {
  id: string;
  title: string;
  assigneeName: string;
  dueDate: string; // YYYY-MM-DD
  status: ActionItemStatus;
}

export interface Meeting {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  venue: string;
  status: MeetingStatus;
  organizer: string;
  agenda: string[];
  participants: MeetingParticipant[];
  minutes: string;
  decisions: string[];
  actionItems: ActionItem[];
}