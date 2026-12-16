import type {
  NewComment,
  NewProgressUpdate,
  ProgressUpdate,
  TaskComment,
  TaskDraft,
  TaskRecord,
  TasksApi,
} from '../types';
import { findMockMemberByName } from '../auth/mockSession';
import { clampPercent, hoursAgo, localDate } from '../utils/taskHelpers';

/**
 * DEMO DATA ONLY.
 * This in-memory repository is intentionally isolated from the real backend.
 * The Tasks module uses demo data by default. Set VITE_USE_REAL_API=true to
 * switch to the HTTP implementation without changing UI code.
 */

const wait = (ms = 220) => new Promise<void>((resolve) => setTimeout(resolve, ms));

let sequence = 0;
const nextId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${(sequence++).toString(36)}`;

const comment = (
  id: string,
  taskId: string,
  author: string,
  body: string,
  ago: number,
): TaskComment => ({
  comment_id: id,
  task_id: taskId,
  author,
  body,
  created_at: hoursAgo(ago),
});

const update = (
  id: string,
  taskId: string,
  completion_percent: number,
  note: string,
  ago: number,
  createdByName = 'Aisha Khan',
): ProgressUpdate => {
  const author = findMockMemberByName(createdByName);
  return {
    update_id: id,
    task_id: taskId,
    note,
    completion_percent,
    created_by: author?.name ?? createdByName,
    created_by_member_id: author?.id ?? 'member-2',
    team_id: author?.team_id ?? 'team-web',
    created_at: hoursAgo(ago),
  };
};

const tasks: TaskRecord[] = [
  {
    task_id: 'task-101',
    project_id: 'project-web',
    project_title: 'Club Website Revamp',
    team_id: 'team-web',
    team_name: 'Web Team',
    title: 'Design club landing page',
    description: 'Finalize hero section, club highlights and call-to-action layout.',
    assigned_to: 'member-2',
    assignee_name: 'Aisha Khan',
    status: 'in_progress',
    priority: 'high',
    due_date: localDate(5),
    completion_percent: 65,
    created_at: hoursAgo(240),
    updated_at: hoursAgo(4),
    comments: [
      comment('comment-1', 'task-101', 'Rohan Patel', 'Can we reuse the existing club logo assets?', 26),
      comment('comment-2', 'task-101', 'Aisha Khan', 'Yes, I will pull them from the shared folder.', 20),
    ],
    progress_updates: [
      update('progress-1', 'task-101', 20, 'Collected reference designs and brand colors.', 120),
      update('progress-2', 'task-101', 45, 'Completed wireframes for desktop and mobile.', 72),
      update('progress-3', 'task-101', 65, 'Hero section and highlights are now styled.', 4),
    ],
  },
  {
    task_id: 'task-102',
    project_id: 'project-web',
    project_title: 'Club Website Revamp',
    team_id: 'team-web',
    team_name: 'Web Team',
    title: 'Set up event registration form',
    description: 'Connect the registration form to the validation rules and confirmation state.',
    assigned_to: 'member-3',
    assignee_name: 'Rohan Patel',
    status: 'pending',
    priority: 'urgent',
    due_date: localDate(2),
    completion_percent: 20,
    created_at: hoursAgo(180),
    updated_at: hoursAgo(30),
    comments: [],
    progress_updates: [
      update('progress-4', 'task-102', 20, 'Drafted form fields and required rules.', 30, 'Rohan Patel'),
    ],
  },
  {
    task_id: 'task-103',
    project_id: 'project-web',
    project_title: 'Club Website Revamp',
    team_id: 'team-web',
    team_name: 'Web Team',
    title: 'Fix broken navigation links',
    description: 'Several sidebar links point to old routes after the app shell refactor.',
    assigned_to: 'member-2',
    assignee_name: 'Aisha Khan',
    status: 'overdue',
    priority: 'high',
    due_date: localDate(-3),
    completion_percent: 40,
    created_at: hoursAgo(300),
    updated_at: hoursAgo(50),
    comments: [
      comment('comment-3', 'task-103', 'Priya Nair', 'The Documents route is still pointing to the old path.', 48),
    ],
    progress_updates: [
      update('progress-5', 'task-103', 15, 'Identified all broken links.', 160),
      update('progress-6', 'task-103', 40, 'Fixed Projects and Teams links.', 50),
    ],
  },
  {
    task_id: 'task-104',
    project_id: 'project-outreach',
    project_title: 'Outreach Drive',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
    title: 'Prepare workshop slides',
    description: 'Create the intro deck for the first-year onboarding workshop.',
    assigned_to: 'member-4',
    assignee_name: 'Meera Sharma',
    status: 'blocked',
    priority: 'medium',
    due_date: localDate(7),
    completion_percent: 30,
    created_at: hoursAgo(210),
    updated_at: hoursAgo(18),
    comments: [
      comment('comment-4', 'task-104', 'Meera Sharma', 'Waiting on the final club mission statement.', 18),
    ],
    progress_updates: [
      update('progress-7', 'task-104', 30, 'Outlined the slide structure.', 42, 'Meera Sharma'),
    ],
  },
  {
    task_id: 'task-105',
    project_id: 'project-outreach',
    project_title: 'Outreach Drive',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
    title: 'Coordinate volunteer roster',
    description: 'Confirm volunteer shifts for the campus orientation booth.',
    assigned_to: 'member-5',
    assignee_name: 'Daniel Lee',
    status: 'completed',
    priority: 'low',
    due_date: localDate(-1),
    completion_percent: 100,
    created_at: hoursAgo(320),
    updated_at: hoursAgo(12),
    comments: [],
    progress_updates: [
      update('progress-8', 'task-105', 25, 'Shared the sign-up sheet.', 200, 'Daniel Lee'),
      update('progress-9', 'task-105', 60, 'Confirmed morning shift volunteers.', 90, 'Daniel Lee'),
      update('progress-10', 'task-105', 85, 'Confirmed afternoon shift volunteers.', 40, 'Daniel Lee'),
      update('progress-11', 'task-105', 100, 'Roster published to the team channel.', 12, 'Daniel Lee'),
    ],
  },
  {
    task_id: 'task-106',
    project_id: 'project-outreach',
    project_title: 'Outreach Drive',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
    title: 'Draft sponsor outreach email',
    description: 'Write a short pitch template for local businesses.',
    assigned_to: 'member-4',
    assignee_name: 'Meera Sharma',
    status: 'in_progress',
    priority: 'low',
    due_date: localDate(10),
    completion_percent: 50,
    created_at: hoursAgo(150),
    updated_at: hoursAgo(28),
    comments: [],
    progress_updates: [
      update('progress-12', 'task-106', 25, 'Collected previous sponsor emails.', 96, 'Meera Sharma'),
      update('progress-13', 'task-106', 50, 'First draft is ready for review.', 28, 'Meera Sharma'),
    ],
  },
  {
    task_id: 'task-107',
    project_id: 'project-dashboard',
    project_title: 'Analytics Dashboard',
    team_id: 'team-dashboard',
    team_name: 'Analytics Team',
    title: 'Audit accessibility of dashboard',
    description: 'Check color contrast, focus states and keyboard navigation.',
    assigned_to: 'member-6',
    assignee_name: 'Priya Nair',
    status: 'pending',
    priority: 'medium',
    due_date: localDate(14),
    completion_percent: 0,
    created_at: hoursAgo(120),
    updated_at: hoursAgo(120),
    comments: [],
    progress_updates: [],
  },
  {
    task_id: 'task-108',
    project_id: 'project-dashboard',
    project_title: 'Analytics Dashboard',
    team_id: 'team-dashboard',
    team_name: 'Analytics Team',
    title: 'Build attendance export flow',
    description: 'Allow coordinators to export monthly attendance as CSV.',
    assigned_to: 'member-3',
    assignee_name: 'Rohan Patel',
    status: 'blocked',
    priority: 'urgent',
    due_date: localDate(-1),
    completion_percent: 55,
    created_at: hoursAgo(260),
    updated_at: hoursAgo(36),
    comments: [
      comment('comment-5', 'task-108', 'Rohan Patel', 'Blocked until the attendance API shape is confirmed.', 36),
    ],
    progress_updates: [
      update('progress-14', 'task-108', 20, 'Mapped CSV columns.', 140, 'Rohan Patel'),
      update('progress-15', 'task-108', 40, 'Built the client-side export helper.', 80, 'Rohan Patel'),
      update('progress-16', 'task-108', 55, 'Added loading state; awaiting API contract.', 36, 'Rohan Patel'),
    ],
  },
  {
    task_id: 'task-109',
    project_id: 'project-outreach',
    project_title: 'Outreach Drive',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
    title: 'Publish weekly club newsletter',
    description: 'Send the weekly update with event highlights and sign-up links.',
    assigned_to: 'member-5',
    assignee_name: 'Daniel Lee',
    status: 'completed',
    priority: 'medium',
    due_date: localDate(-5),
    completion_percent: 100,
    created_at: hoursAgo(400),
    updated_at: hoursAgo(96),
    comments: [],
    progress_updates: [
      update('progress-17', 'task-109', 50, 'Collected events and photos.', 220, 'Daniel Lee'),
      update('progress-18', 'task-109', 100, 'Newsletter sent and archived.', 96, 'Daniel Lee'),
    ],
  },
  {
    task_id: 'task-110',
    project_id: 'project-dashboard',
    project_title: 'Analytics Dashboard',
    team_id: 'team-dashboard',
    team_name: 'Analytics Team',
    title: 'Review Q3 budget report',
    description: 'Verify totals and add notes before the coordinator review.',
    assigned_to: 'member-6',
    assignee_name: 'Priya Nair',
    status: 'in_progress',
    priority: 'high',
    due_date: localDate(3),
    completion_percent: 75,
    created_at: hoursAgo(190),
    updated_at: hoursAgo(8),
    comments: [],
    progress_updates: [
      update('progress-19', 'task-110', 30, 'Imported the raw budget sheet.', 100, 'Priya Nair'),
      update('progress-20', 'task-110', 60, 'Reconciled two missing expense rows.', 52, 'Priya Nair'),
      update('progress-21', 'task-110', 75, 'Added reviewer notes to the summary.', 8, 'Priya Nair'),
    ],
  },
];

function cloneTask(task: TaskRecord): TaskRecord {
  return {
    ...task,
    comments: task.comments.map((item) => ({ ...item })),
    progress_updates: task.progress_updates.map((item) => ({ ...item })),
  };
}

function findTask(id: string): TaskRecord {
  const found = tasks.find((task) => task.task_id === id);
  if (!found) throw new Error('Task not found.');
  return found;
}

export const mockTasksApi: TasksApi = {
  async list() {
    await wait();
    return tasks.map(cloneTask);
  },

  async get(id) {
    await wait(120);
    return cloneTask(findTask(id));
  },

  async create(input: TaskDraft) {
    await wait();
    const now = new Date().toISOString();
    const created: TaskRecord = {
      ...input,
      completion_percent: clampPercent(input.completion_percent),
      task_id: nextId('task'),
      created_at: now,
      updated_at: now,
      comments: [],
      progress_updates: [],
    };
    tasks.unshift(created);
    return cloneTask(created);
  },

  async update(id, patch) {
    await wait();
    const target = findTask(id);
    Object.assign(target, patch, {
      completion_percent:
        patch.completion_percent === undefined
          ? target.completion_percent
          : clampPercent(patch.completion_percent),
      updated_at: new Date().toISOString(),
    });
    return cloneTask(target);
  },

  async remove(id) {
    await wait();
    const index = tasks.findIndex((task) => task.task_id === id);
    if (index === -1) throw new Error('Task not found.');
    tasks.splice(index, 1);
  },

  async addComment(taskId: string, input: NewComment) {
    await wait(140);
    const target = findTask(taskId);
    const created: TaskComment = {
      comment_id: nextId('comment'),
      task_id: taskId,
      author: input.author.trim() || 'You',
      body: input.body.trim(),
      created_at: new Date().toISOString(),
    };
    target.comments.push(created);
    target.updated_at = created.created_at;
    return { ...created };
  },

  async addProgressUpdate(taskId: string, input: NewProgressUpdate) {
    await wait(140);
    const target = findTask(taskId);
    const created: ProgressUpdate = {
      update_id: nextId('progress'),
      task_id: taskId,
      note: input.note.trim(),
      completion_percent: clampPercent(input.completion_percent),
      created_by: input.created_by.trim() || 'You',
      created_by_member_id: input.created_by_member_id || 'unknown-member',
      team_id: input.team_id || target.team_id,
      created_at: new Date().toISOString(),
    };
    // Append-only: earlier updates are never mutated or replaced.
    target.progress_updates.push(created);
    target.completion_percent = created.completion_percent;
    target.updated_at = created.created_at;
    return { ...created };
  },
};
