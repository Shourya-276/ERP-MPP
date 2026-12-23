import { cn } from '@/lib/utils';
import PreSalesLeadActionButtons from '@/features/presales/components/leads/PreSalesLeadActionButtons';
import type { PreSalesRevisitRecord } from '../../types/presalesRevisit.types';

interface RevisitMobileCardsProps {
  records: PreSalesRevisitRecord[];
  onRevisitAction: (action: string, record: PreSalesRevisitRecord) => void;
  onCardClick?: (record: PreSalesRevisitRecord) => void;
}

const RevisitMobileCards = ({
  records,
  onRevisitAction,
  onCardClick,
}: RevisitMobileCardsProps) => {
  if (records.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-2xl p-6 text-center text-sm text-gray-400 border border-gray-100">
        No revisit records match the selected filters.
      </div>
    );
  }

  return (
    <div className="md:hidden space-y-3">
      {records.map((record) => (
        <article
          key={record.id}
          onClick={() => onCardClick?.(record)}
          className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[13px] font-medium text-gray-400">
                {record.srNo} • Revisit #{record.revisitCount}
              </p>
              <h3 className="text-base font-bold text-[#1E142D]">
                {record.clientName}
              </h3>
              <p className="text-[13px] text-gray-400">
                {record.contactNumber} • {record.revisitDate}
              </p>
            </div>
            <span
              className={cn(
                'px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0',
                record.status === 'Booked'
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-red-50 text-red-600'
              )}
            >
              {record.status}
            </span>
          </div>

          <div className="space-y-1 text-[13px] pt-1 border-t border-gray-100">
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Assigned To:</span>
              <span className="font-semibold text-[#60337C] truncate">
                {record.assignedTo}
              </span>
            </div>
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Budget:</span>
              <span className="font-medium text-gray-700 truncate">
                {record.budget}
              </span>
            </div>
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Last Visit:</span>
              <span className="font-medium text-gray-700 truncate">
                {record.lastVisitDate}
              </span>
            </div>
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Requirement:</span>
              <span className="font-medium text-gray-700 truncate">
                {record.requirement}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100">
            <PreSalesLeadActionButtons
              lead={{ id: record.id, leadName: record.clientName }}
              onAction={(action) => onRevisitAction(action, record)}
              variant="mobile"
            />
          </div>
        </article>
      ))}
    </div>
  );
};

export default RevisitMobileCards;
