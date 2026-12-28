import { cn } from '@/lib/utils';
import type {
  LeadStatusValue,
  PreSalesLeadColumnId,
  PreSalesLeadRecord,
} from '@/features/presales/types/presalesLeads.types';
import PreSalesLeadActionButtons from './PreSalesLeadActionButtons';

interface PreSalesLeadsTableProps {
  leads: PreSalesLeadRecord[];
  visibleColumns: PreSalesLeadColumnId[];
  onLeadAction: (action: string, lead: PreSalesLeadRecord) => void;
  onRowClick?: (lead: PreSalesLeadRecord) => void;
  showDelete?: boolean;
}

const STATUS_BADGE_MAP: Record<LeadStatusValue, string> = {
  Hot: 'bg-[#FF5A5F] text-white',
  Warm: 'bg-[#FB923C] text-white',
  Cold: 'bg-[#8FD3F4] text-white',
  Lost: 'bg-[#C4C4C4] text-white',
  'Ready To Visit': 'bg-[#22C55E] text-white',
};

const OPTIONAL_COLUMN_RENDERERS: Record<
  PreSalesLeadColumnId,
  { header: string; render: (lead: PreSalesLeadRecord) => string }
> = {
  srNo: { header: 'Sr. no', render: (l) => l.srNo },
  month: { header: 'Month', render: (l) => l.month },
  date: { header: 'Date', render: (l) => l.date },
  clientName: { header: 'Lead Name', render: (l) => l.leadName },
  contactNumber: { header: 'Contact No.', render: (l) => l.contactNo },
  location: { header: 'Location', render: (l) => l.location },
  configuration: { header: 'Configuration', render: (l) => l.configuration },
  source: { header: 'Source', render: (l) => l.source },
  subSource: { header: 'Sub Source', render: (l) => l.subSource },
  salesManager: { header: 'Sales Manager', render: (l) => l.salesManager },
  sourcingManager: { header: 'Sourcing Manager', render: (l) => l.sourcingManager },
  purpose: { header: 'Purpose', render: (l) => l.purpose },
  oc: { header: 'OC', render: (l) => l.oc },
  loan: { header: 'Loan', render: (l) => l.loan },
  notes: { header: 'Notes', render: (l) => l.notes },
};

const COLUMN_ORDER: PreSalesLeadColumnId[] = [
  'srNo',
  'month',
  'date',
  'clientName',
  'contactNumber',
  'location',
  'configuration',
  'source',
  'subSource',
  'salesManager',
  'sourcingManager',
  'purpose',
  'oc',
  'loan',
  'notes',
];

const PreSalesLeadsTable = ({
  leads,
  visibleColumns,
  onLeadAction,
  onRowClick,
  showDelete = false,
}: PreSalesLeadsTableProps) => {
  const orderedColumns = COLUMN_ORDER.filter((id) =>
    visibleColumns.includes(id)
  );
  const splitIndex = orderedColumns.findIndex((id) => id === 'source');
  const beforeRemarks =
    splitIndex === -1 ? orderedColumns : orderedColumns.slice(0, splitIndex);
  const afterRemarks =
    splitIndex === -1 ? [] : orderedColumns.slice(splitIndex);

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[980px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {beforeRemarks.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {OPTIONAL_COLUMN_RENDERERS[colId].header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
              Remarks
            </th>
            {afterRemarks.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {OPTIONAL_COLUMN_RENDERERS[colId].header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">
              Status
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] text-center whitespace-nowrap">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {leads.length === 0 ? (
            <tr>
              <td
                colSpan={orderedColumns.length + 3}
                className="py-10 text-center text-sm text-gray-400"
              >
                No leads match the selected filters.
              </td>
            </tr>
          ) : (
            leads.map((lead) => (
              <tr
                key={lead.id}
                onClick={onRowClick ? () => onRowClick(lead) : undefined}
                className={cn(
                  'border-b border-dashed border-[#CBD5E1] hover:bg-[#FAF7FD]/60 transition-colors',
                  onRowClick && 'cursor-pointer'
                )}
              >
                {beforeRemarks.map((colId) => (
                  <td
                    key={colId}
                    className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    {OPTIONAL_COLUMN_RENDERERS[colId].render(lead)}
                  </td>
                ))}

                <td className="py-2.5 px-3 whitespace-nowrap">
                  <div className="leading-tight">
                    <span className="block text-[13px] font-bold text-red-500">
                      {lead.remarksTitle}
                    </span>
                    <span className="block text-[13px] font-medium text-gray-700">
                      {lead.remarksSubtitle}
                    </span>
                  </div>
                </td>

                {afterRemarks.map((colId) => (
                  <td
                    key={colId}
                    className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    {OPTIONAL_COLUMN_RENDERERS[colId].render(lead)}
                  </td>
                ))}

                <td className="py-2.5 px-3 text-center whitespace-nowrap">
                  <span
                    className={cn(
                      'inline-flex items-center justify-center min-w-[104px] px-3 py-1 rounded-md text-[13px] font-semibold',
                      STATUS_BADGE_MAP[lead.status]
                    )}
                  >
                    {lead.status}
                  </span>
                </td>

                <td className="py-2 px-3 whitespace-nowrap">
                  <PreSalesLeadActionButtons
                    lead={lead}
                    onAction={onLeadAction}
                    variant="table"
                    showDelete={showDelete}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PreSalesLeadsTable;
