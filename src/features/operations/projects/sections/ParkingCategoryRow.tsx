import { useState } from 'react';
import { ChevronDown, Plus, Search, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type {
  ParkingCategoryConfig,
  ParkingTypeOption,
} from '@/features/operations/projects/parkingAmenitiesTypes';

interface ParkingCategoryRowProps {
  label: string;
  config: ParkingCategoryConfig;
  parkingTypes: ParkingTypeOption[];
  onToggleEnabled: (enabled: boolean) => void;
  onToggleType: (typeId: string) => void;
  onChangeCount: (count: string) => void;
  onOpenAddType: () => void;
}

const ParkingCategoryRow = ({
  label,
  config,
  parkingTypes,
  onToggleEnabled,
  onToggleType,
  onChangeCount,
  onOpenAddType,
}: ParkingCategoryRowProps) => {
  const [typeSearch, setTypeSearch] = useState('');

  const filteredTypes = parkingTypes.filter((t) =>
    t.name.toLowerCase().includes(typeSearch.trim().toLowerCase())
  );

  const selectedOptions = parkingTypes.filter((t) =>
    config.selectedTypeIds.includes(t.id)
  );

  return (
    <tr className="align-top">
      <td className="py-3.5 pr-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-800 cursor-pointer">
          <input
            type="checkbox"
            checked={config.enabled}
            onChange={(e) => onToggleEnabled(e.target.checked)}
            className="rounded border-gray-300"
          />
          <span>{label}</span>
        </label>
      </td>

      <td className="py-3.5 px-3 space-y-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              disabled={!config.enabled}
              className="w-full h-8 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 inline-flex items-center justify-between hover:bg-gray-50 disabled:opacity-50"
            >
              <span>Select Parking Type</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64 p-2 space-y-1">
            <div className="relative mb-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search parking types..."
                value={typeSearch}
                onChange={(e) => setTypeSearch(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                className="w-full h-7 pl-8 pr-2 rounded border border-gray-200 text-xs focus:outline-none"
              />
            </div>
            {filteredTypes.map((type) => (
              <DropdownMenuCheckboxItem
                key={type.id}
                checked={config.selectedTypeIds.includes(type.id)}
                onCheckedChange={() => onToggleType(type.id)}
                className="flex items-center justify-between text-xs"
              >
                <span>{type.name}</span>
                <span className="text-[11px] text-gray-500 ml-2">
                  {type.price}
                </span>
              </DropdownMenuCheckboxItem>
            ))}
            <button
              type="button"
              onClick={onOpenAddType}
              className="w-full mt-1 pt-1.5 border-t border-gray-100 text-left px-2 py-1 text-xs font-semibold text-[#60337C] hover:bg-purple-50 rounded inline-flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              <span>Add New Parking Type</span>
            </button>
          </DropdownMenuContent>
        </DropdownMenu>

        {selectedOptions.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {selectedOptions.map((opt) => (
              <span
                key={opt.id}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EDE3F5] text-[#60337C] text-[10px] font-semibold"
              >
                <span>
                  {opt.name} {opt.price}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${opt.name}`}
                  onClick={() => onToggleType(opt.id)}
                  className="hover:text-red-600"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
          </div>
        )}
        <p className="text-[10px] text-gray-400">Pricing varies by type</p>
      </td>

      <td className="py-3.5 px-3">
        <input
          type="number"
          disabled={!config.enabled}
          value={config.count}
          onChange={(e) => onChangeCount(e.target.value)}
          className="w-24 h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-200 disabled:opacity-50"
        />
      </td>

      <td className="py-3.5 pl-3">
        <span className="inline-block px-3 py-1 rounded-md border border-gray-200 bg-gray-50 text-[11px] text-gray-500">
          Varies by type
        </span>
      </td>
    </tr>
  );
};

export default ParkingCategoryRow;
