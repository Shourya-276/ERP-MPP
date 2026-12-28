import { cn } from '@/lib/utils';
import type {
  PreSalesSiteVisitRecord,
  SiteVisitColumnId,
  SiteVisitStatusValue,
} from '@/features/presales/types/presalesSiteVisit.types';
import PreSalesLeadActionButtons from '@/features/presales/components/leads/PreSalesLeadActionButtons';

interface SiteVisitTableProps {
  records: PreSalesSiteVisitRecord[];
  visibleColumns: SiteVisitColumnId[];
  onVisitAction: (action: string, record: PreSalesSiteVisitRecord) => void;
  onRowClick?: (record: PreSalesSiteVisitRecord) => void;
  showDelete?: boolean;
}

const STATUS_BADGE_MAP: Record<SiteVisitStatusValue, string> = {
  Hot: 'bg-[#FF5A5F] text-white',
  Warm: 'bg-[#FB923C] text-white',
  Cold: 'bg-[#8FD3F4] text-white',
  Lost: 'bg-[#C4C4C4] text-white',
  'Ready To ReVisit': 'bg-[#22C55E] text-white',
  'Ready To Visit': 'bg-[#22C55E] text-white',
};

const COLUMN_RENDERERS: Record<
  SiteVisitColumnId,
  { header: string; render: (record: PreSalesSiteVisitRecord) => string }
> = {
  srNo: { header: 'Sr. no', render: (r) => r.srNo },
  assignedTo: { header: 'Assigned To', render: (r) => r.assignedTo },
  month: { header: 'Month', render: (r) => r.month },
  date: { header: 'Sch.visit', render: (r) => r.schVisit },
  clientName: { header: 'Lead Name', render: (r) => r.leadName },
  contactNumber: { header: 'Contact No.', render: (r) => r.contactNo },
  location: { header: 'Location', render: (r) => r.location },
  configuration: { header: 'Requirements', render: (r) => r.requirements },
  budget: { header: 'Budget', render: (r) => r.budget },
  source: { header: 'Source', render: (r) => r.source },
  subSource: { header: 'Sub Source', render: (r) => r.subSource },
  salesManager: { header: 'Sales Manager', render: (r) => r.salesManager },
  sourcingManager: { header: 'Sourcing Manager', render: (r) => r.sourcingManager },
  purpose: { header: 'Purpose', render: (r) => r.purpose },
  oc: { header: 'OC', render: (r) => r.oc },
  loan: { header: 'Loan', render: (r) => r.loan },
  notes: { header: 'Notes', render: (r) => r.notes },
};

const COLUMN_ORDER: SiteVisitColumnId[] = [
  'srNo',
  'assignedTo',
  'month',
  'date',
  'clientName',
  'contactNumber',
  'location',
  'configuration',
  'budget',
  'source',
  'subSource',
  'salesManager',
  'sourcingManager',
  'purpose',
  'oc',
  'loan',
  'notes',
];

const SiteVisitTable = ({
  records,
  visibleColumns,
  onVisitAction,
  onRowClick,
  showDelete = false,
}: SiteVisitTableProps) => {
  const orderedColumns = COLUMN_ORDER.filter((id) =>
    visibleColumns.includes(id)
  );

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[980px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {orderedColumns.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {COLUMN_RENDERERS[colId].header}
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
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={orderedColumns.length + 2}
                className="py-10 text-center text-sm text-gray-400"
              >
                No site visits match the selected filters.
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr
                key={record.id}
                onClick={() => onRowClick?.(record)}
                className="border-b border-dashed border-[#CBD5E1] hover:bg-[#FAF7FD]/60 transition-colors cursor-pointer"
              >
                {orderedColumns.map((colId) => (
                  <td
                    key={colId}
                    className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    {COLUMN_RENDERERS[colId].render(record)}
                  </td>
                ))}

                <td className="py-2.5 px-3 text-center whitespace-nowrap">
                  <span
                    className={cn(
                      'inline-flex items-center justify-center min-w-[112px] px-3 py-1 rounded-md text-[13px] font-semibold',
                      STATUS_BADGE_MAP[record.status]
                    )}
                  >
                    {record.status}
                  </span>
                </td>

                <td className="py-2 px-3 whitespace-nowrap">
                  <PreSalesLeadActionButtons
                    lead={record}
                    onAction={onVisitAction}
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

export default SiteVisitTable;
