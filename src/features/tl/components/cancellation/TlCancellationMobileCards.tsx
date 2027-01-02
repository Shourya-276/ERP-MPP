import type { TlCancellationRecord } from '../../constants/tlCancellation.constants';

interface TlCancellationMobileCardsProps {
  records: TlCancellationRecord[];
  onCardClick?: (record: TlCancellationRecord) => void;
}

const TlCancellationMobileCards = ({
  records,
  onCardClick,
}: TlCancellationMobileCardsProps) => {
  if (records.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-2xl p-6 text-center text-sm text-gray-400 border border-gray-100">
        No cancelled leads match the selected filters.
      </div>
    );
  }

  return (
    <div className="md:hidden space-y-3">
      {records.map((row) => (
        <article
          key={row.id}
          onClick={() => onCardClick?.(row)}
          className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-2xs space-y-2.5 cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs text-gray-400 font-medium">
                {row.unitNo} • Wing {row.wing} • Floor {row.floor}
              </p>
              <h3 className="text-base font-bold text-[#1E142D]">{row.customerName}</h3>
              <p className="text-xs text-gray-500">
                {row.maskedContact} • {row.cancellationSource}
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 text-xs font-semibold shrink-0">
              {row.reason}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-gray-100">
            <div>
              <p className="text-gray-400">Agreement Value</p>
              <p className="font-semibold text-gray-800">{row.agreementValue}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400">All Inclusive</p>
              <p className="font-bold text-[#4A1D59]">{row.allInclusive}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TlCancellationMobileCards;
