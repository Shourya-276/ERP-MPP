import { useMemo, useState } from 'react';
import { Eye, MoreVertical, SquarePen, Star, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { TeamEntityStatus, TeamMember } from '@/features/operations/teams/teamsTypes';
import { filterTeamMembers, formatMembersCsv } from '@/features/operations/teams/teamsUtils';
import StatusPill from './StatusPill';
import TeamMembersToolbar from './TeamMembersToolbar';
import TeamMembersPagination from './TeamMembersPagination';

interface TeamMembersTableProps {
  teamName: string;
  departmentName: string;
  teamLeaders: string[];
  availableProjects: string[];
  members: TeamMember[];
  onViewMember: (member: TeamMember) => void;
  onEditMember: (member: TeamMember) => void;
  onToggleMemberStatus: (memberId: string) => void;
  onRemoveMember: (memberId: string) => void;
}

const TeamMembersTable = ({
  teamName,
  departmentName,
  teamLeaders,
  availableProjects,
  members,
  onViewMember,
  onEditMember,
  onToggleMemberStatus,
  onRemoveMember,
}: TeamMembersTableProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | TeamEntityStatus>(
    'All'
  );
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const projectOptions = useMemo(() => {
    const merged = new Set<string>(availableProjects);
    for (const member of members) {
      for (const project of member.assignedProjects) {
        merged.add(project);
      }
    }
    return Array.from(merged);
  }, [availableProjects, members]);

  const filteredMembers = useMemo(
    () => filterTeamMembers(members, searchQuery, projectFilter, statusFilter),
    [members, searchQuery, projectFilter, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedMembers = filteredMembers.slice(
    startIndex,
    startIndex + pageSize
  );

  const rangeStart = filteredMembers.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + pageSize, filteredMembers.length);
  const primaryLeader = teamLeaders[0] ?? '-';

  const handleExportCsv = () => {
    const csv = formatMembersCsv(
      teamName,
      departmentName,
      teamLeaders,
      filteredMembers
    );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${teamName.toLowerCase().replace(/\s+/g, '-')}-members.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden">
      <TeamMembersToolbar
        searchQuery={searchQuery}
        onChangeSearch={(value) => {
          setSearchQuery(value);
          setCurrentPage(1);
        }}
        projectFilter={projectFilter}
        onChangeProjectFilter={(value) => {
          setProjectFilter(value);
          setCurrentPage(1);
        }}
        projectOptions={projectOptions}
        statusFilter={statusFilter}
        onChangeStatusFilter={(value) => {
          setStatusFilter(value);
          setCurrentPage(1);
        }}
        pageSize={pageSize}
        onChangePageSize={(value) => {
          setPageSize(value);
          setCurrentPage(1);
        }}
        onExportCsv={handleExportCsv}
      />

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[820px]">
          <thead>
            <tr className="bg-slate-50/70 border-b border-gray-100 text-[11px] font-semibold text-gray-500">
              <th className="py-3 px-4">Member Name</th>
              <th className="py-3 px-3">Department</th>
              <th className="py-3 px-3">Assigned Project(s)</th>
              <th className="py-3 px-3">Team Leader</th>
              <th className="py-3 px-3">Role</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Last Activity</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs">
            {paginatedMembers.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-gray-400">
                  No members match the selected filters.
                </td>
              </tr>
            ) : (
              paginatedMembers.map((member) => {
                const isTeamLead =
                  member.role === 'Team Lead' ||
                  teamLeaders.includes(member.name);
                return (
                  <tr
                    key={member.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-gray-900">
                        {member.name}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {member.email}
                      </p>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#F0E8FF] text-[#6B54A8] text-[11px] font-medium">
                        {departmentName}
                      </span>
                    </td>

                    <td className="py-3.5 px-3">
                      {member.assignedProjects.length > 0 ? (
                        <div className="flex flex-col items-start gap-1">
                          {member.assignedProjects.map((project) => (
                            <span
                              key={project}
                              className="inline-flex px-2.5 py-0.5 rounded-full bg-[#E8F7FF] text-[#2D7A9F] text-[11px] font-medium"
                            >
                              {project}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>

                    <td className="py-3.5 px-3">
                      <div className="inline-flex items-center gap-1.5 text-gray-700 font-medium">
                        <span>{primaryLeader}</span>
                        {isTeamLead && (
                          <Star
                            aria-label="Team Lead"
                            className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0"
                          />
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-3 text-gray-700">{member.role}</td>

                    <td className="py-3.5 px-3">
                      <StatusPill status={member.status} />
                    </td>

                    <td className="py-3.5 px-3 text-gray-500">
                      {member.lastActivity}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          aria-label={`View ${member.name}`}
                          onClick={() => onViewMember(member)}
                          className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Edit ${member.name}`}
                          onClick={() => onEditMember(member)}
                          className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[#60337C] transition-colors"
                        >
                          <SquarePen className="w-3.5 h-3.5" />
                        </button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              type="button"
                              aria-label={`More actions for ${member.name}`}
                              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-colors"
                            >
                              <MoreVertical className="w-3.5 h-3.5" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem
                              onClick={() => onToggleMemberStatus(member.id)}
                            >
                              Mark as{' '}
                              {member.status === 'Active'
                                ? 'Inactive'
                                : 'Active'}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onRemoveMember(member.id)}
                              className="text-red-600 focus:text-red-600"
                            >
                              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                              Remove Member
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <TeamMembersPagination
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        totalItems={filteredMembers.length}
        safePage={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default TeamMembersTable;
