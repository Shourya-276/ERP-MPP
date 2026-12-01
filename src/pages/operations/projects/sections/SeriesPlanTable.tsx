import { Plus, Trash2 } from 'lucide-react';
import type { SeriesRow } from '../scaleStructureTypes';

interface SeriesPlanTableProps {
  title: string;
  series: SeriesRow[];
  onAddSeries: () => void;
  onUpdateSeries: (
    id: string,
    key: keyof Omit<SeriesRow, 'id'>,
    value: string
  ) => void;
  onRemoveSeries: (id: string) => void;
}

const cellInputClass =
  'w-full h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200';

const SeriesPlanTable = ({
  title,
  series,
  onAddSeries,
  onUpdateSeries,
  onRemoveSeries,
}: SeriesPlanTableProps) => {
  const totalApartments = series.reduce(
    (sum, row) => sum + (Number(row.apartments) || 0),
    0
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#1a1a1a]">{title}</h3>
          <p className="text-[11px] text-gray-500">
            Configure apartment types and carpet area details for each building
          </p>
        </div>
        <button
          type="button"
          onClick={onAddSeries}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#371D45]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Series</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[680px]">
          <thead>
            <tr className="bg-[#FFF8DB] text-[11px] font-bold text-gray-700">
              <th className="py-2.5 px-3 rounded-l-lg">Series No.</th>
              <th className="py-2.5 px-3">Building Name</th>
              <th className="py-2.5 px-3">Apartment Configuration</th>
              <th className="py-2.5 px-3">Carpet Area (in Sq.mts)</th>
              <th className="py-2.5 px-3">Number of Apartment</th>
              <th className="py-2.5 px-3 text-right rounded-r-lg">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {series.map((row, idx) => (
              <tr key={row.id}>
                <td className="py-2.5 px-3 font-semibold text-gray-600">
                  {idx + 1}
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="text"
                    placeholder="Select Building"
                    value={row.buildingName}
                    onChange={(e) =>
                      onUpdateSeries(row.id, 'buildingName', e.target.value)
                    }
                    className={cellInputClass}
                  />
                </td>
                <td className="py-2.5 px-3">
                  <select
                    aria-label="Apartment Configuration"
                    value={row.configuration}
                    onChange={(e) =>
                      onUpdateSeries(row.id, 'configuration', e.target.value)
                    }
                    className={cellInputClass}
                  >
                    <option value="">Select Config</option>
                    <option value="1RK">1RK</option>
                    <option value="1BHK">1BHK</option>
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
                      onUpdateSeries(row.id, 'carpetArea', e.target.value)
                    }
                    className={cellInputClass}
                  />
                </td>
                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    value={row.apartments}
                    onChange={(e) =>
                      onUpdateSeries(row.id, 'apartments', e.target.value)
                    }
                    className={cellInputClass}
                  />
                </td>
                <td className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    aria-label={`Delete series ${idx + 1}`}
                    onClick={() => onRemoveSeries(row.id)}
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

      <p className="text-[11px] font-semibold text-gray-600">
        Total Entries: {series.length} | Total Apartments: {totalApartments}
      </p>
    </div>
  );
};

export default SeriesPlanTable;
