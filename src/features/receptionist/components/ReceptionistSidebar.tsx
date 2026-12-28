import { useState } from 'react';
import { LayoutDashboard, Tablet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import OpSidebar, { type OpSidebarNavItem } from '@/components/layout/OpSidebar';
import { useAuth } from '@/contexts/AuthContext';

const RECEPTIONIST_MENU_ITEMS: OpSidebarNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/receptionist' },
  { id: 'ipad-view', label: 'iPad View', icon: Tablet, path: '/receptionist/ipad-view' },
];

interface ReceptionistSidebarContentProps {
  isDrawer?: boolean;
  onClose?: () => void;
}

export const ReceptionistSidebarContent = ({
  isDrawer = false,
  onClose,
}: ReceptionistSidebarContentProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    onClose?.();
    await logout();
    navigate('/login');
  };

  return (
    <OpSidebar
      collapsed={isDrawer ? false : collapsed}
      onToggleCollapse={() => setCollapsed((prev) => !prev)}
      onLogout={handleLogout}
      menuItems={RECEPTIONIST_MENU_ITEMS}
      onOpenSettings={() => toast.info('Settings panel is coming soon.')}
      onNavigate={onClose}
      navLabel="Receptionist navigation"
      illustrationAlt="Receptionist team illustration"
      hideOnMobile={!isDrawer}
      isDrawer={isDrawer}
    />
  );
};

export const ReceptionistSidebar = () => <ReceptionistSidebarContent />;
