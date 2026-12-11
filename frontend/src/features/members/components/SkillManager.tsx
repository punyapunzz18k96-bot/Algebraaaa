import { useState, type FormEvent } from 'react';
import { Code2, Sparkles, Plus, Edit2, Check, X } from 'lucide-react';

export type SkillCategory = 'TECHNICAL' | 'NON_TECHNICAL';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface MemberSkill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}

interface SkillManagerProps {
  skills: MemberSkill[];
  canEdit: boolean;
  onAddSkill: (skill: Omit<MemberSkill, 'id'>) => void;
  onUpdateSkill: (skill: MemberSkill) => void;
}

const LEVEL_STYLES: Record<SkillLevel, string> = {
  Beginner: 'bg-neutral-100 text-neutral-700 border border-neutral-200',
  Intermediate: 'bg-neutral-200 text-[#0a0a0a] border border-neutral-300',
  Advanced: 'bg-white text-[#0a0a0a] border border-[#0a0a0a]',
  Expert: 'bg-[#0a0a0a] text-white border border-[#0a0a0a]',
};

export default function SkillManager({ skills, canEdit, onAddSkill, onUpdateSkill }: SkillManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('TECHNICAL');
  const [level, setLevel] = useState<SkillLevel>('Intermediate');
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLevel, setEditLevel] = useState<SkillLevel>('Intermediate');

  const technicalSkills = skills.filter((s) => s.category === 'TECHNICAL');
  const nonTechnicalSkills = skills.filter((s) => s.category === 'NON_TECHNICAL');

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Skill name is required.');
      return;
    }
    const duplicate = skills.some((s) => s.name.toLowerCase() === name.trim().toLowerCase());
    if (duplicate) {
      setError('This skill is already listed on the profile.');
      return;
    }

    onAddSkill({ name: name.trim(), category, level });
    setName('');
    setCategory('TECHNICAL');
    setLevel('Intermediate');
    setError(null);
    setShowAddForm(false);
  };

  const startEdit = (skill: MemberSkill) => {
    setEditingId(skill.id);
    setEditLevel(skill.level);
  };

  const saveEdit = (skill: MemberSkill) => {
    onUpdateSkill({ ...skill, level: editLevel });
    setEditingId(null);
  };

  const renderSkillGroup = (title: string, items: MemberSkill[], Icon: typeof Code2) => (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2.5">
        <Icon className="w-4 h-4 text-neutral-600" />
        <span>{title}</span>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-neutral-400 italic py-2">No {title.toLowerCase()} added yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {items.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-neutral-200 bg-neutral-50/70"
            >
              <span className="text-sm font-medium text-neutral-800">{skill.name}</span>

              {editingId === skill.id ? (
                <div className="flex items-center gap-1.5">
                  <select
                    value={editLevel}
                    onChange={(e) => setEditLevel(e.target.value as SkillLevel)}
                    className="text-xs border border-neutral-300 rounded px-1.5 py-1 bg-white"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => saveEdit(skill)}
                    className="p-1 text-neutral-600 hover:bg-neutral-50 rounded cursor-pointer"
                    title="Save level"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="p-1 text-neutral-400 hover:bg-neutral-200 rounded cursor-pointer"
                    title="Cancel"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${LEVEL_STYLES[skill.level]}`}>
                    {skill.level}
                  </span>
                  {canEdit && (
                    <button
                      type="button"
                      onClick={() => startEdit(skill)}
                      className="p-1 text-neutral-400 hover:text-neutral-600 rounded cursor-pointer"
                      title="Update skill level"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-neutral-900">Member Skills</h3>
          <p className="text-xs text-neutral-500">Technical and non-technical competencies</p>
        </div>

        {canEdit && !showAddForm && (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0a0a] hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Skill
          </button>
        )}
      </div>

      {canEdit && showAddForm && (
        <form onSubmit={handleAddSubmit} className="mb-5 p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Skill Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g., React, Public Speaking"
                className="w-full px-3 py-1.5 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="w-full px-3 py-1.5 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500"
              >
                <option value="TECHNICAL">Technical</option>
                <option value="NON_TECHNICAL">Non-Technical</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">Proficiency Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as SkillLevel)}
                className="w-full px-3 py-1.5 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
          </div>

          {error && <p className="text-xs text-neutral-600">{error}</p>}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setError(null);
              }}
              className="px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-200 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-semibold bg-[#0a0a0a] hover:bg-neutral-800 text-white rounded-lg cursor-pointer"
            >
              Save Skill
            </button>
          </div>
        </form>
      )}

      <div className="space-y-5">
        {renderSkillGroup('Technical Skills', technicalSkills, Code2)}
        {renderSkillGroup('Non-Technical Skills', nonTechnicalSkills, Sparkles)}
      </div>
    </div>
  );
}