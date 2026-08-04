import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';
import SalesReportColumnModifier from '@/components/dashboard/sales/SalesReportColumnModifier';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import inventoryColumns, { InventoryItem } from '@/components/dashboard/sales/columns/inventoryColumns';

const InventoryPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/" replace />;
  
  const inventory: InventoryItem[] = [
    { sr: '1', unit: 'A-1106', status: 'Booked', source: 'Marketing', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10', marketVal: '1,36,39,538', carPark: '5,21,217', total: '1,41,60,745' },
    { sr: '2', unit: 'A-1106', status: 'Hold', source: 'Marketing', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10', marketVal: '1,36,39,538', carPark: '5,21,217', total: '1,41,60,745' },
    { sr: '3', unit: 'A-1106', status: 'Booked', source: 'Marketing', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10', marketVal: '1,36,39,538', carPark: '5,21,217', total: '1,41,60,745' },
  ];

  const tableData = [...Array(12)].map((_, i) => inventory[i % inventory.length]);

  const headerActions = (
    <>
      <SalesReportColumnModifier />
      <LeadsFilterDropdown />
      <Button className="h-11 rounded-[16px] text-xs font-black text-[#4A1D59] border border-purple-100 bg-[#FBF2FF] px-6 hover:bg-purple-100 transition-colors">
        <Download className="w-4 h-4 mr-2" /> Download Excel
      </Button>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50/50">
      <DashboardHeader />

      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        <SalesSidebar />

        <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[10px] text-gray-400 mb-6 uppercase tracking-widest font-black">
            <span>Dashboard</span>
            <span className="text-gray-300">/</span>
            <span className="text-[#4A1D59]">Inventory</span>
          </div>

          <SalesTable
            title="Inventory Table"
            columns={inventoryColumns}
            data={tableData}
            headerActions={headerActions}
          />
        </main>
      </div>
    </div>
  );
};

export default InventoryPage;
