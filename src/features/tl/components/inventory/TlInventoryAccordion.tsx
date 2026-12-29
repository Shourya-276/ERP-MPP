import type { ReactNode } from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TlInventoryAccordionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

const TlInventoryAccordion = ({
  title,
  isOpen,
  onToggle,
  children,
}: TlInventoryAccordionProps) => {
  return (
    <section
      className={cn(
        'rounded-xl border border-[#F5E6A3] overflow-hidden transition-colors',
        isOpen ? 'bg-white shadow-2xs' : 'bg-[#FFF5CC]'
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FFF5CC] hover:bg-[#FDF0B8] flex items-center justify-between gap-3 text-left transition-colors"
      >
        <span className="text-sm font-bold text-[#1E142D]">{title}</span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#1E142D] shrink-0" />
        ) : (
          <Plus className="w-4 h-4 text-[#1E142D] shrink-0" />
        )}
      </button>

      {isOpen && <div className="p-4 sm:p-5 bg-white border-t border-[#F5E6A3]/60">{children}</div>}
    </section>
  );
};

export default TlInventoryAccordion;
