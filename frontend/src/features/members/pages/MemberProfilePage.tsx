import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import {
  Hash,
  Building2,
  Phone,
  Calendar,
  ShieldCheck,
  Edit3,
  Users,
  CheckCircle2,
  Clock,
  FileText,
} from 'lucide-react';
import Breadcrumbs from '../../../components/navigation/Breadcrumbs';
import RoleGuard from '../../../components/navigation/RoleGuard';
import { type AuthUser } from '../../../services/authService';
import { useSession } from '../../auth/hooks/useSession';
import { STUB_MEMBERS, type ClubMemberRecord } from '../mockMembersData';
import SkillManager, { type MemberSkill } from '../components/SkillManager';
import ProfileEditRequestForm from '../components/ProfileEditRequestForm';

const INITIAL_SKILLS: MemberSkill[] = [
  { id: 'sk-1', name: 'React & TypeScript', category: 'TECHNICAL', level: 'Advanced' },
  { id: 'sk-2', name: 'Tailwind CSS', category: 'TECHNICAL', level: 'Intermediate' },
  { id: 'sk-3', name: 'Team Collaboration', category: 'NON_TECHNICAL', level: 'Advanced' },
];

/** Club leadership and coordinators may inspect any member profile. */
const CLUB_WIDE_VIEWER_ROLES: AuthUser['role'][] = [
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
];

/** Managers may inspect profiles of members on their own team only. */
const TEAM_SCOPED_VIEWER_ROLES: AuthUser['role'][] = [
  'PROJECT_MANAGER',
  'TEAM_LEADER',
];

function memberFromAuth(user: AuthUser): ClubMemberRecord {
  return {
    user_id: user.user_id,
    usn: user.usn,
    full_name: user.full_name,
    email: user.email,
    department: 'Not on file',
    phone: 'Not on file',
    joining_date: '—',
    role: user.role,
    status: user.status,
    team_name: user.team_name ?? 'IPDC',
    section: user.section ?? 'Frontend',
  };
}

export default function MemberProfilePage() {
  const { memberId } = useParams();
  const session = useSession();
  const currentUser = session?.user ?? null;

  const resolvedMember: ClubMemberRecord | undefined = memberId
    ? STUB_MEMBERS.find((m) => m.user_id === memberId)
    : STUB_MEMBERS.find((m) => m.user_id === currentUser?.user_id) ??
      (currentUser ? memberFromAuth(currentUser) : undefined);

  const isOwnProfile = Boolean(
    currentUser && resolvedMember && resolvedMember.user_id === currentUser.user_id
  );
  const canViewOthers = Boolean(
    currentUser &&
      (CLUB_WIDE_VIEWER_ROLES.includes(currentUser.role) ||
        (TEAM_SCOPED_VIEWER_ROLES.includes(currentUser.role) &&
          currentUser.team_name &&
          resolvedMember?.team_name === currentUser.team_name))
  );

  const [skills, setSkills] = useState<MemberSkill[]>(INITIAL_SKILLS);
  const [showEditForm, setShowEditForm] = useState(false);

  const handleAddSkill = (newSkill: Omit<MemberSkill, 'id'>) => {
    setSkills((prev) => [...prev, { ...newSkill, id: `sk-${Date.now()}` }]);
  };

  const handleUpdateSkill = (updated: MemberSkill) => {
    setSkills((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  // Do not let members browse other people's profiles by guessing an id.
  if (memberId && !isOwnProfile && !canViewOthers) {
    return <Navigate to="/access-denied" replace />;
  }

  if (!resolvedMember) {
    return (
      <div className="space-y-6">
        <Breadcrumbs />
        <div className="rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
          <p className="font-semibold text-neutral-900">Member not found</p>
          <p className="mt-1 text-sm text-neutral-500">
            This profile does not exist or is no longer available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs />

      <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-neutral-100">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-neutral-900">{resolvedMember.full_name}</h1>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                  resolvedMember.status === 'ACTIVE'
                    ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                    : 'bg-neutral-100 text-neutral-700 border-neutral-300'
                }`}
              >
                {resolvedMember.status}
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-1">{resolvedMember.email}</p>
          </div>

          {isOwnProfile && !showEditForm && (
            <button
              type="button"
              onClick={() => setShowEditForm(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition self-start cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Request Profile Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-5 text-sm">
          <div className="flex items-start gap-3">
            <Hash className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-neutral-500">Student USN</p>
              <p className="font-semibold text-neutral-800">{resolvedMember.usn}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building2 className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-neutral-500">Department</p>
              <p className="font-semibold text-neutral-800">{resolvedMember.department}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-neutral-500">Phone</p>
              <p className="font-semibold text-neutral-800">{resolvedMember.phone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-neutral-500">Joining Date</p>
              <p className="font-semibold text-neutral-800">{resolvedMember.joining_date}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-neutral-500">Team & Section</p>
              <p className="font-semibold text-neutral-800">
                {resolvedMember.team_name} ({resolvedMember.section})
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-neutral-500">Application Role</p>
              <p className="font-semibold text-neutral-800">{resolvedMember.role}</p>
            </div>
          </div>
        </div>
      </div>

      <RoleGuard allowedRoles={['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR', 'PROJECT_MANAGER', 'TEAM_LEADER']} hideOnly>
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-neutral-900">Member Attendance & Work Progress Summary</h2>
            <p className="text-xs text-neutral-500">Administrative visibility into attendance, tasks, and daily work logs</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-neutral-50/60 border border-neutral-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                <CheckCircle2 className="w-4 h-4" />
                Attendance Record
              </div>
              <p className="text-2xl font-bold text-neutral-900 mt-2">94%</p>
              <p className="text-xs text-neutral-500 mt-0.5">Present in 31 / 33 club sessions</p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-50/60 border border-neutral-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                <Clock className="w-4 h-4" />
                Task Completion
              </div>
              <p className="text-2xl font-bold text-neutral-900 mt-2">85%</p>
              <p className="text-xs text-neutral-500 mt-0.5">11 of 13 assigned tasks completed</p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
                <FileText className="w-4 h-4" />
                Recent Daily Logs
              </div>
              <p className="text-sm font-semibold text-neutral-900 mt-2">Active Today</p>
              <p className="text-xs text-neutral-500 mt-0.5">Updated sprint progress & PR review</p>
            </div>
          </div>
        </div>
      </RoleGuard>

      {isOwnProfile && showEditForm && (
        <ProfileEditRequestForm
          currentDepartment={resolvedMember.department}
          currentPhone={resolvedMember.phone}
          onClose={() => setShowEditForm(false)}
        />
      )}

      <SkillManager
        skills={skills}
        canEdit={isOwnProfile}
        onAddSkill={handleAddSkill}
        onUpdateSkill={handleUpdateSkill}
      />
    </div>
  );
}