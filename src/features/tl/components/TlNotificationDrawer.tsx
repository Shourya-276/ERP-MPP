import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TL_NOTIFICATIONS } from '../constants/tl.constants';
import type { TlNotificationItem } from '../types/tl.types';

interface TlNotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const TlNotificationDrawer = ({ isOpen, onClose }: TlNotificationDrawerProps) => {
  const [unreadOnly, setUnreadOnly] = useState(false);

  if (!isOpen) return null;

  const visibleItems = unreadOnly
    ? TL_NOTIFICATIONS.filter((item) => item.unread)
    : TL_NOTIFICATIONS;

  const sections: Array<{ label: 'Today' | 'This week'; items: TlNotificationItem[] }> = [
    { label: 'Today', items: visibleItems.filter((i) => i.section === 'Today') },
    { label: 'This week', items: visibleItems.filter((i) => i.section === 'This week') },
  ];

  const todayCount = TL_NOTIFICATIONS.filter((i) => i.section === 'Today').length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end items-start pt-16 pr-3 sm:pr-6">
      <div className="fixed inset-0 bg-black/20 backdrop-blur-2xs" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-[350px] bg-white rounded-2xl p-4 shadow-xl border border-gray-100 max-h-[calc(100vh-84px)] overflow-y-auto">
        <div className="flex items-start justify-between gap-2 pb-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#2D1B4E]">Notifications</h2>
            <p className="text-xs text-gray-500">
              You have <strong className="text-[#60337C]">{todayCount} notifications</strong> today.
            </p>
          </div>
          <button
            type="button"
            title={unreadOnly ? 'Show all notifications' : 'Filter unread notifications'}
            onClick={() => setUnreadOnly((prev) => !prev)}
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
              unreadOnly ? 'bg-[#60337C] text-white' : 'bg-[#EFE6FF] text-[#60337C] hover:bg-[#E2D4F8]'
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {sections.map(
            (group) =>
              group.items.length > 0 && (
                <div key={group.label} className="space-y-2">
                  <h3 className="text-sm font-bold text-[#2D1B4E]">{group.label}</h3>
                  <div className="divide-y divide-gray-100">
                    {group.items.map((item) => (
                      <div key={item.id} className="py-2.5 flex items-start gap-2.5">
                        <span
                          className={cn(
                            'w-1.5 h-1.5 rounded-full mt-4 shrink-0',
                            item.unread ? 'bg-orange-500' : 'bg-transparent'
                          )}
                        />
                        <img
                          src={item.avatar}
                          alt={item.sender}
                          className="w-9 h-9 rounded-full object-cover shrink-0 border border-gray-100"
                        />
                        <div className="min-w-0 text-xs">
                          <p className="text-gray-800 leading-snug">
                            <span className="font-bold">{item.sender}</span> {item.actionText}{' '}
                            <span className="font-semibold text-[#60337C]">{item.taskTitle}</span>
                          </p>
                          <p className="text-[11px] text-gray-500 mt-0.5 truncate">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
          )}
        </div>
      </aside>
    </div>
  );
};

export default TlNotificationDrawer;
