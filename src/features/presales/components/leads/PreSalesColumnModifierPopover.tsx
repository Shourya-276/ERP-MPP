import { Check, Columns3, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { COLUMN_MODIFIER_OPTIONS } from '@/features/presales/constants/presalesLeads.constants';

interface ColumnOption<T extends string> {
  id: T;
  label: string;
}

interface PreSalesColumnModifierPopoverProps<T extends string> {
  visibleColumns: T[];
  onToggleColumn: (columnId: T) => void;
  onClearAll: () => void;
  onSelectAll: () => void;
  options?: Array<ColumnOption<T>>;
}

const PreSalesColumnModifierPopover = <T extends string>({
  visibleColumns,
  onToggleColumn,
  onClearAll,
  onSelectAll,
  options,
}: PreSalesColumnModifierPopoverProps<T>) => {
  const columnOptions = (options ?? COLUMN_MODIFIER_OPTIONS) as Array<ColumnOption<T>>;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="h-9 px-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <Columns3 className="w-3.5 h-3.5 text-gray-600" />
          <span>Column Modifier</span>
        </button>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="end"
        sideOffset={6}
        avoidCollisions={false}
        className="w-56 max-h-[min(440px,65vh)] overflow-y-auto p-3.5 rounded-2xl bg-white shadow-xl border border-gray-100"
      >
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#60337C]">
            <Settings className="w-3.5 h-3.5" />
            <span>Column Modifier</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onClearAll}
              className="h-7 rounded-md border border-gray-200 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={onSelectAll}
              className="h-7 rounded-md bg-[#60337C] text-[11px] font-semibold text-white hover:bg-[#4E2866] transition-colors"
            >
              Select All
            </button>
          </div>

          <ScrollArea className="h-[300px] pr-2">
            <div className="space-y-2.5">
              {columnOptions.map((column) => {
                const checked = visibleColumns.includes(column.id);
                return (
                  <button
                    key={column.id}
                    type="button"
                    onClick={() => onToggleColumn(column.id)}
                    className="w-full flex items-center gap-2.5 text-left group"
                  >
                    <span
                      className={cn(
                        'w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0',
                        checked
                          ? 'bg-[#60337C] border-[#60337C] text-white'
                          : 'border-gray-300 bg-white group-hover:border-[#60337C]'
                      )}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span
                      className={cn(
                        'text-xs font-medium',
                        checked ? 'text-[#1E142D] font-semibold' : 'text-gray-600'
                      )}
                    >
                      {column.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default PreSalesColumnModifierPopover;
