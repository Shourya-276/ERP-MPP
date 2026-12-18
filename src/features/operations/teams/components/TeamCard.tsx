import { Users } from 'lucide-react';
import type { DepartmentTeam } from '@/features/operations/teams/teamsTypes';
import { formatMemberCount } from '@/features/operations/teams/teamsUtils';
import StatusPill from './StatusPill';

interface TeamCardProps {
  team: DepartmentTeam;
  onViewDetails: (teamId: string) => void;
  onEditTeam: (team: DepartmentTeam) => void;
}

const TeamCard = ({ team, onViewDetails, onEditTeam }: TeamCardProps) => {
  const leaderText =
    team.teamLeaders.length > 0 ? team.teamLeaders.join(', ') : '-';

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
                {team.name}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {formatMemberCount(team.members.length)}
              </p>
            </div>
          </div>

          <StatusPill status={team.status} />
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400">Team Leader</p>
          <p className="text-xs font-semibold text-gray-800 mt-0.5">
            {leaderText}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-gray-400 mb-1.5">
            Assigned Projects
          </p>
          {team.assignedProjects.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {team.assignedProjects.map((project) => (
                <span
                  key={project}
                  className="px-3 py-1.5 rounded-full bg-[#F3E8FF] text-[#8200DB] text-[11px] font-medium rounded-[9px]"
                >
                  {project}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs text-gray-400">-</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => onViewDetails(team.id)}
          className="h-9 rounded-lg bg-[#F3E8FF] hover:bg-[#E7D8F7] text-[#8200DB] text-xs font-semibold transition-colors"
        >
          View Details
        </button>
        <button
          type="button"
          onClick={() => onEditTeam(team)}
          className="h-9 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors"
        >
          Edit
        </button>
      </div>
    </article>
  );
};

export default TeamCard;
