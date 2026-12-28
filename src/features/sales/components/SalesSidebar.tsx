import { useState } from 'react';
import { FolderOpen, LayoutDashboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import OpSidebar, { type OpSidebarNavItem } from '@/components/layout/OpSidebar';
import { useAuth } from '@/contexts/AuthContext';

const SALES_MENU_ITEMS: OpSidebarNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/sales',
    matchPaths: ['/dashboard'],
    subItems: [
      { id: 'sales-dashboard', label: 'Sales Dashboard', path: '/sales', matchExactOnly: true, matchPaths: ['/dashboard'] },
      { id: 'leads', label: 'Leads', path: '/sales/leads' },
      { id: 'site-visit', label: 'Site Visit', path: '/sales/site-visit' },
      { id: 'revisit', label: 'Revisit', path: '/sales/revisit' },
      { id: 'report', label: 'Sales Report', path: '/sales/report' },
      { id: 'payment', label: 'Payment', path: '/sales/payment' },
      { id: 'registration', label: 'Registration', path: '/sales/registration' },
      { id: 'cancellation', label: 'Cancellation', path: '/sales/cancellation' },
      { id: 'incentive', label: 'My Performance', path: '/sales/incentive' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: FolderOpen,
    path: '/projects/dashboard',
    subItems: [
      { id: 'project-dashboard', label: 'Project Dashboard', path: '/projects/dashboard', matchExactOnly: true },
      { id: 'market-value', label: 'Market Value', path: '/projects/market-value' },
    ],
  },
];

interface SalesSidebarProps {
  isMobileDrawer?: boolean;
  onClose?: () => void;
}

const SalesSidebar = ({ isMobileDrawer = false, onClose }: SalesSidebarProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    onClose?.();
    await logout();
    navigate('/');
  };

  return (
    <OpSidebar
      collapsed={isMobileDrawer ? false : collapsed}
      onToggleCollapse={() => setCollapsed((prev) => !prev)}
      onLogout={handleLogout}
      menuItems={SALES_MENU_ITEMS}
      onOpenSettings={() => toast.info('Settings panel is coming soon in Sales.')}
      onNavigate={onClose}
      navLabel="Sales navigation"
      illustrationAlt="Sales team illustration"
      hideOnMobile={!isMobileDrawer}
      isDrawer={isMobileDrawer}
    />
  );
};

export default SalesSidebar;
