import type { UserRole } from '../../types';
import type { AccountStatus } from '../../services/authService';

/**
 * DEMO DATA ONLY — these are placeholder records, not real people.
 *
 * Real member directories (names, emails, phone numbers, USNs) must be fetched
 * from the backend, which must enforce who may read them. This bundled fixture
 * exists so the demo build has something to render and must not be populated
 * with production PII.
 */

export interface ClubMemberRecord {
  user_id: string;
  usn: string;
  full_name: string;
  email: string;
  department: string;
  phone: string;
  joining_date: string;
  role: UserRole;
  status: AccountStatus;
  team_name: string;
  section: 'Frontend' | 'Backend' | 'Database';
}

export const STUB_MEMBERS: ClubMemberRecord[] = [
  {
    user_id: 'usr-001',
    usn: '4AI23CS001',
    full_name: 'Member 1 (Frontend Lead)',
    email: 'lead.frontend@aiet.org.in',
    department: 'Computer Science & Engineering',
    phone: '+91 9876543210',
    joining_date: '2025-08-15',
    role: 'TEAM_LEADER',
    status: 'ACTIVE',
    team_name: 'IPDC',
    section: 'Frontend',
  },
  {
    user_id: 'usr-002',
    usn: '4AI23CS002',
    full_name: 'Rishmitha',
    email: 'rishmitha@aiet.org.in',
    department: 'Computer Science & Engineering',
    phone: '+91 9876543211',
    joining_date: '2025-08-15',
    role: 'MEMBER',
    status: 'ACTIVE',
    team_name: 'IPDC',
    section: 'Frontend',
  },
  {
    user_id: 'usr-003',
    usn: '4AI23CS003',
    full_name: 'Member 3 (Tasks & Progress)',
    email: 'member3@aiet.org.in',
    department: 'Computer Science & Engineering',
    phone: '+91 9876543212',
    joining_date: '2025-08-20',
    role: 'MEMBER',
    status: 'ACTIVE',
    team_name: 'IPDC',
    section: 'Frontend',
  },
  {
    user_id: 'usr-004',
    usn: '4AI23IS014',
    full_name: 'Backend Developer',
    email: 'backend.dev@aiet.org.in',
    department: 'Information Science & Engineering',
    phone: '+91 9876543213',
    joining_date: '2025-09-01',
    role: 'MEMBER',
    status: 'ACTIVE',
    team_name: 'IPDC',
    section: 'Backend',
  },
  {
    user_id: 'usr-005',
    usn: '4AI23CS042',
    full_name: 'Database Architect',
    email: 'db.lead@aiet.org.in',
    department: 'Computer Science & Engineering',
    phone: '+91 9876543214',
    joining_date: '2025-09-05',
    role: 'MEMBER',
    status: 'PENDING',
    team_name: 'IPDC',
    section: 'Database',
  },
];
