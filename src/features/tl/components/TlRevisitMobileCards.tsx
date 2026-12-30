import { cn } from '@/lib/utils';
import PreSalesLeadActionButtons from '@/features/presales/components/leads/PreSalesLeadActionButtons';
import type {
  TlRevisitRecord,
  TlRevisitStatusValue,
} from '../constants/tlRevisit.constants';

interface TlRevisitMobileCardsProps {
  records: TlRevisitRecord[];
  onRevisitAction: (action: string, record: TlRevisitRecord) => void;
  onCardClick?: (record: TlRevisitRecord) => void;
  onOpenCostSheet: (record: TlRevisitRecord) => void;
}

const MOBILE_STATUS_BADGE: Record<TlRevisitStatusValue, string> = {
  Hot: 'bg-red-50 text-red-500',
  Warm: 'bg-orange-50 text-orange-500',
  Cold: 'bg-sky-50 text-sky-600',
  Lost: 'bg-gray-100 text-gray-500',
  'Ready To Revisit': 'bg-emerald-50 text-emerald-600',
};

const TlRevisitMobileCards = ({
  records,
  onRevisitAction,
  onCardClick,
  onOpenCostSheet,
}: TlRevisitMobileCardsProps) => {
  if (records.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-2xl p-6 text-center text-sm text-gray-400 border border-gray-100">
        No revisits match the selected filters.
      </div>
    );
  }

  return (
    <div className="md:hidden space-y-3">
      {records.map((record) => (
        <article
          key={record.id}
          onClick={() => onCardClick?.(record)}
          className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2.5 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[13px] font-medium text-gray-400">{record.srNo}</p>
              <h3 className="text-base font-bold text-[#1E142D]">
                {record.name}
              </h3>
              <p className="text-[13px] text-gray-400">
                {record.maskedContact} • Revisit {record.revisitDate}
              </p>
            </div>
            <span
              className={cn(
                'px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0',
                MOBILE_STATUS_BADGE[record.status]
              )}
            >
              {record.status}
            </span>
          </div>

          <div className="space-y-1 text-[13px]">
            <div className="grid grid-cols-[105px_1fr] gap-2">
              <span className="text-gray-400">Requirement:</span>
              <span className="font-semibold text-gray-800 truncate">
                {record.requirements}
              </span>
            </div>
            <div className="grid grid-cols-[105px_1fr] gap-2">
              <span className="text-gray-400">Budget:</span>
              <span className="font-medium text-gray-700 truncate">
                {record.budget}
              </span>
            </div>
            <div className="grid grid-cols-[105px_1fr] gap-2">
              <span className="text-gray-400">Revisit Count:</span>
              <span className="font-medium text-gray-700">
                {record.noOfVisit} (Last: {record.lastVisitDate})
              </span>
            </div>
          </div>

          <div
            className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onOpenCostSheet(record)}
              className="h-8 px-3 rounded-lg bg-[#5C3471] hover:bg-[#49255C] text-white text-xs font-semibold"
            >
              Create Cost Sheet
            </button>
            <PreSalesLeadActionButtons
              lead={{ id: record.srNo, leadName: record.name }}
              onAction={(action) => onRevisitAction(action, record)}
              variant="mobile"
              showDelete
            />
          </div>
        </article>
      ))}
    </div>
  );
};

export default TlRevisitMobileCards;
