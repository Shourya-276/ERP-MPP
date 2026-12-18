import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  DeveloperItem,
  DeveloperStatus,
  DocumentStatus,
} from '@/features/operations/shared/types';

// List Table
interface DeveloperListTableProps {
  developers: DeveloperItem[];
  onViewProjects: (developerId: string) => void;
}


const STATUS_BADGE_STYLES: Record<DeveloperStatus, string> = {
  Approved: 'bg-emerald-100 text-emerald-700',
  'Approval Pending': 'bg-amber-100 text-amber-800',
  Unapproved: 'bg-red-100 text-red-700',
};

const DOC_BADGE_STYLES: Record<DocumentStatus, string> = {
  Complete: 'bg-emerald-100 text-emerald-700',
  Partial: 'bg-amber-100 text-amber-800',
  Missing: 'bg-red-100 text-red-700',
};

const DeveloperListTable = ({
  developers,
  onViewProjects,
}: DeveloperListTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs text-left min-w-[700px]">
        <thead>
          <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
            <th className="py-3 pr-3">Developer Name</th>
            <th className="py-3 px-3">Remarks</th>
            <th className="py-3 px-3 text-center">Status</th>
            <th className="py-3 px-3 text-center">Documents</th>
            <th className="py-3 pl-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {developers.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-10 text-center text-gray-500">
                No developers match the current search or filter.
              </td>
            </tr>
          ) : (
            developers.map((dev) => (
              <tr key={dev.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3.5 pr-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EDE3F5] text-[#60337C] flex items-center justify-center shrink-0">
                      <Building2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-gray-900">{dev.name}</span>
                  </div>
                </td>
                <td className="py-3.5 px-3 text-gray-500">{dev.remarks}</td>
                <td className="py-3.5 px-3 text-center">
                  <span
                    className={cn(
                      'inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap',
                      STATUS_BADGE_STYLES[dev.status]
                    )}
                  >
                    {dev.status}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-center">
                  <span
                    className={cn(
                      'inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold',
                      DOC_BADGE_STYLES[dev.documents]
                    )}
                  >
                    {dev.documents}
                  </span>
                </td>
                <td className="py-3.5 pl-3 text-right">
                  <button
                    type="button"
                    onClick={() => onViewProjects(dev.id)}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    View Projects
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DeveloperListTable;
