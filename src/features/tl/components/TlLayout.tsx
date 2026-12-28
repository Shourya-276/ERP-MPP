import { useEffect, useState, type ReactNode } from 'react';
import {
  Bell,
  Building2,
  LayoutGrid,
  Menu,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import OpHeader from '@/components/layout/OpHeader';
import OpSidebar, { type OpSidebarNavItem } from '@/components/layout/OpSidebar';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useAuth } from '@/contexts/AuthContext';
import { getRoleHomeRoute, isRoleAllowed } from '@/features/auth/utils/roleRouting';
import type { TlNavId } from '../types/tl.types';
import TlNotificationDrawer from './TlNotificationDrawer';

interface TlLayoutProps {
  activeNav: TlNavId;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  children: ReactNode;
}

const TL_PROJECT_SUBITEMS = [
  { id: 'project-dashboard', label: 'Project Dashboard', path: '/tl/projects', matchExactOnly: true },
  { id: 'leads', label: 'Leads', path: '/tl/projects/leads' },
  { id: 'site-visit', label: 'Site Visit', path: '/tl/projects/site-visit' },
  { id: 'revisit', label: 'Revisit', path: '/tl/projects/revisit' },
  { id: 'inventory', label: 'Inventory', path: '/tl/projects/inventory' },
  { id: 'rate-chart', label: 'Rate Chart', path: '/tl/projects/rate-chart' },
  { id: 'market-value', label: 'Market Value', path: '/tl/projects/market-value' },
  { id: 'sales-report', label: 'Sales Report', path: '/tl/projects/sales-report' },
  { id: 'payment', label: 'Payment', path: '/tl/projects/payment' },
  { id: 'cancellation', label: 'Cancellation', path: '/tl/projects/cancellation' },
  { id: 'registration', label: 'Registration', path: '/tl/projects/registration' },
];

const TL_MENU_ITEMS: OpSidebarNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, path: '/tl/dashboard' },
  { id: 'projects', label: 'Projects', icon: Building2, path: '/tl/projects', subItems: TL_PROJECT_SUBITEMS },
  { id: 'team', label: 'Team', icon: Users, path: '/tl/team' },
  { id: 'rights', label: 'Rights', icon: ShieldCheck, path: '/tl/rights' },
];

const TlLayout = ({
  activeNav,
  searchQuery,
  onSearchChange,
  children,
}: TlLayoutProps) => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!isRoleAllowed(user?.role, ['TEAM_LEADER', 'ADMIN'])) {
    return <Navigate to={getRoleHomeRoute(user?.role)} replace />;
  }

  const handleSelectItem = (id: string) => {
    const item = TL_MENU_ITEMS.find((entry) => entry.id === id);
    if (item?.path) navigate(item.path);
  };

  const handleOpenSettings = () =>
    toast.info('Settings panel is coming soon for Team Leader.');

  const mobileActions = (
    <div className="flex md:hidden items-center gap-1.5 shrink-0 text-white">
      <button
        type="button"
        aria-label="Search"
        onClick={() => setMobileSearchOpen((prev) => !prev)}
        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
      >
        {mobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
      </button>
      <button
        type="button"
        aria-label="Notifications"
        onClick={() => setNotificationsOpen(true)}
        className="relative p-2 rounded-lg hover:bg-white/10 transition-colors"
      >
        <Bell className="w-4 h-4" />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
      </button>
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label="Open menu"
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64 border-r-0">
          <SheetHeader className="px-4 py-3 text-left bg-gradient-to-b from-[#2D1B4E] to-[#4A3066]">
            <SheetTitle className="text-white text-base font-bold">Megaplex Prime</SheetTitle>
          </SheetHeader>
          <div className="h-[calc(100vh-52px)]">
            <OpSidebar
              collapsed={false}
              onToggleCollapse={() => undefined}
              onLogout={logout}
              menuItems={TL_MENU_ITEMS}
              activeId={activeNav}
              onSelectItem={(id) => {
                handleSelectItem(id);
                setDrawerOpen(false);
              }}
              onOpenSettings={handleOpenSettings}
              navLabel="Team Leader navigation"
              illustrationAlt="Team Leader illustration"
              isDrawer
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );

  return (
    <div className="h-screen overflow-hidden bg-[#F5F6FA] flex flex-col">
      <OpHeader
        userName={user?.name}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onNotificationsClick={() => setNotificationsOpen(true)}
        mobileActions={mobileActions}
      />

      {mobileSearchOpen && (
        <div className="md:hidden px-3 py-2 bg-[#2D1B4E] border-t border-white/10 shrink-0">
          <input
            type="text"
            aria-label="Mobile search"
            placeholder="Search by Lead Name, Project, Team"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-9 px-4 rounded-full bg-[#E2E8F0] text-xs text-[#2D1B4E] placeholder:text-[#475569] focus:outline-none"
          />
        </div>
      )}

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <OpSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onLogout={logout}
          menuItems={TL_MENU_ITEMS}
          activeId={activeNav}
          onSelectItem={handleSelectItem}
          onOpenSettings={handleOpenSettings}
          navLabel="Team Leader navigation"
          illustrationAlt="Team Leader illustration"
          hideOnMobile
        />

        <main className="flex-1 min-w-0 p-3 sm:p-4 space-y-3 overflow-y-auto">
          {children}
        </main>
      </div>

      <TlNotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </div>
  );
};

export default TlLayout;
