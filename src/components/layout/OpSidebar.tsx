import type { ComponentType } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Building2,
  FolderKanban,
  Users,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import salesTeamIllustration from '@/assets/sales-team-illustration.png';

export interface OpSidebarSubItem {
  id: string;
  label: string;
  path: string;
}

export interface OpSidebarNavItem {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  path?: string;
  subItems?: OpSidebarSubItem[];
}

const MastersIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86L7.86 2Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M10.5 6.4a3.2 3.2 0 0 0 .1 5.2v4.8a1.4 1.4 0 0 0 2.8 0v-4.8a3.2 3.2 0 0 0 .1-5.2v2.8h-3V6.4Z"
      fill="currentColor"
      transform="rotate(-45 12 12)"
    />
  </svg>
);

interface OpSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onLogout: () => void;
  menuItems?: OpSidebarNavItem[];
  activeId?: string;
  onSelectItem?: (id: string) => void;
  onOpenSettings?: () => void;
  navLabel?: string;
  illustrationAlt?: string;
  hideOnMobile?: boolean;
  isDrawer?: boolean;
}

const MAIN_MENU_ITEMS: OpSidebarNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, path: '/operations/dashboard' },
  { id: 'developers', label: 'Developers', icon: Building2, path: '/operations/developers' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, path: '/operations/projects' },
  { id: 'teams', label: 'Teams', icon: Users, path: '/operations/teams' },
  { id: 'masters', label: 'Masters', icon: MastersIcon, path: '/operations/masters' },
];

const OpSidebar = ({
  collapsed,
  onToggleCollapse,
  onLogout,
  menuItems = MAIN_MENU_ITEMS,
  activeId,
  onSelectItem,
  onOpenSettings,
  navLabel = 'Operations navigation',
  illustrationAlt = 'Operations team illustration',
  hideOnMobile = false,
  isDrawer = false,
}: OpSidebarProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isItemActive = (item: OpSidebarNavItem) => {
    if (activeId !== undefined) return activeId === item.id;
    const path = item.path;
    if (!path) return false;
    return path === '/operations/dashboard'
      ? pathname === path
      : pathname.startsWith(path);
  };
  return (
    <aside
      className={cn(
        'bg-white border-r border-gray-200 flex-col justify-between shrink-0 h-full overflow-y-auto transition-all duration-200',
        isDrawer ? 'flex w-full border-r-0' : hideOnMobile ? 'hidden md:flex' : 'flex',
        !isDrawer && (collapsed ? 'w-[72px]' : 'w-56')
      )}
    >
      <div className="p-3 space-y-5">
        <div className="flex items-center justify-between px-2 pt-1">
          {!collapsed && (
            <span className="text-[13px] font-semibold text-gray-500">Main Menu</span>
          )}
          {!isDrawer && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[#60337C] transition-colors ml-auto"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        <nav aria-label={navLabel} className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isItemActive(item);
            return (
              <div key={item.id} className="space-y-1">
                <button
                  type="button"
                  onClick={
                    onSelectItem
                      ? () => onSelectItem(item.id)
                      : item.path
                        ? () => navigate(item.path!)
                        : undefined
                  }
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors',
                    active
                      ? 'bg-[#EDE3F5] text-[#60337C] font-bold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-[#60337C]',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
                {!collapsed && active && item.subItems && (
                  <div className="ml-4 pl-3 border-l border-purple-100 space-y-0.5 py-1">
                    {item.subItems.map((sub) => {
                      const subActive = pathname === sub.path;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => navigate(sub.path)}
                          className={cn(
                            'w-full text-left px-2 py-1.5 rounded-lg text-[11px] transition-colors',
                            subActive ? 'font-bold text-[#1E142D]' : 'text-gray-400 hover:text-[#60337C]'
                          )}
                        >
                          {subActive ? `— ${sub.label}` : sub.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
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
            onClick={onOpenSettings}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:text-[#60337C] transition-colors',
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
            alt={illustrationAlt}
            className="w-40 h-auto object-contain"
          />
        </div>
      )}
    </aside>
  );
};

export default OpSidebar;
