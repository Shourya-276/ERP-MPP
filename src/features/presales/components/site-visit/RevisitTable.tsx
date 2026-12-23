import { cn } from '@/lib/utils';
import PreSalesLeadActionButtons from '@/features/presales/components/leads/PreSalesLeadActionButtons';
import type {
  PreSalesRevisitRecord,
  RevisitColumnId,
} from '../../types/presalesRevisit.types';

interface RevisitTableProps {
  records: PreSalesRevisitRecord[];
  visibleColumns: RevisitColumnId[];
  onRevisitAction: (action: string, record: PreSalesRevisitRecord) => void;
  onRowClick?: (record: PreSalesRevisitRecord) => void;
}

const COLUMN_RENDERERS: Record<
  RevisitColumnId,
  { header: string; className?: string; render: (r: PreSalesRevisitRecord) => string }
> = {
  srNo: { header: 'Sr. no', render: (r) => r.srNo },
  formNo: { header: 'Form No', render: (r) => r.formNo },
  month: { header: 'Month', render: (r) => r.month },
  name: { header: 'Client Name', render: (r) => r.clientName },
  contact: { header: 'Contact Number', render: (r) => r.contactNumber },
  revisitDate: { header: 'Revisit Date', render: (r) => r.revisitDate },
  noOfVisit: { header: 'Revisit Count', render: (r) => String(r.revisitCount) },
  lastVisitDate: { header: 'Last Visit Date', render: (r) => r.lastVisitDate },
  remarks: { header: 'Remarks', render: (r) => r.remarks },
  salesManager: { header: 'Sales Manager', render: (r) => r.salesManager },
  source: { header: 'Source', render: (r) => r.source },
  subSource: { header: 'Sub Source', render: (r) => r.subSource },
};

const BEFORE_ASSIGNED_ORDER: RevisitColumnId[] = ['srNo', 'formNo', 'month', 'name', 'contact'];
const BETWEEN_BUDGET_AND_STATUS_ORDER: RevisitColumnId[] = [
  'revisitDate',
  'noOfVisit',
  'lastVisitDate',
  'remarks',
  'salesManager',
  'source',
  'subSource',
];

const RevisitTable = ({
  records,
  visibleColumns,
  onRevisitAction,
  onRowClick,
}: RevisitTableProps) => {
  const beforeAssigned = BEFORE_ASSIGNED_ORDER.filter((id) =>
    visibleColumns.includes(id)
  );
  const middleCols = BETWEEN_BUDGET_AND_STATUS_ORDER.filter((id) =>
    visibleColumns.includes(id)
  );

  return (
    <div className="hidden md:block mt-2 overflow-x-auto pb-2">
      <table className="w-full min-w-[1040px] border-collapse text-left">
        <thead>
          <tr className="bg-[#FDF8FC] border-y border-gray-100">
            {beforeAssigned.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {COLUMN_RENDERERS[colId].header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
              Assigned To
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap">
              Budget
            </th>
            {middleCols.map((colId) => (
              <th
                key={colId}
                className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap"
              >
                {COLUMN_RENDERERS[colId].header}
              </th>
            ))}
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap text-center">
              Status
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap text-center">
              Requirement
            </th>
            <th className="py-3 px-3 text-[13px] font-bold text-[#4A1D59] whitespace-nowrap text-center">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {records.length === 0 ? (
            <tr>
              <td
                colSpan={beforeAssigned.length + middleCols.length + 5}
                className="py-10 text-center text-sm text-gray-400"
              >
                No revisit records match the selected filters.
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <tr
                key={record.id}
                onClick={() => onRowClick?.(record)}
                className="border-b border-dashed border-[#CBD5E1] hover:bg-[#FAF7FD]/60 transition-colors cursor-pointer"
              >
                {beforeAssigned.map((colId) => (
                  <td
                    key={colId}
                    className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    {COLUMN_RENDERERS[colId].render(record)}
                  </td>
                ))}
                <td className="py-3 px-3 text-sm font-semibold text-[#60337C] whitespace-nowrap">
                  {record.assignedTo}
                </td>
                <td className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap">
                  {record.budget}
                </td>
                {middleCols.map((colId) => (
                  <td
                    key={colId}
                    className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    {COLUMN_RENDERERS[colId].render(record)}
                  </td>
                ))}
                <td className="py-3 px-3 text-sm font-bold whitespace-nowrap text-center">
                  <span
                    className={cn(
                      record.status === 'Booked'
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    )}
                  >
                    {record.status}
                  </span>
                </td>
                <td className="py-3 px-3 text-sm font-medium text-gray-700 whitespace-nowrap text-center">
                  {record.requirement}
                </td>
                <td className="py-2 px-3 whitespace-nowrap">
                  <PreSalesLeadActionButtons
                    lead={{ id: record.id, leadName: record.clientName }}
                    onAction={(action) => onRevisitAction(action, record)}
                    variant="table"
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

export default RevisitTable;
