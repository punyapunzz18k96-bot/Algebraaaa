import type { TaskMember } from '../types';
import type { SessionUser } from './roles';

/**
 * DEMO DIRECTORY + MOCK SESSIONS.
 *
 * These values stand in for the future authentication response. When real
 * authentication is connected, replace `TaskSessionProvider`'s default with the
 * authenticated session (`user_id`, `member_id`, `role`, `team_id`, `team_name`).
 * No real backend auth API is invented here.
 */
export interface MockTeam {
  team_id: string;
  name: string;
  project_id: string;
  project_title: string;
}

export const MOCK_TEAMS: MockTeam[] = [
  {
    team_id: 'team-web',
    name: 'Web Team',
    project_id: 'project-web',
    project_title: 'Club Website Revamp',
  },
  {
    team_id: 'team-outreach',
    name: 'Outreach Team',
    project_id: 'project-outreach',
    project_title: 'Outreach Drive',
  },
  {
    team_id: 'team-dashboard',
    name: 'Analytics Team',
    project_id: 'project-dashboard',
    project_title: 'Analytics Dashboard',
  },
];

/** Member directory ids match `Task.assigned_to` in the shared types. */
export const MOCK_MEMBERS: TaskMember[] = [
  { id: 'member-2', name: 'Aisha Khan', team_id: 'team-web', team_name: 'Web Team' },
  { id: 'member-3', name: 'Rohan Patel', team_id: 'team-web', team_name: 'Web Team' },
  {
    id: 'member-4',
    name: 'Meera Sharma',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
  },
  { id: 'member-5', name: 'Daniel Lee', team_id: 'team-outreach', team_name: 'Outreach Team' },
  { id: 'member-6', name: 'Priya Nair', team_id: 'team-dashboard', team_name: 'Analytics Team' },
];

const memberByName = new Map(MOCK_MEMBERS.map((member) => [member.name, member]));
const teamById = new Map(MOCK_TEAMS.map((team) => [team.team_id, team]));

export function findMockMemberByName(name: string): TaskMember | undefined {
  return memberByName.get(name);
}

export function findMockTeam(teamId: string): MockTeam | undefined {
  return teamById.get(teamId);
}

/** One selectable mock login per role, including cross-team PM/member examples. */
export const MOCK_USERS: SessionUser[] = [
  {
    user_id: 'user-ceo',
    member_id: 'member-ceo',
    name: 'Ananya Rao',
    email: 'ceo@club.example',
    role: 'CEO',
    team_id: null,
    team_name: null,
  },
  {
    user_id: 'user-director',
    member_id: 'member-director',
    name: 'Vikram Shah',
    email: 'director@club.example',
    role: 'DIRECTOR',
    team_id: null,
    team_name: null,
  },
  {
    user_id: 'user-pm-web',
    member_id: 'member-3',
    name: 'Rohan Patel',
    email: 'rohan.pm@club.example',
    role: 'PROJECT_MANAGER',
    team_id: 'team-web',
    team_name: 'Web Team',
  },
  {
    user_id: 'user-pm-outreach',
    member_id: 'member-4',
    name: 'Meera Sharma',
    email: 'meera.pm@club.example',
    role: 'PROJECT_MANAGER',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
  },
  {
    user_id: 'user-member-aisha',
    member_id: 'member-2',
    name: 'Aisha Khan',
    email: 'aisha@club.example',
    role: 'MEMBER',
    team_id: 'team-web',
    team_name: 'Web Team',
  },
  {
    user_id: 'user-member-daniel',
    member_id: 'member-5',
    name: 'Daniel Lee',
    email: 'daniel@club.example',
    role: 'MEMBER',
    team_id: 'team-outreach',
    team_name: 'Outreach Team',
  },
];

export const DEFAULT_MOCK_USER_ID = 'user-ceo';

export function findMockUser(userId: string): SessionUser | undefined {
  return MOCK_USERS.find((user) => user.user_id === userId);
}
