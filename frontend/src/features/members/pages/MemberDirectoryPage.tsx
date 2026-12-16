import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, UserCheck, ChevronRight } from 'lucide-react';
import Breadcrumbs from '../../../components/navigation/Breadcrumbs';
import { STUB_MEMBERS } from '../mockMembersData';

export default function MemberDirectoryPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredMembers = useMemo(() => {
    return STUB_MEMBERS.filter((m) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        m.full_name.toLowerCase().includes(q) ||
        m.usn.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q);
      const matchesSection = sectionFilter === 'ALL' || m.section === sectionFilter;
      const matchesStatus = statusFilter === 'ALL' || m.status === statusFilter;
      return matchesSearch && matchesSection && matchesStatus;
    });
  }, [searchQuery, sectionFilter, statusFilter]);

  return (
    <div>
      <Breadcrumbs />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-neutral-900">Club Members Directory</h1>
          <p className="text-xs text-neutral-500 mt-0.5">
            Search and view member profiles across Frontend, Backend, and Database sections
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-neutral-50 text-neutral-700 px-3 py-1.5 rounded-lg self-start">
          <UserCheck className="w-4 h-4" />
          {filteredMembers.length} Members
        </span>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-sm mb-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, USN, or department..."
            maxLength={100}
            className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-500"
          />
        </div>

        <div className="relative">
          <Filter className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <select
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500"
          >
            <option value="ALL">All Sections</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Database">Database</option>
          </select>
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="PENDING">Pending</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      </div>

      {/* Directory List */}
      {filteredMembers.length === 0 ? (
        <div className="bg-white rounded-xl border border-neutral-200 p-8 text-center">
          <p className="text-sm font-medium text-neutral-700">No matching members found</p>
          <p className="text-xs text-neutral-500 mt-1">Try adjusting your search keywords or filters.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-xs font-semibold text-neutral-600 uppercase">
                  <th className="py-3 px-4">Member / USN</th>
                  <th className="py-3 px-4 hidden md:table-cell">Department</th>
                  <th className="py-3 px-4">Section</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-sm">
                {filteredMembers.map((member) => (
                  <tr
                    key={member.user_id}
                    onClick={() => navigate(`/profile/${member.user_id}`)}
                    className="hover:bg-neutral-50 transition cursor-pointer"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-neutral-900">{member.full_name}</p>
                      <p className="text-xs text-neutral-500">{member.usn}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-neutral-600 hidden md:table-cell">
                      {member.department}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-neutral-50 text-neutral-700">
                        {member.section}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          member.status === 'ACTIVE'
                            ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                            : 'bg-neutral-100 text-neutral-700 border-neutral-300'
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0a0a0a]">
                        View <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}