import type { ReactNode } from 'react';
import { Search, Moon, Bell } from 'lucide-react';
import megaplexLogo from '@/assets/megaplex-logo.png';
import saraIllustration from '@/assets/sara-illustration.png';

interface OpHeaderProps {
  userName?: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  onNotificationsClick?: () => void;
  mobileActions?: ReactNode;
}

const OpHeader = ({
  userName,
  searchQuery,
  onSearchChange,
  onNotificationsClick,
  mobileActions,
}: OpHeaderProps) => {
  const isEditableSearch = typeof onSearchChange === 'function';

  return (
    <header className="h-16 bg-gradient-to-b from-[#2D1B4E] to-[#4A3066] px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-2.5 shrink-0">
        <img
          src={megaplexLogo}
          alt="Megaplex Prime"
          className="h-9 w-auto object-contain"
        />
      </div>

      <div className="hidden md:flex items-center justify-center flex-1 mx-6">
        <div className="relative w-full max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2D1B4E] pointer-events-none" />
          <input
            type="text"
            readOnly={!isEditableSearch}
            value={isEditableSearch ? searchQuery ?? '' : undefined}
            onChange={
              isEditableSearch ? (e) => onSearchChange(e.target.value) : undefined
            }
            aria-label="Search by Lead Name, Project, Team"
            placeholder="Search by Lead Name, Project, Team"
            className="w-full h-9 pl-10 pr-4 rounded-full bg-[#E2E8F0] text-xs text-[#2D1B4E] placeholder:text-[#475569] focus:outline-none"
          />
        </div>
      </div>

      <div className={mobileActions ? 'hidden md:flex items-center gap-2.5 shrink-0' : 'flex items-center gap-2.5 shrink-0'}>
        <button
          type="button"
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-xl bg-[#EBF0F3] text-[#2D1B4E] flex items-center justify-center shadow-sm hover:bg-white transition-colors"
        >
          <Moon className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          onClick={onNotificationsClick}
          className="relative w-9 h-9 rounded-xl bg-[#EBF0F3] text-[#2D1B4E] flex items-center justify-center shadow-sm hover:bg-white transition-colors"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-red-500" />
        </button>
        <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/80 bg-purple-200">
          <img
            src={saraIllustration}
            alt={userName || 'User avatar'}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {mobileActions}
    </header>
  );
};

export default OpHeader;
