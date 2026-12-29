import { Download, FileSpreadsheet } from 'lucide-react';

interface TlLedgerSummaryCardsProps {
  unitCode: string;
  clientTitle: string;
  onExportCsv: () => void;
}

const TlLedgerSummaryCards = ({
  unitCode,
  clientTitle,
  onExportCsv,
}: TlLedgerSummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-4">
      <div className="rounded-xl bg-[#FFFCE8] border border-[#FDE68A] p-4 space-y-3 text-xs">
        <div className="flex items-center gap-2 font-bold text-[#1E142D] pb-2 border-b border-[#FDE68A]/70">
          <FileSpreadsheet className="w-4 h-4 text-[#B45309]" />
          <span>Ledger Information</span>
        </div>
        <div>
          <p className="text-[11px] text-gray-400">Ledger Name</p>
          <p className="font-bold text-[#1E142D]">
            {unitCode} : Adv Booking Swastik Divine : Main : {clientTitle}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-gray-400">Tally Ledger</p>
          <p className="font-bold text-[#1E142D]">DIVINE : A WING : 2601 : NISHANT SINGH</p>
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <div>
            <p className="text-[11px] text-gray-400">Company Name</p>
            <p className="font-bold text-[#1E142D]">Swastik Realtors</p>
          </div>
          <div>
            <p className="text-[11px] text-gray-400">Opening Balance</p>
            <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold">
              ₹ 0
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-100 p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#1E142D]">Financial Summary</h3>
          <button
            type="button"
            onClick={onExportCsv}
            className="h-8 px-3 rounded-lg border border-[#E2D4F0] bg-[#FAF7FD] hover:bg-[#F3EBF9] text-xs font-semibold text-[#60337C] inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            ['Agreement Value', '11,255,163/-'],
            ['Sale', '1,093,450/-'],
            ['Chq Rtn.', '0/-'],
            ['Refund', '0/-'],
          ].map(([label, val]) => (
            <div key={label}>
              <p className="text-[11px] text-gray-400">{label}</p>
              <p className="text-sm font-bold text-[#1E142D]">{val}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1 border-t border-gray-100">
          <div>
            <p className="text-[11px] text-gray-400">Installment (A)</p>
            <p className="text-sm font-bold text-[#60337C] inline-flex items-center gap-1.5">
              <span>1,151,000/-</span>
              <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 text-[10px]">
                10.23%
              </span>
            </p>
          </div>
          <div>
            <p className="text-[11px] text-gray-400">TDS (B)</p>
            <p className="text-sm font-bold text-[#60337C]">
              0/- <span className="text-[10px] text-gray-400">0%</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] text-gray-400">GST (C)</p>
            <p className="text-sm font-bold text-[#60337C]">
              0/- <span className="text-[10px] text-gray-400">0%</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] text-gray-400">Total (A+B+C)</p>
            <p className="text-sm font-bold text-[#60337C]">1,151,000/-</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TlLedgerSummaryCards;
