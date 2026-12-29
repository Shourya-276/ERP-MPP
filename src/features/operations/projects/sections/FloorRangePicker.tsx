import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { formatFloorRange } from '@/features/operations/projects/scaleStructureTypes';

interface FloorRangePickerProps {
  maxFloors: number;
  floorStart?: number | null;
  floorEnd?: number | null;
  onChangeRange: (start: number | null, end: number | null) => void;
  className?: string;
}

const FloorRangePicker = ({
  maxFloors,
  floorStart,
  floorEnd,
  onChangeRange,
  className,
}: FloorRangePickerProps) => {
  const [open, setOpen] = useState(false);
  const [awaitingEnd, setAwaitingEnd] = useState(false);

  const safeMax = Math.max(0, Math.floor(maxFloors));
  const label = formatFloorRange(floorStart, floorEnd) || 'Select floors';

  const hasRange = floorStart != null && floorEnd != null;
  const low = hasRange ? Math.min(floorStart, floorEnd) : null;
  const high = hasRange ? Math.max(floorStart, floorEnd) : null;

  const handleToggleFloor = (floor: number) => {
    if (!awaitingEnd || floorStart == null) {
      onChangeRange(floor, floor);
      setAwaitingEnd(true);
      return;
    }

    const nextStart = Math.min(floorStart, floor);
    const nextEnd = Math.max(floorStart, floor);
    onChangeRange(nextStart, nextEnd);
    setAwaitingEnd(false);
  };

  const handleClear = () => {
    onChangeRange(null, null);
    setAwaitingEnd(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) setAwaitingEnd(false);
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Select floor range"
          className={cn(
            'w-full h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-left flex items-center justify-between gap-2 hover:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-200',
            hasRange ? 'text-gray-800 font-medium' : 'text-gray-400',
            className
          )}
        >
          <span className="truncate">{label}</span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        </button>
      </PopoverTrigger>

      <PopoverContent align="start" className="w-64 p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold text-gray-700">
            Floor Selection
          </p>
          {hasRange && (
            <button
              type="button"
              onClick={handleClear}
              className="text-[10px] font-semibold text-red-500 hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {safeMax <= 0 ? (
          <p className="text-[11px] text-gray-400 py-2">
            Enter <strong>Number of Floors</strong> above first.
          </p>
        ) : (
          <>
            <p className="text-[10px] text-gray-500">
              {awaitingEnd && floorStart != null
                ? `Start: Floor ${floorStart}. Click end floor to select range.`
                : 'Click a start floor, then click an end floor (e.g. 1 then 10).'}
            </p>
            <div className="grid grid-cols-5 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
              {Array.from({ length: safeMax }, (_, i) => i + 1).map((floor) => {
                const isChecked =
                  low != null && high != null && floor >= low && floor <= high;
                return (
                  <label
                    key={floor}
                    className={cn(
                      'flex items-center justify-center gap-1 h-7 rounded border text-[11px] font-medium cursor-pointer select-none transition-colors',
                      isChecked
                        ? 'bg-[#60337C] text-white border-[#60337C]'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleFloor(floor)}
                      className="sr-only"
                    />
                    <span>{floor}</span>
                  </label>
                );
              })}
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default FloorRangePicker;
