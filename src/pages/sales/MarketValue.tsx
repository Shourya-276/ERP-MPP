import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  TrendingUp, 
  TrendingDown, 
  User, 
  Phone, 
  Tag, 
  ShieldCheck 
} from 'lucide-react';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';
import SalesReportColumnModifier from '@/components/dashboard/sales/SalesReportColumnModifier';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import marketValueColumns, { MarketValueItem } from '@/components/dashboard/sales/columns/marketValueColumns';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: { value: string; isPositive: boolean };
  icon: React.ReactNode;
  bgGradient: string;
  borderTopColor: string;
  iconBg: string;
}

const StatCard = ({ label, value, trend, icon, bgGradient, borderTopColor, iconBg }: StatCardProps) => (
  <div 
    className="rounded-[24px] p-5 flex-1 shadow-sm flex items-center justify-between min-w-[240px] relative overflow-hidden border border-white"
    style={{ background: bgGradient, borderTop: `1px solid ${borderTopColor}` }}
  >
    <div className="relative z-10 space-y-1">
      <p className="text-[13px] font-black text-[#371D45] tracking-tight">{label}</p>
      <div className="flex items-center gap-3">
        <h3 className="text-3xl font-black text-[#1a1a1a]">{value}</h3>
        {trend && (
          <div className={`flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full ${trend.isPositive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
            {trend.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend.value}
          </div>
        )}
      </div>
    </div>
    <div 
      className="w-14 h-14 rounded-[18px] flex items-center justify-center shadow-lg shadow-black/5 shrink-0"
      style={{ background: iconBg }}
    >
      {React.cloneElement(icon as React.ReactElement, { className: 'w-7 h-7 text-white' })}
    </div>
  </div>
);

const MarketValuePage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [selectedLead, setSelectedLead] = useState<Record<string, unknown> | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');

  if (!isAuthenticated) return <Navigate to="/" replace />;

  const handleRowClick = (item: MarketValueItem) => {
    setSelectedLead(item as unknown as Record<string, unknown>);
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };

  const sampleData: MarketValueItem[] = [
    { sr: 1, unit: 'A-1106', status: 'Booked', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 2, unit: 'A-1106', status: 'Sold',   floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 3, unit: 'A-1106', status: 'Booked', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 4, unit: 'A-1106', status: 'Sold',   floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 5, unit: 'A-1106', status: 'Booked', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 6, unit: 'A-1106', status: 'Sold',   floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 7, unit: 'A-1106', status: 'Booked', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 8, unit: 'A-1106', status: 'Sold',   floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 9, unit: 'A-1106', status: 'Booked', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 10, unit: 'A-1106', status: 'Sold',  floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
    { sr: 11, unit: 'A-1106', status: 'Booked', floor: '11', areaFeet: '811', areaMtr: '75.37', type: '3 BHK', rrYear: '2025-2026', rrRate: '1,49,560', rrFactor: '1.10' },
  ];

  const filteredData = searchQuery
    ? sampleData.filter(d => 
        d.unit.toLowerCase().includes(searchQuery.toLowerCase()) || 
        d.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.type.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : sampleData;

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

        <main className="flex-1 overflow-y-auto p-6 scroll-smooth no-scrollbar">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[10px] text-gray-400 mb-6 uppercase tracking-widest font-black">
            <span>Projects</span>
            <span className="text-gray-300">/</span>
            <span className="text-[#4A1D59]">Market Value</span>
          </div>

          {/* Stat Cards Container */}
          <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-1">
            <StatCard 
              label="Total Value" 
              value="₹145 Cr" 
              icon={<User />}
              bgGradient="linear-gradient(151.16deg, rgba(43, 127, 255, 0.1) 7.98%, rgba(21, 93, 252, 0.1) 92.02%)"
              borderTopColor="#BEDBFF80"
              iconBg="#2B7FFF"
            />
            <StatCard 
              label="Available Stock" 
              value="102" 
              icon={<Phone />}
              bgGradient="linear-gradient(151.26deg, rgba(173, 70, 255, 0.1) 8%, rgba(152, 16, 250, 0.1) 92%)"
              borderTopColor="#E9D4FF80"
              iconBg="#AD46FF"
            />
            <StatCard 
              label="Units Sold" 
              value="40" 
              trend={{ value: '-5.2%', isPositive: false }}
              icon={<Tag />}
              bgGradient="linear-gradient(151.26deg, rgba(246, 51, 154, 0.1) 8%, rgba(230, 0, 118, 0.1) 92%)"
              borderTopColor="#FCCEE880"
              iconBg="#F6339A"
            />
            <StatCard 
              label="Absorption Rate" 
              value="20" 
              trend={{ value: '-5.2%', isPositive: false }}
              icon={<ShieldCheck />}
              bgGradient="linear-gradient(151.16deg, rgba(255, 105, 0, 0.2) 7.98%, rgba(245, 73, 0, 0.1) 92.02%)"
              borderTopColor="#FFD6A780"
              iconBg="#FF6900"
            />
          </div>

          {/* Table Container */}
          <div>
            <SalesTable
              title="Market Value Table"
              columns={marketValueColumns}
              data={filteredData}
              onRowClick={handleRowClick}
              headerActions={headerActions}
              searchPlaceholder="Search by Lead Name, Lead ID"
              searchValue={searchQuery}
              onSearchChange={setSearchQuery}
              catClassName="-left-20 -top-14"
            />
          </div>
        </main>
      </div>

      <LeadPreviewPanel
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewTab('Overview');
          setOpenChatView(false);
        }}
        lead={selectedLead}
        defaultTab={previewTab}
        openChatView={openChatView}
        sourceContext="salesreport"
      />
    </div>
  );
};

export default MarketValuePage;
