import { Building2, FolderKanban } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SAMPLE_PROJECTS } from '@/features/operations/shared/operationsSampleData';
import { getDeveloperProjectCounts } from './filterDevelopers';
import type { DeveloperItem, DeveloperStatus } from '@/features/operations/shared/types';

interface DeveloperCardGridProps {
  developers: DeveloperItem[];
  onViewProjects: (developerId: string) => void;
}

const STATUS_BADGE_STYLES: Record<DeveloperStatus, string> = {
  Approved: 'bg-emerald-100 text-emerald-700',
  'Approval Pending': 'bg-amber-100 text-amber-800',
  Unapproved: 'bg-red-100 text-red-700',
};

const DeveloperCardGrid = ({
  developers,
  onViewProjects,
}: DeveloperCardGridProps) => {
  if (developers.length === 0) {
    return (
      <div className="py-10 text-center text-xs text-gray-500">
        No developers match the current search or filter.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {developers.map((dev) => {
        const counts = getDeveloperProjectCounts(dev.id, SAMPLE_PROJECTS);

        return (
          <div
            key={dev.id}
            className="bg-white rounded-2xl border border-gray-200 p-4 shadow-2xs flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EDE3F5] text-[#60337C] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-gray-900 truncate">
                    {dev.name}
                  </h3>
                  <span
                    className={cn(
                      'inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-semibold',
                      STATUS_BADGE_STYLES[dev.status]
                    )}
                  >
                    {dev.status}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-gray-500">
                  <span>Total Projects:</span>
                  <span className="font-bold text-gray-900">{counts.totalProjects}</span>
                </div>
                <div className="flex items-center justify-between text-gray-500">
                  <span>Active Projects:</span>
                  <span className="font-bold text-gray-900">{counts.activeProjects}</span>
                </div>
                <div className="flex items-center justify-between text-gray-500">
                  <span>Pending Docs:</span>
                  <span className="inline-flex items-center gap-1 font-bold text-gray-900">
                    <span>{dev.pendingDocs}</span>
                    {dev.pendingDocs > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px]">
                        {dev.pendingDocs}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onViewProjects(dev.id)}
              className="w-full py-2 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <FolderKanban className="w-3.5 h-3.5" />
              <span>View Projects</span>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default DeveloperCardGrid;
