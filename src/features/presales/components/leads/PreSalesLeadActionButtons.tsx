import {
  FilePenLine,
  FileText,
  History,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeadActionTarget {
  id: string;
  leadName: string;
}

interface PreSalesLeadActionButtonsProps<T extends LeadActionTarget> {
  lead: T;
  onAction: (action: string, lead: T) => void;
  variant?: 'table' | 'mobile';
  showDelete?: boolean;
}

const ACTION_CONFIG = [
  { key: 'Edit', icon: FilePenLine, color: 'text-emerald-500 hover:bg-emerald-50' },
  { key: 'Notes', icon: FileText, color: 'text-lime-600 hover:bg-lime-50' },
  { key: 'History', icon: History, color: 'text-amber-500 hover:bg-amber-50' },
  { key: 'WhatsApp', icon: MessageCircle, color: 'text-green-500 hover:bg-green-50' },
  { key: 'Call', icon: Phone, color: 'text-sky-500 hover:bg-sky-50' },
  { key: 'Delete', icon: Trash2, color: 'text-red-500 hover:bg-red-50' },
] as const;

const PreSalesLeadActionButtons = <T extends LeadActionTarget>({
  lead,
  onAction,
  variant = 'table',
  showDelete = false,
}: PreSalesLeadActionButtonsProps<T>) => {
  const actions = showDelete
    ? ACTION_CONFIG
    : ACTION_CONFIG.filter(({ key }) => key !== 'Delete');

  return (
    <div
      className={cn(
        'flex items-center',
        variant === 'mobile' ? 'justify-around w-full' : 'justify-center gap-2'
      )}
    >
      {actions.map(({ key, icon: Icon, color }) => (
        <button
          key={key}
          type="button"
          title={key}
          aria-label={`${key} ${lead.leadName}`}
          onClick={(e) => {
            e.stopPropagation();
            onAction(key, lead);
          }}
          className={cn(
            'rounded-lg transition-colors',
            variant === 'mobile' ? 'p-1.5' : 'p-1',
            key === 'Call' && 'lg:hidden',
            color
          )}
        >
          <Icon className={variant === 'mobile' ? 'w-[18px] h-[18px]' : 'w-4 h-4'} />
        </button>
      ))}
    </div>
  );
};

export default PreSalesLeadActionButtons;
