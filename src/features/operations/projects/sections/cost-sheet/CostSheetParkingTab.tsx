import { Car, Pencil, Trash2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import type { CostSheetParkingOption } from '@/features/operations/projects/costSheetTypes';

interface CostSheetParkingTabProps {
  parkingOptions: CostSheetParkingOption[];
  maxSlots: string;
  allowMultiple: boolean;
  onToggleStatus: (id: string) => void;
  onRemoveOption: (id: string) => void;
  onChangeMaxSlots: (value: string) => void;
  onChangeAllowMultiple: (value: boolean) => void;
}

const CostSheetParkingTab = ({
  parkingOptions,
  maxSlots,
  allowMultiple,
  onToggleStatus,
  onRemoveOption,
  onChangeMaxSlots,
  onChangeAllowMultiple,
}: CostSheetParkingTabProps) => {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 overflow-x-auto">
        <h3 className="text-xs font-bold text-gray-800">Parking Options</h3>
        <table className="w-full text-xs text-left min-w-[640px]">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              <th className="py-2 pr-3">Parking Type</th>
              <th className="py-2 px-3">Category</th>
              <th className="py-2 px-3">Price per Slot</th>
              <th className="py-2 px-3">Available Slots</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 pl-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {parkingOptions.map((opt) => (
              <tr key={opt.id}>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2 font-medium text-gray-800">
                    <span className="w-6 h-6 rounded-md bg-purple-50 text-[#7C3AED] flex items-center justify-center">
                      <Car className="w-3.5 h-3.5" />
                    </span>
                    <span>{opt.parkingType}</span>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded text-[10px] font-semibold',
                      opt.category === 'Premium'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    )}
                  >
                    {opt.category}
                  </span>
                </td>
                <td className="py-3 px-3 font-medium text-gray-800">
                  {opt.pricePerSlot}
                </td>
                <td className="py-3 px-3 text-gray-700">{opt.availableSlots}</td>
                <td className="py-3 px-3">
                  <button
                    type="button"
                    onClick={() => onToggleStatus(opt.id)}
                    className={cn(
                      'px-2.5 py-0.5 rounded-full text-[10px] font-semibold',
                      opt.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-gray-100 text-gray-500'
                    )}
                  >
                    {opt.status}
                  </button>
                </td>
                <td className="py-3 pl-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Toggle status for ${opt.parkingType}`}
                      onClick={() => onToggleStatus(opt.id)}
                      className="p-1 rounded text-gray-500 hover:bg-gray-100"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${opt.parkingType}`}
                      onClick={() => onRemoveOption(opt.id)}
                      className="p-1 rounded text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
        <h3 className="text-xs font-bold text-gray-800">
          Parking Assignment Rules
        </h3>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Maximum parking slots per unit
            </p>
            <p className="text-[11px] text-gray-500">
              Set the maximum number of parking slots a customer can book
            </p>
          </div>
          <input
            type="number"
            value={maxSlots}
            onChange={(e) => onChangeMaxSlots(e.target.value)}
            className="w-16 h-8 px-2.5 rounded-md border border-gray-200 text-xs text-center"
          />
        </div>

        <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
          <div>
            <p className="text-xs font-semibold text-gray-800">
              Allow multiple parking types
            </p>
            <p className="text-[11px] text-gray-500">
              Customer can select different types of parking (e.g. 1 Regular + 1
              Premium)
            </p>
          </div>
          <Switch
            checked={allowMultiple}
            onCheckedChange={onChangeAllowMultiple}
          />
        </div>
      </div>
    </div>
  );
};

export default CostSheetParkingTab;
