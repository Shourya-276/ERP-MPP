import { Plus, Trash2 } from 'lucide-react';
import {
  CONSTRUCTION_STAGE_OPTIONS,
  type ConstructionStageOption,
  type FloorProgressRow,
} from '@/features/operations/projects/constructionStatusTypes';

interface FloorProgressTrackerTableProps {
  rows: FloorProgressRow[];
  onAddRow: () => void;
  onUpdateRow: (
    rowId: string,
    key: keyof Omit<FloorProgressRow, 'id'>,
    value: string | number
  ) => void;
  onRemoveRow: (rowId: string) => void;
}

const cellInputClass =
  'w-full h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';

const FloorProgressTrackerTable = ({
  rows,
  onAddRow,
  onUpdateRow,
  onRemoveRow,
}: FloorProgressTrackerTableProps) => {
  return (
    <div className="p-4 space-y-3 bg-white">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-gray-800">
          Floor-wise Progress Tracker
        </h4>
        <button
          type="button"
          onClick={onAddRow}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#60337C] hover:underline"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Floor Range</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[700px]">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
              <th className="py-2 pr-2">Floor Range / No</th>
              <th className="py-2 px-2">Current Stage</th>
              <th className="py-2 px-2">% Completion</th>
              <th className="py-2 px-2">Last Updated</th>
              <th className="py-2 px-2">Notes</th>
              <th className="py-2 pl-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((row, idx) => (
              <tr key={row.id}>
                <td className="py-2.5 pr-2">
                  <input
                    type="text"
                    placeholder="e.g., 1-5"
                    value={row.floorRange}
                    onChange={(e) =>
                      onUpdateRow(row.id, 'floorRange', e.target.value)
                    }
                    className={cellInputClass}
                  />
                </td>
                <td className="py-2.5 px-2">
                  <select
                    aria-label={`Current stage for row ${idx + 1}`}
                    value={row.stage}
                    onChange={(e) =>
                      onUpdateRow(
                        row.id,
                        'stage',
                        e.target.value as ConstructionStageOption | ''
                      )
                    }
                    className={cellInputClass}
                  >
                    <option value="">Select</option>
                    {CONSTRUCTION_STAGE_OPTIONS.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-2.5 px-2">
                  <div className="flex items-center gap-2 min-w-[150px]">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      aria-label={`Completion percentage for row ${idx + 1}`}
                      value={row.completion}
                      onChange={(e) =>
                        onUpdateRow(row.id, 'completion', Number(e.target.value))
                      }
                      className="flex-1 accent-[#60337C]"
                    />
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={row.completion}
                        onChange={(e) => {
                          const val = Math.min(
                            100,
                            Math.max(0, Number(e.target.value) || 0)
                          );
                          onUpdateRow(row.id, 'completion', val);
                        }}
                        className="w-14 h-8 px-2 rounded-md border border-gray-200 text-xs text-center"
                      />
                      <span className="text-gray-500">%</span>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-2">
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={row.lastUpdated}
                    onChange={(e) =>
                      onUpdateRow(row.id, 'lastUpdated', e.target.value)
                    }
                    className={cellInputClass}
                  />
                </td>
                <td className="py-2.5 px-2">
                  <input
                    type="text"
                    placeholder="Optional notes"
                    value={row.notes}
                    onChange={(e) => onUpdateRow(row.id, 'notes', e.target.value)}
                    className={cellInputClass}
                  />
                </td>
                <td className="py-2.5 pl-2 text-right">
                  <button
                    type="button"
                    aria-label={`Delete floor row ${idx + 1}`}
                    onClick={() => onRemoveRow(row.id)}
                    className="p-1.5 rounded-md text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FloorProgressTrackerTable;
