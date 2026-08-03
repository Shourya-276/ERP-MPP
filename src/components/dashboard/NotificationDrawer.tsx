import React, { useState, useRef, useEffect } from 'react';
import { X, SlidersHorizontal, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export interface NotificationItem {
  id: string;
  senderRole?: string;
  senderName?: string;
  actionText: string;
  highlightText: string;
  description: string;
  time: string;
  status: 'New' | 'Pending';
  type: 'task' | 'announcement';
  section: 'Today' | 'This week';
  avatarUrl?: string;
  avatarFallback: string;
}

const initialNotifications: NotificationItem[] = [
  // Task List - Today
  {
    id: 'n1',
    senderRole: 'Team Leader',
    actionText: 'has assigned you a',
    highlightText: 'Calling Task',
    description: 'You need to do a follow up call on Shruti Patil',
    time: '13m ago',
    status: 'New',
    type: 'task',
    section: 'Today',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    avatarFallback: 'TL',
  },
  {
    id: 'n2',
    senderRole: 'Team Leader',
    actionText: 'has assigned you a',
    highlightText: 'Follow Up Task',
    description: 'You need to do a follow up call on Shruti Patil',
    time: '48m ago',
    status: 'New',
    type: 'task',
    section: 'Today',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    avatarFallback: 'TL',
  },

  // Task List - This week
  {
    id: 'n3',
    senderRole: 'AGM',
    actionText: 'has assigned you a',
    highlightText: 'Lead',
    description: 'You need to do a follow up call on Shruti Patil',
    time: '1d ago',
    status: 'Pending',
    type: 'task',
    section: 'This week',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
    avatarFallback: 'AGM',
  },
  {
    id: 'n4',
    senderRole: 'AGM',
    actionText: 'has assigned you a',
    highlightText: 'Calling Task',
    description: 'You need to do a follow up call on Shruti Patil',
    time: '2d ago',
    status: 'Pending',
    type: 'task',
    section: 'This week',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
    avatarFallback: 'AGM',
  },

  // Announcements
  {
    id: 'n5',
    senderRole: 'HR Manager',
    actionText: 'posted an announcement',
    highlightText: 'Weekly Target Achieved',
    description: 'Sales team completed 50 site visits this week.',
    time: '2h ago',
    status: 'New',
    type: 'announcement',
    section: 'Today',
    avatarFallback: 'HR',
  },
  {
    id: 'n6',
    senderRole: 'VP Sales',
    actionText: 'scheduled a meeting',
    highlightText: 'Monthly Review',
    description: 'All sales executives required to attend.',
    time: '1d ago',
    status: 'Pending',
    type: 'announcement',
    section: 'This week',
    avatarFallback: 'VP',
  },
];

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationDrawer: React.FC<NotificationModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'task' | 'announcement'>('task');
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const modalRef = useRef<HTMLDivElement>(null);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDismiss = (id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredItems = notifications.filter((item) => item.type === activeTab);
  const todayItems = filteredItems.filter((item) => item.section === 'Today');
  const weekItems = filteredItems.filter((item) => item.section === 'This week');

  const announcementCount = notifications.filter((item) => item.type === 'announcement').length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end items-start pt-16 pr-4 sm:pr-6 pointer-events-none">
      {/* Semi-transparent Overlay Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-2xs transition-opacity animate-in fade-in-50 pointer-events-auto"
        onClick={onClose}
      />

      {/* Small Compact Floating Modal Card Popup */}
      <div
        ref={modalRef}
        className="relative w-full max-w-[340px] bg-white rounded-2xl p-4 shadow-xl z-50 max-h-[calc(100vh-80px)] overflow-y-auto border border-gray-100 animate-in fade-in-50 zoom-in-95 pointer-events-auto mt-1"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#351C43] tracking-tight">Notifications</h2>
            <p className="text-xs font-medium text-gray-500 mt-0.5">
              You have{' '}
              <strong className="text-[#351C43] font-bold">
                {activeTab === 'task' ? `${todayItems.length} tasks` : `${filteredItems.length} announcements`}
              </strong>{' '}
              today.
            </p>
          </div>

          <button
            className="w-8 h-8 rounded-full bg-[#E9D4FF] hover:bg-[#DAB2FF] flex items-center justify-center text-[#4A1D59] transition-colors shrink-0 shadow-2xs"
            title="Filter Settings"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Tabs: Task List & Announcement */}
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setActiveTab('task')}
            className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all ${
              activeTab === 'task'
                ? 'bg-[#5A2968] text-white shadow-2xs'
                : 'bg-[#F3E8FF] text-[#5A2968] hover:bg-[#EADBFF]'
            }`}
          >
            Task List
          </button>

          <button
            onClick={() => setActiveTab('announcement')}
            className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all flex items-center gap-1.5 ${
              activeTab === 'announcement'
                ? 'bg-[#5A2968] text-white shadow-2xs'
                : 'bg-[#F3E8FF] text-[#5A2968] hover:bg-[#EADBFF]'
            }`}
          >
            <span>Announcement</span>
            {announcementCount > 0 && (
              <span className="w-3.5 h-3.5 rounded-full bg-[#DC2626] text-white text-[9px] font-extrabold flex items-center justify-center shrink-0">
                {announcementCount}
              </span>
            )}
          </button>
        </div>

        {/* Section: Today */}
        {todayItems.length > 0 && (
          <div className="mb-4">
            <h3 className="text-sm font-bold text-[#351C43] mb-2">Today</h3>
            <div className="bg-[#F6F0FD] rounded-xl overflow-hidden border border-purple-100/60 divide-y divide-purple-100/50">
              {todayItems.map((item) => (
                <NotificationItemRow key={item.id} item={item} onDismiss={handleDismiss} />
              ))}
            </div>
          </div>
        )}

        {/* Section: This week */}
        {weekItems.length > 0 && (
          <div className="mb-1">
            <h3 className="text-sm font-bold text-[#351C43] mb-2">This week</h3>
            <div className="bg-[#FFFDEB] rounded-xl overflow-hidden border border-amber-100/60 divide-y divide-amber-100/50">
              {weekItems.map((item) => (
                <NotificationItemRow key={item.id} item={item} onDismiss={handleDismiss} />
              ))}
            </div>
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="py-8 text-center text-gray-400">
            <Bell className="w-8 h-8 mx-auto mb-1.5 text-purple-300" />
            <p className="text-xs font-bold text-gray-600">No notifications</p>
            <p className="text-[11px] text-gray-400">You have completed all items!</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Item Row Component
const NotificationItemRow: React.FC<{
  item: NotificationItem;
  onDismiss: (id: string) => void;
}> = ({ item, onDismiss }) => {
  const isNew = item.status === 'New';

  return (
    <div className="p-2.5 flex items-start justify-between relative hover:bg-black/5 transition-colors group">
      <div className="flex items-start gap-2 flex-1 min-w-0 pr-1">
        {/* Red dot indicator */}
        <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0 mt-1.5" />

        {/* Avatar */}
        <Avatar className="w-7 h-7 rounded-full border border-white shadow-2xs shrink-0 mt-0.5">
          {item.avatarUrl && <AvatarImage src={item.avatarUrl} alt={item.senderRole || 'Avatar'} />}
          <AvatarFallback className="bg-purple-200 text-purple-900 font-bold text-[10px]">
            {item.avatarFallback}
          </AvatarFallback>
        </Avatar>

        {/* Text Details */}
        <div className="flex-1 min-w-0">
          <p className="text-[11px] text-gray-700 leading-snug">
            {item.senderRole && (
              <span className="font-bold text-[#5A2968] mr-1">[{item.senderRole}]</span>
            )}
            <span className="font-medium text-gray-800">{item.actionText} </span>
            <span className="font-extrabold text-[#5A2968]">{item.highlightText}</span>
          </p>

          <p className="text-[10px] text-gray-500 font-medium leading-normal mt-0.5">{item.description}</p>
          <p className="text-[9px] font-semibold text-gray-400 mt-0.5">{item.time}</p>
        </div>
      </div>

      {/* Top right Badge & Dismiss */}
      <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
        <span
          className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
            isNew ? 'bg-[#5A2968] text-white' : 'bg-[#D97706] text-white'
          }`}
        >
          {item.status}
        </span>
        <button
          onClick={() => onDismiss(item.id)}
          className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 rounded-full"
          title="Dismiss notification"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default NotificationDrawer;
