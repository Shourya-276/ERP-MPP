import type { TeamEntityStatus } from '@/features/operations/teams/teamsTypes';
import { cn } from '@/lib/utils';

interface StatusPillProps {
  status: TeamEntityStatus;
  className?: string;
}

const StatusPill = ({ status, className }: StatusPillProps) => {
  const isActive = status === 'Active';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0',
        isActive
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-gray-100 text-gray-500 border-gray-200',
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          isActive ? 'bg-emerald-500' : 'bg-gray-400'
        )}
      />
      <span>{status}</span>
    </span>
  );
};

export default StatusPill;
