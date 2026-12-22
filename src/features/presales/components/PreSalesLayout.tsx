import { useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Bell,
  Home,
  LayoutGrid,
  Menu,
  PieChart,
  Search,
  Users,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import {
  getRoleHomeRoute,
  isRoleAllowed,
} from '@/features/auth/utils/roleRouting';
import OpHeader from '@/components/layout/OpHeader';
import OpSidebar, {
  type OpSidebarNavItem,
} from '@/components/layout/OpSidebar';
import NotificationDrawer from '@/components/common/NotificationDrawer';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { PreSalesNavId } from '@/features/presales/types/presales.types';

interface PreSalesLayoutProps {
  activeNav: PreSalesNavId;
  onSelectNav: (id: PreSalesNavId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  children: ReactNode;
}

const PRESALES_MENU_ITEMS: OpSidebarNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'site-visit', label: 'Site Visit', icon: Home },
  { id: 'reports', label: 'Reports', icon: PieChart },
];

const PreSalesLayout = ({
  activeNav,
  onSelectNav,
  searchQuery,
  onSearchChange,
  children,
}: PreSalesLayoutProps) => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!isRoleAllowed(user?.role, ['PRESALES', 'ADMIN'])) {
    return <Navigate to={getRoleHomeRoute(user?.role)} replace />;
  }

  const handleOpenSettings = () =>
    toast.info('Settings panel is coming soon in Pre-Sales.');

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
            <SheetTitle className="text-white text-base font-bold">
              Megaplex Prime
            </SheetTitle>
          </SheetHeader>
          <div className="h-[calc(100vh-52px)]">
            <OpSidebar
              collapsed={false}
              onToggleCollapse={() => undefined}
              onLogout={logout}
              menuItems={PRESALES_MENU_ITEMS}
              activeId={activeNav}
              onSelectItem={(id) => {
                onSelectNav(id as PreSalesNavId);
                setDrawerOpen(false);
              }}
              onOpenSettings={handleOpenSettings}
              navLabel="Pre-Sales navigation"
              illustrationAlt="Pre-Sales team illustration"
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
          menuItems={PRESALES_MENU_ITEMS}
          activeId={activeNav}
          onSelectItem={(id) => onSelectNav(id as PreSalesNavId)}
          onOpenSettings={handleOpenSettings}
          navLabel="Pre-Sales navigation"
          illustrationAlt="Pre-Sales team illustration"
          hideOnMobile
        />

        <main className="flex-1 min-w-0 p-3 sm:p-4 space-y-3 overflow-y-auto">
          {children}
        </main>
      </div>

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </div>
  );
};

export default PreSalesLayout;
