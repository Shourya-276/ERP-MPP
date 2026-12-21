import { useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import OpHeader from '@/components/layout/OpHeader';
import OpSidebar from '@/components/layout/OpSidebar';

interface OperationsLayoutProps {
  children: ReactNode;
}

const OperationsLayout = ({ children }: OperationsLayoutProps) => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (isLoading) {
    return null;
  }

  if (!isAuthenticated || user?.role !== 'OPERATIONS') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="h-screen overflow-hidden bg-[#F5F6FA] flex flex-col">
      <OpHeader userName={user?.name} />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <OpSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onLogout={logout}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 space-y-5 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default OperationsLayout;
