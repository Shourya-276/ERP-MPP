import { Users } from 'lucide-react';
import type { Department } from '@/features/operations/teams/teamsTypes';
import { formatMemberCount, getDepartmentMemberCount } from '@/features/operations/teams/teamsUtils';
import StatusPill from './StatusPill';

interface DepartmentCardProps {
  department: Department;
  onViewDepartment: (departmentId: string) => void;
}

const DepartmentCard = ({
  department,
  onViewDepartment,
}: DepartmentCardProps) => {
  const memberCount = getDepartmentMemberCount(department);
  const managersText =
    department.reportingManagers.length > 0
      ? department.reportingManagers.join(', ')
      : '-';

  return (
    <article className="bg-white rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between gap-4 shadow-2xs hover:border-purple-200 transition-colors">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3ECFB] text-[#60337C] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-gray-900 truncate">
                {department.name}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {formatMemberCount(memberCount)}
              </p>
            </div>
          </div>

          <StatusPill status={department.status} />
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400">
            Reporting Managers
          </p>
          <p className="text-xs font-semibold text-gray-800 mt-0.5 line-clamp-2">
            {managersText}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onViewDepartment(department.id)}
        className="w-full h-9 rounded-lg bg-[#60337C] hover:bg-[#60337C] text-white text-xs font-semibold transition-colors"
      >
        View Team Members
      </button>
    </article>
  );
};

export default DepartmentCard;
