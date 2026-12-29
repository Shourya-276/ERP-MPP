import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  formatSeriesColumnSummary,
  type SeriesRow,
} from '@/features/operations/projects/scaleStructureTypes';
import FloorRangePicker from './FloorRangePicker';

interface SeriesPlanTableProps {
  title: string;
  maxFloors: number;
  series: SeriesRow[];
  onAddSeries: () => string | void;
  onUpdateSeries: (id: string, patch: Partial<Omit<SeriesRow, 'id'>>) => void;
  onRemoveSeries: (id: string) => void;
}

const cellInputClass =
  'w-full h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200';

const activeCellInputClass =
  'w-full h-8 px-2.5 rounded-md border border-[#93B4FD] bg-white text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-200';

const SeriesPlanTable = ({
  title,
  maxFloors,
  series,
  onAddSeries,
  onUpdateSeries,
  onRemoveSeries,
}: SeriesPlanTableProps) => {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);

  const totalApartments = series.reduce(
    (sum, row) => sum + (Number(row.apartments) || 0),
    0
  );

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-xs font-bold text-[#1a1a1a]">{title}</h4>
          <p className="text-[11px] text-gray-500">
            Configure apartment types, carpet area, and floor range for this wing
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const createdId = onAddSeries();
            if (createdId) {
              setEditingRowId(createdId);
            }
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#4A1D59] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Series</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[780px]">
          <thead>
            <tr className="bg-[#FFF7CE] text-[11px] font-bold text-[#5C3D00]">
              <th className="py-2.5 px-3 rounded-l-lg w-20">Series No.</th>
              <th className="py-2.5 px-3 w-44">Apartment Configuration</th>
              <th className="py-2.5 px-3 w-40">Carpet Area (in Sqmts)</th>
              <th className="py-2.5 px-3 w-44">Floor Selection</th>
              <th className="py-2.5 px-3 w-52">Column</th>
              <th className="py-2.5 px-3 w-36">Number of Apartment</th>
              <th className="py-2.5 px-3 text-right rounded-r-lg w-20">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {series.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-6 text-center text-[11px] text-gray-400"
                >
                  No series added yet. Click &ldquo;+ Add Series&rdquo; to
                  configure one.
                </td>
              </tr>
            ) : (
              series.map((row, idx) => {
                const isEditing = row.id === editingRowId;
                const inputClass = isEditing
                  ? activeCellInputClass
                  : cellInputClass;

                return (
                  <tr
                    key={row.id}
                    className={cn(isEditing && 'bg-[#EEF2FF]/70')}
                  >
                    <td className="py-2.5 px-3 font-semibold text-gray-600">
                      {idx + 1}
                    </td>
                    <td className="py-2.5 px-3">
                      <select
                        aria-label="Apartment Configuration"
                        value={row.configuration}
                        onChange={(e) =>
                          onUpdateSeries(row.id, {
                            configuration: e.target.value,
                          })
                        }
                        className={inputClass}
                      >
                        <option value="">Select Config...</option>
                        <option value="1RK">1RK</option>
                        <option value="1BHK">1BHK</option>
                        <option value="1.5BHK">1.5BHK</option>
                        <option value="2BHK">2BHK</option>
                        <option value="3BHK">3BHK</option>
                        <option value="4BHK">4BHK</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        placeholder="Enter Carpet Area"
                        value={row.carpetArea}
                        onChange={(e) =>
                          onUpdateSeries(row.id, { carpetArea: e.target.value })
                        }
                        className={inputClass}
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <FloorRangePicker
                        maxFloors={maxFloors}
                        floorStart={row.floorStart}
                        floorEnd={row.floorEnd}
                        onChangeRange={(start, end) =>
                          onUpdateSeries(row.id, {
                            floorStart: start,
                            floorEnd: end,
                          })
                        }
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="h-8 px-2.5 rounded-md border border-gray-200 bg-gray-50 flex items-center text-[11px] font-medium text-gray-700 truncate">
                        {formatSeriesColumnSummary(row)}
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="number"
                        value={row.apartments}
                        onChange={(e) =>
                          onUpdateSeries(row.id, { apartments: e.target.value })
                        }
                        className={inputClass}
                      />
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        {isEditing && (
                          <button
                            type="button"
                            aria-label={`Confirm series ${idx + 1}`}
                            onClick={() => setEditingRowId(null)}
                            className="p-1.5 rounded-md bg-[#60337C] text-white hover:bg-[#4A1D59]"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label={`Delete series ${idx + 1}`}
                          onClick={() => {
                            if (isEditing) setEditingRowId(null);
                            onRemoveSeries(row.id);
                          }}
                          className="p-1.5 rounded-md text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] font-semibold text-gray-600">
        Total Entries: {series.length} | Total Apartments: {totalApartments}
      </p>
    </div>
  );
};

export default SeriesPlanTable;
