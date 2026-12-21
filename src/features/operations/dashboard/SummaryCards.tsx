import { Building2, FolderKanban, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SummaryCardItem } from '@/features/operations/shared/types';

interface SummaryCardsProps {
  cards: SummaryCardItem[];
}

const ACCENT_STYLES: Record<
  SummaryCardItem['accent'],
  { border: string; iconBg: string; text: string }
> = {
  purple: {
    border: 'border-purple-200',
    iconBg: 'bg-purple-50 text-[#7C3AED]',
    text: 'text-[#7C3AED]',
  },
  blue: {
    border: 'border-blue-200',
    iconBg: 'bg-blue-50 text-blue-600',
    text: 'text-blue-600',
  },
  teal: {
    border: 'border-teal-200',
    iconBg: 'bg-teal-50 text-teal-600',
    text: 'text-teal-600',
  },
};

function renderCardIcon(id: string) {
  if (id === 'projects') return <FolderKanban className="w-5 h-5" />;
  if (id === 'developers') return <Building2 className="w-5 h-5" />;
  return <Users className="w-5 h-5" />;
}

const SummaryCards = ({ cards }: SummaryCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card) => {
        const style = ACCENT_STYLES[card.accent];
        const total = card.approved + card.pending + card.unapproved;

        return (
          <div
            key={card.id}
            className={cn(
              'bg-white rounded-2xl p-5 border shadow-sm space-y-3',
              style.border
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                  style.iconBg
                )}
              >
                {renderCardIcon(card.id)}
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500">{card.title}</p>
                <p className={cn('text-2xl font-extrabold', style.text)}>{total}</p>
              </div>
            </div>

            <div
              className={cn(
                'flex items-center justify-between text-[11px] font-semibold pt-2.5 border-t',
                style.border
              )}
            >
              <span className={style.text}>Approved: {card.approved}</span>
              <span className={style.text}>Pending: {card.pending}</span>
              <span className={style.text}>Unapproved: {card.unapproved}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
