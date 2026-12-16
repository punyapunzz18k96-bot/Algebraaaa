import type { TaskMember } from '../types';

/**
 * DEMO DIRECTORY DATA ONLY.
 *
 * Task records reference these members/teams. Identity no longer comes from
 * this file — the Tasks module consumes the real authenticated session through
 * `sessionAdapter.ts`. When the backend provides member/team endpoints, replace
 * these arrays with API calls.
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
