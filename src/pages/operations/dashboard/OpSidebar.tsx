import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Building2,
  FolderKanban,
  Users,
  Clock,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import salesTeamIllustration from '@/assets/sales-team-illustration.png';

interface OpSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onLogout: () => void;
}

const MAIN_MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, path: '/operations/dashboard' },
  { id: 'developers', label: 'Developers', icon: Building2, path: '/operations/developers' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, path: '/operations/projects' },
  { id: 'teams', label: 'Teams', icon: Users, path: '/operations/teams' },
  { id: 'masters', label: 'Masters', icon: Clock, path: '/operations/masters' },
];

const OpSidebar = ({ collapsed, onToggleCollapse, onLogout }: OpSidebarProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isItemActive = (path?: string) => {
    if (!path) return false;
    if (path === '/operations/developers') {
      return pathname.startsWith('/operations/developers');
    }
    if (path === '/operations/projects') {
      return pathname.startsWith('/operations/projects');
    }
    if (path === '/operations/teams') {
      return pathname.startsWith('/operations/teams');
    }
    if (path === '/operations/masters') {
      return pathname.startsWith('/operations/masters');
    }
    return pathname === path;
  };
  return (
    <aside
      className={cn(
        'bg-white border-r border-gray-200 flex flex-col justify-between shrink-0 h-full overflow-y-auto transition-all duration-200',
        collapsed ? 'w-[72px]' : 'w-56'
      )}
    >
      <div className="p-3 space-y-5">
        <div className="flex items-center justify-between px-2 pt-1">
          {!collapsed && (
            <span className="text-[11px] font-semibold text-gray-400">Main Menu</span>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[#371D45] transition-colors ml-auto"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        <nav aria-label="Operations navigation" className="space-y-1">
          {MAIN_MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isItemActive(item.path);
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.path ? () => navigate(item.path) : undefined}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors',
                  active
                    ? 'bg-[#EDE3F5] text-[#371D45] font-bold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#371D45]',
                  collapsed && 'justify-center px-2'
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="pt-2 border-t border-gray-100 space-y-1">
          {!collapsed && (
            <span className="block px-2 pb-1 text-[11px] font-semibold text-gray-400">
              Others
            </span>
          )}
          <button
            type="button"
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:text-[#371D45] transition-colors',
              collapsed && 'justify-center px-2'
            )}
          >
            <Settings className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-50 transition-colors',
              collapsed && 'justify-center px-2'
            )}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="mt-auto p-4 pt-2 flex justify-center shrink-0">
          <img
            src={salesTeamIllustration}
            alt="Operations team illustration"
            className="w-40 h-auto object-contain"
          />
        </div>
      )}
    </aside>
  );
};

export default OpSidebar;
