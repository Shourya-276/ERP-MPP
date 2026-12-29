import { Car, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import type { ParkingSlotItem } from '../../types/tlInventory.types';

interface TlCarInventorySectionProps {
  activeFilter: 'All' | 'Unsold' | 'Sold' | 'Tenant';
  onChangeFilter: (val: 'All' | 'Unsold' | 'Sold' | 'Tenant') => void;
  premiumSlots: ParkingSlotItem[];
  regularSlots: ParkingSlotItem[];
}

const SLOT_STYLE: Record<ParkingSlotItem['status'], string> = {
  Unsold: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]',
  Tenant: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
  Sold: 'bg-[#F0F7FF] border-[#BFDBFE] text-[#1D4ED8]',
};

const FILTER_PILLS: Array<{ label: 'Unsold' | 'Sold' | 'Tenant'; pillClass: string }> = [
  { label: 'Unsold', pillClass: 'bg-[#C7F5DF] text-[#047857]' },
  { label: 'Sold', pillClass: 'bg-[#E2E8F0] text-[#475569]' },
  { label: 'Tenant', pillClass: 'bg-[#FEF08A] text-[#A16207]' },
];

const TlCarInventorySection = ({
  activeFilter,
  onChangeFilter,
  premiumSlots,
  regularSlots,
}: TlCarInventorySectionProps) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_PILLS.map((pill) => (
          <button
            key={pill.label}
            type="button"
            onClick={() => onChangeFilter(activeFilter === pill.label ? 'All' : pill.label)}
            className={cn(
              'px-3.5 py-1 rounded-full text-xs font-bold transition-all',
              pill.pillClass,
              activeFilter === pill.label && 'ring-2 ring-[#4A1D59] ring-offset-1'
            )}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-4 pt-1">
        <div className="space-y-3 lg:border-r lg:border-gray-100 lg:pr-4">
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <span className="font-bold text-[#1E142D]">
              Premium <span className="font-normal text-gray-500">: 196</span>
            </span>
            <span className="text-[11px] font-bold text-gray-600 space-x-2">
              <span>SOLD : 114</span>
              <span>UNSOLD : 3</span>
              <span>TENANT : 79</span>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {premiumSlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => toast.info(`Premium Slot ${slot.code} — Status: ${slot.status}`)}
                className={cn(
                  'h-10 px-3 rounded-lg border flex items-center justify-between text-xs font-semibold transition-opacity hover:opacity-90',
                  SLOT_STYLE[slot.status]
                )}
              >
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 opacity-70" />
                  {slot.code}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-gray-500">
                  {slot.isXl && 'XL'}
                  <Car className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <span className="font-bold text-[#1E142D]">
              Regular <span className="font-normal text-gray-500">: 40</span>
            </span>
            <span className="text-[11px] font-bold text-gray-600 space-x-2">
              <span>SOLD : 25</span>
              <span>UNSOLD : 15</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {regularSlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => toast.info(`Regular Slot ${slot.code} — Status: ${slot.status}`)}
                className={cn(
                  'h-10 px-3 rounded-lg border flex items-center justify-between text-xs font-semibold transition-opacity hover:opacity-90',
                  SLOT_STYLE[slot.status]
                )}
              >
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 opacity-70" />
                  {slot.code}
                </span>
                <Car className="w-3.5 h-3.5 text-gray-500" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TlCarInventorySection;
