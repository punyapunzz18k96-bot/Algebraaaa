import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Hash, Building2, Phone, Calendar, ShieldCheck, Edit3, Users } from 'lucide-react';
import Breadcrumbs from '../../../components/navigation/Breadcrumbs';
import { authService } from '../../../services/authService';
import { STUB_MEMBERS, type ClubMemberRecord } from './MemberDirectoryPage';
import SkillManager, { type MemberSkill } from '../components/SkillManager';
import ProfileEditRequestForm from '../components/ProfileEditRequestForm';

const INITIAL_SKILLS: MemberSkill[] = [
  { id: 'sk-1', name: 'React & TypeScript', category: 'TECHNICAL', level: 'Advanced' },
  { id: 'sk-2', name: 'Tailwind CSS', category: 'TECHNICAL', level: 'Intermediate' },
  { id: 'sk-3', name: 'Team Collaboration', category: 'NON_TECHNICAL', level: 'Advanced' },
];

export default function MemberProfilePage() {
  const { memberId } = useParams();
  const location = useLocation();
  const currentUser = authService.getCurrentUser();

  const passedMember = (location.state as { member?: ClubMemberRecord })?.member;
  const resolvedMember: ClubMemberRecord =
    passedMember ||
    STUB_MEMBERS.find((m) => m.user_id === memberId) ||
    STUB_MEMBERS.find((m) => m.user_id === currentUser?.user_id) ||
    STUB_MEMBERS[1];

  const isOwnProfile = !memberId || memberId === currentUser?.user_id || resolvedMember.user_id === 'usr-002';

  const [skills, setSkills] = useState<MemberSkill[]>(INITIAL_SKILLS);
  const [showEditForm, setShowEditForm] = useState(false);

  const handleAddSkill = (newSkill: Omit<MemberSkill, 'id'>) => {
    setSkills((prev) => [...prev, { ...newSkill, id: `sk-${Date.now()}` }]);
  };

  const handleUpdateSkill = (updated: MemberSkill) => {
    setSkills((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs />

      {/* Profile Header & Core Details Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-slate-900">{resolvedMember.full_name}</h1>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  resolvedMember.status === 'ACTIVE'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {resolvedMember.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">{resolvedMember.email}</p>
          </div>

          {isOwnProfile && !showEditForm && (
            <button
              type="button"
              onClick={() => setShowEditForm(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition self-start cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Request Profile Edit
            </button>
          )}
        </div>

        {/* Profile Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-5 text-sm">
          <div className="flex items-start gap-3">
            <Hash className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Student USN</p>
              <p className="font-semibold text-slate-800">{resolvedMember.usn}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Department</p>
              <p className="font-semibold text-slate-800">{resolvedMember.department}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Phone</p>
              <p className="font-semibold text-slate-800">{resolvedMember.phone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Joining Date</p>
              <p className="font-semibold text-slate-800">{resolvedMember.joining_date}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Team & Section</p>
              <p className="font-semibold text-slate-800">
                {resolvedMember.team_name} ({resolvedMember.section})
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Application Role</p>
              <p className="font-semibold text-slate-800">{resolvedMember.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Edit Request Form */}
      {isOwnProfile && showEditForm && (
        <ProfileEditRequestForm
          currentDepartment={resolvedMember.department}
          currentPhone={resolvedMember.phone}
          onClose={() => setShowEditForm(false)}
        />
      )}

      {/* Skills Section */}
      <SkillManager
        skills={skills}
        canEdit={isOwnProfile}
        onAddSkill={handleAddSkill}
        onUpdateSkill={handleUpdateSkill}
      />
    </div>
  );
}