import { cn } from '@/lib/utils';
import type {
  PreSalesSiteVisitRecord,
  SiteVisitStatusValue,
} from '@/features/presales/types/presalesSiteVisit.types';
import PreSalesLeadActionButtons from '@/features/presales/components/leads/PreSalesLeadActionButtons';

interface SiteVisitMobileCardsProps {
  records: PreSalesSiteVisitRecord[];
  onVisitAction: (action: string, record: PreSalesSiteVisitRecord) => void;
  onCardClick?: (record: PreSalesSiteVisitRecord) => void;
  showDelete?: boolean;
}

const MOBILE_STATUS_BADGE: Record<SiteVisitStatusValue, string> = {
  Hot: 'bg-red-50 text-red-500',
  Warm: 'bg-orange-50 text-orange-500',
  Cold: 'bg-sky-50 text-sky-600',
  Lost: 'bg-gray-100 text-gray-500',
  'Ready To ReVisit': 'bg-emerald-50 text-emerald-600',
  'Ready To Visit': 'bg-emerald-50 text-emerald-600',
};

const MOBILE_STATUS_LABEL: Record<SiteVisitStatusValue, string> = {
  Hot: 'Hot',
  Warm: 'Warm',
  Cold: 'Cold',
  Lost: 'Lost',
  'Ready To ReVisit': 'Ready to Revisit',
  'Ready To Visit': 'Ready to Visit',
};

const SiteVisitMobileCards = ({
  records,
  onVisitAction,
  onCardClick,
  showDelete = false,
}: SiteVisitMobileCardsProps) => {
  if (records.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-2xl p-6 text-center text-sm text-gray-400 border border-gray-100">
        No site visits match the selected filters.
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
              <p className="text-[13px] font-medium text-gray-400">{record.id}</p>
              <h3 className="text-base font-bold text-[#1E142D]">
                {record.leadName}
              </h3>
              <p className="text-[13px] text-gray-400">
                {record.mobileMaskedContact} • {record.schVisit}
              </p>
            </div>
            <span
              className={cn(
                'px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0',
                MOBILE_STATUS_BADGE[record.status]
              )}
            >
              {MOBILE_STATUS_LABEL[record.status]}
            </span>
          </div>

          <div className="space-y-1 text-[13px]">
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Requirements:</span>
              <span className="font-semibold text-gray-800 truncate">
                {record.requirements}
              </span>
            </div>
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Source:</span>
              <span className="font-medium text-gray-700 truncate">
                {record.source}
              </span>
            </div>
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <span className="text-gray-400">Sub Source:</span>
              <span className="font-medium text-gray-700 truncate">
                {record.subSource}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100">
            <PreSalesLeadActionButtons
              lead={record}
              onAction={onVisitAction}
              variant="mobile"
              showDelete={showDelete}
            />
          </div>
        </article>
      ))}
    </div>
  );
};

export default SiteVisitMobileCards;
