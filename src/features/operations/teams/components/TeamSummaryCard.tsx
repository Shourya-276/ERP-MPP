import type { DepartmentTeam } from '@/features/operations/teams/teamsTypes';
import StatusPill from './StatusPill';

interface TeamSummaryCardProps {
  departmentName: string;
  team: DepartmentTeam;
}

const TeamSummaryCard = ({ departmentName, team }: TeamSummaryCardProps) => {
  const leaderLabel =
    team.teamLeaders.length > 0 ? team.teamLeaders.join(', ') : '-';

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <div>
          <p className="text-[11px] font-medium text-gray-400">Team Name</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">{team.name}</p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400">Department</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">
            {departmentName}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400">Total Members</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">
            {team.members.length}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400">Team Leader</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">{leaderLabel}</p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400">
            Assigned Projects
          </p>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {team.assignedProjects.length > 0 ? (
              team.assignedProjects.map((project) => (
                <span
                  key={project}
                  className="px-2.5 py-0.5 rounded-full bg-[#EBE8F5] text-[#6B54A8] text-[11px] font-medium"
                >
                  {project}
                </span>
              ))
            ) : (
              <span className="text-xs text-gray-400">-</span>
            )}
          </div>
        </div>
      </div>

      <StatusPill status={team.status} />
    </div>
  );
};

export default TeamSummaryCard;
