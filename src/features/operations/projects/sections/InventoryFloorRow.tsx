import { Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  InventoryCardTone,
  InventoryFloor,
} from '@/features/operations/projects/inventoryTypes';

interface InventoryFloorRowProps {
  floor: InventoryFloor;
  onOpenAddSeries: (floorId: string) => void;
  onRemoveCard: (floorId: string, cardId: string) => void;
}

const CARD_TONE_STYLES: Record<
  InventoryCardTone,
  { wrapper: string; title: string; value: string }
> = {
  green: {
    wrapper: 'bg-emerald-50/70 border-emerald-200',
    title: 'text-[#008236]',
    value: 'text-[#008236]',
  },
  red: {
    wrapper: 'bg-red-50/70 border-red-200',
    title: 'text-[#C10007]',
    value: 'text-[#C10007]',
  },
  yellow: {
    wrapper: 'bg-amber-50/70 border-amber-200',
    title: 'text-[#A65F00]',
    value: 'text-[#A65F00]',
  },
  purple: {
    wrapper: 'bg-purple-50/70 border-purple-200',
    title: 'text-[#8200DB]',
    value: 'text-[#8200DB]',
  },
  gray: {
    wrapper: 'bg-slate-50 border-gray-200',
    title: 'text-gray-700',
    value: 'text-gray-700',
  },
};

const InventoryFloorRow = ({
  floor,
  onOpenAddSeries,
  onRemoveCard,
}: InventoryFloorRowProps) => {
  return (
    <tr
      className={cn(
        'align-top border-b border-gray-100',
        floor.kind === 'Refuge' && 'bg-purple-50/30'
      )}
    >
      <td className="py-3.5 pr-4 w-32">
        <p className="text-xs font-bold text-gray-800">
          {floor.name}
        </p>

        <p className="text-[10px] text-gray-400">
          {floor.kind}
        </p>
      </td>

      <td className="py-3.5">
        <div className="flex flex-wrap items-stretch gap-3">
          {floor.cards.map((card) => {
            const tone = CARD_TONE_STYLES[card.tone];

            return (
              <div
                key={card.id}
                className={cn(
                  'w-40 rounded-lg border p-2.5 text-[10px] space-y-1.5',
                  tone.wrapper
                )}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-1">
                  <div>
                    <p
                      className={cn(
                        'text-[11px] font-bold',
                        tone.title
                      )}
                    >
                      {card.title}
                    </p>

                    <p className={cn(
                        tone.value
                      )}>
                      {card.unitCode}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${card.title}`}
                    onClick={() =>
                      onRemoveCard(floor.id, card.id)
                    }
                    className="p-0.5 rounded text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                {/* Card Details */}
                <div className="space-y-0.5 pt-1 border-t border-black/5">
                  {/* Configuration */}
                  <div className="flex justify-between">
                    <span className={cn(
                        tone.value
                      )}>
                      Config
                    </span>

                    <span
                      className={cn(
                        'font-semibold',
                        tone.value
                      )}
                    >
                      {card.config}
                    </span>
                  </div>

                  {/* Carpet Area */}
                  <div className="flex justify-between">
                    <span className={cn(
                        tone.value
                      )}>
                      Carpet Area
                    </span>

                    <span
                      className={cn(
                        'font-semibold',
                        tone.value
                      )}
                    >
                      {card.carpetArea}
                    </span>
                  </div>

                  {/* Units Per Floor */}
                  <div className="flex justify-between">
                    <span className={cn(
                        tone.value
                      )}>
                      Units/Floor
                    </span>

                    <span
                      className={cn(
                        'font-semibold',
                        tone.value
                      )}
                    >
                      {card.unitsPerFloor}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add Series Button */}
          <button
            type="button"
            onClick={() => onOpenAddSeries(floor.id)}
            className="w-28 min-h-[96px] rounded-lg border border-dashed border-gray-300 bg-white hover:bg-gray-50 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-gray-500 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Series</span>
          </button>
        </div>
      </td>
    </tr>
  );
};

export default InventoryFloorRow;