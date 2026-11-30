import { Search, Moon, Bell } from 'lucide-react';
import megaplexLogo from '@/assets/megaplex-logo.png';
import saraIllustration from '@/assets/sara-illustration.png';

interface OpHeaderProps {
  userName?: string;
}

const OpHeader = ({ userName }: OpHeaderProps) => {
  return (
    <header className="h-16 bg-[#371D45] px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-2.5 shrink-0">
        <img
          src={megaplexLogo}
          alt="Megaplex Prime"
          className="h-9 w-auto object-contain"
        />
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            readOnly
            aria-label="Search by Lead Name, Project, Team"
            placeholder="Search by Lead Name, Project, Team"
            className="w-full h-9 pl-10 pr-4 rounded-full bg-white text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-full bg-white text-[#371D45] flex items-center justify-center shadow-sm hover:bg-purple-50 transition-colors"
        >
          <Moon className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className="w-9 h-9 rounded-full bg-white text-[#371D45] flex items-center justify-center shadow-sm hover:bg-purple-50 transition-colors"
        >
          <Bell className="w-4 h-4" />
        </button>
        <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/80 bg-purple-200">
          <img
            src={saraIllustration}
            alt={userName || 'User avatar'}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </header>
  );
};

export default OpHeader;
