import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  TrendingUp,
  TrendingDown,
  Briefcase,
  Wallet,
  FileText,
  ClipboardList,
  Building2,
  Check,
  X,
  ChevronRight
} from 'lucide-react';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';
import SalesReportColumnModifier from '@/components/dashboard/sales/SalesReportColumnModifier';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import salesReportColumns from '@/components/dashboard/sales/columns/salesReportColumns.tsx';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface ReportStatCardProps {
  label: string;
  value: string | number;
  trend?: { value: string; isPositive: boolean };
  icon: React.ReactNode;
  bgGradient: string;
  borderTopColor: string;
  iconBg: string;
}

const ReportStatCard = ({ label, value, trend, icon, bgGradient, borderTopColor, iconBg }: ReportStatCardProps) => (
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
      className="w-14 h-14 rounded-[18px] flex items-center justify-center shadow-lg shadow-black/5"
      style={{ background: iconBg }}
    >
      {React.cloneElement(icon as React.ReactElement, { className: 'w-7 h-7 text-white' })}
    </div>
  </div>
);

const SalesReportPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [viewMode, setViewMode] = useState<'table' | 'unit'>('table');
  const [selectedLead, setSelectedLead] = useState<Record<string, unknown> | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);
  const [showConfigPopup, setShowConfigPopup] = useState(false);
  
  if (!isAuthenticated) return <Navigate to="/" replace />;

  const handleRowClick = (item: Record<string, unknown>) => {
    setSelectedLead(item);
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };
  
  const inventory = [
    { unit: 'A-1106', status: 'Booked', source: 'Marketing', floor: '11', type: '3 BHK', agreementValue: '1,36,39,538', allInclusive: '1,41,60,745', carPark: '5,21,217' },
    { unit: 'A-1107', status: 'Sold',   source: 'Pre-sales', floor: '11', type: '2 BHK', agreementValue: '98,50,000',   allInclusive: '1,02,30,000', carPark: '4,10,000'  },
    { unit: 'A-1108', status: 'Booked', source: 'Referral',  floor: '12', type: '1 BHK', agreementValue: '72,00,000',   allInclusive: '75,60,000',   carPark: '3,50,000'  },
  ];

  const tableData = [...Array(12)].map((_, i) => inventory[i % inventory.length]);

  const floors = [22, 21, 20, 19, 18, 17, 16];
  const unitColors = {
    Booked: 'border-green-400 bg-green-50/10 text-green-700',
    Sold: 'border-yellow-400 bg-yellow-50/10 text-yellow-700',
    Refugee: 'border-red-400 bg-red-50 text-red-600'
  };

  const headerActions = (
    <>
      <SalesReportColumnModifier />
      <LeadsFilterDropdown />
      <Button 
        variant="outline" 
        onClick={() => setViewMode(viewMode === 'table' ? 'unit' : 'table')}
        className="h-11 rounded-[16px] text-xs font-black text-gray-600 border-gray-100 px-5 bg-white hover:bg-slate-50 shadow-sm transition-all"
      >
         {viewMode === 'table' ? 'View Unit Wise' : 'View Table Wise'}
      </Button>
      <Button className="h-11 rounded-[16px] text-xs font-black text-[#4A1D59] border border-purple-100 bg-[#FBF2FF] px-6 hover:bg-purple-100 transition-colors">
        <Download className="w-4 h-4 mr-2" /> Download Excel
      </Button>
    </>
  );

  const unitFilterBadges = viewMode === 'unit' ? (
    <div className="flex gap-3 mb-2">
       <Badge className="bg-green-100 text-green-700 border-green-200 px-5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">Booked</Badge>
       <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 px-5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">Sold</Badge>
       <Badge className="bg-red-100 text-red-700 border-red-200 px-5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest">Refugee Area</Badge>
    </div>
  ) : undefined;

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
            <span className="text-[#4A1D59]">Sales Report</span>
          </div>

          {/* Stat Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            {/* Card 1: Total Bookings */}
            <div className="bg-[#EEF4FF] rounded-[20px] p-3.5 border border-[#D5E3FC] flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-[#3E1C55]">Total Bookings</h4>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black text-slate-900 tracking-tight">23</span>
                  <div className="inline-flex items-center gap-0.5 bg-[#DCFCE7] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    <TrendingUp className="w-2.5 h-2.5" />
                    <span>+5.2%</span>
                  </div>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/5 bg-[#2B7FFF] shrink-0">
                <div className="relative flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                  <div className="absolute bottom-0 right-0 bg-[#2B7FFF] rounded-full p-0.5 translate-x-1 translate-y-1">
                    <div className="bg-white rounded-full p-0.5 flex items-center justify-center w-2.5 h-2.5">
                      <Check className="w-1.5 h-1.5 text-[#2B7FFF] stroke-[5]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Direct or CP */}
            <div className="bg-[#F6EEFD] rounded-[20px] p-3.5 border border-[#E9D9F8] flex items-center justify-between">
              <div className="space-y-1.5 flex-1">
                <h4 className="text-xs font-bold text-[#3E1C55]">Direct or CP</h4>
                <div className="flex items-center gap-2">
                  <div className="bg-white px-3 py-1 rounded-xl shadow-xs border border-purple-100 flex flex-col items-center justify-center min-w-[50px]">
                    <span className="text-sm font-black text-[#C2410C]">13</span>
                    <span className="text-[#C2410C] text-[8px] font-black uppercase tracking-tight">Direct</span>
                  </div>
                  <div className="bg-white px-3 py-1 rounded-xl shadow-xs border border-purple-100 flex flex-col items-center justify-center min-w-[50px]">
                    <span className="text-sm font-black text-[#2563EB]">11</span>
                    <span className="text-[#2563EB] text-[8px] font-black uppercase tracking-tight">CP</span>
                  </div>
                  <div className="inline-flex items-center gap-0.5 bg-[#DCFCE7] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-full h-fit self-center">
                    <TrendingUp className="w-2.5 h-2.5" />
                    <span>+5.2%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Spot Bookings */}
            <div className="bg-[#FDF0F6] rounded-[20px] p-3.5 border border-[#F9D7E8] flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-[#3E1C55]">Spot Bookings</h4>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-black text-slate-900 tracking-tight">2</span>
                  <div className="inline-flex items-center gap-0.5 bg-[#FEE2E2] text-[#B91C1C] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    <TrendingDown className="w-2.5 h-2.5" />
                    <span>-5.2%</span>
                  </div>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-black/5 bg-[#F6339A] shrink-0">
                <div className="relative">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <svg className="w-2.5 h-2.5 text-[#F6339A] absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 border border-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Card 4: Configuration Breakdown */}
            <div className="bg-[#FFF0E5] rounded-[20px] p-3.5 border border-[#FDE0CE] relative flex flex-col justify-between">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-xs font-bold text-[#3E1C55]">Configuration Breakdown</h4>
                <button 
                  onClick={() => setShowConfigPopup(!showConfigPopup)}
                  className="bg-[#FDD8C4] hover:bg-[#FBC4A6] text-[#C2410C] text-[9px] font-bold px-2 py-0.5 rounded-full cursor-pointer transition-colors flex items-center gap-0.5"
                >
                  <span>View all</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 w-10">1 BHK</span>
                  <div className="h-1.5 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                    <div className="h-full bg-[#341B54] rounded-full" style={{ width: '83.3%' }} />
                  </div>
                  <span className="text-xs font-black text-slate-800 w-4 text-right">15</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 w-10">2 BHK</span>
                  <div className="h-1.5 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                    <div className="h-full bg-[#6B3E9E] rounded-full" style={{ width: '100%' }} />
                  </div>
                  <span className="text-xs font-black text-slate-800 w-4 text-right">18</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 w-10">3 BHK</span>
                  <div className="h-1.5 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                    <div className="h-full bg-[#AA88DA] rounded-full" style={{ width: '38.9%' }} />
                  </div>
                  <span className="text-xs font-black text-slate-800 w-4 text-right">7</span>
                </div>
              </div>

              {/* All Configurations Popover */}
              {showConfigPopup && (
                <div className="absolute top-[calc(100%+8px)] right-0 z-40 bg-[#FFF0E5] rounded-[24px] p-4 border border-[#FDE0CE] shadow-2xl w-72 md:w-80 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-[#3E1C55]">All Configurations</h3>
                    <button 
                      onClick={() => setShowConfigPopup(false)}
                      className="p-1 text-slate-400 hover:text-slate-700 transition-colors rounded-full hover:bg-black/5"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {/* 2 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">2 BHK</span>
                      <div className="h-2 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#6B3E9E] rounded-full" style={{ width: '100%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">18</span>
                    </div>
                    {/* 1 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">1 BHK</span>
                      <div className="h-2 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#341B54] rounded-full" style={{ width: '83.3%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">15</span>
                    </div>
                    {/* 3 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">3 BHK</span>
                      <div className="h-2 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#AA88DA] rounded-full" style={{ width: '38.9%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">7</span>
                    </div>
                    {/* 1 RK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">1 RK</span>
                      <div className="h-2 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#6B3E9E] rounded-full" style={{ width: '27.8%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">5</span>
                    </div>
                    {/* 4 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">4 BHK</span>
                      <div className="h-2 flex-1 bg-[#FDD8C4]/50 rounded-full overflow-hidden">
                        <div className="h-full bg-[#AA88DA] rounded-full" style={{ width: '16.7%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">3</span>
                    </div>
                  </div>

                  <div className="mt-3.5 text-[10px] font-medium text-slate-400 italic">
                    Sorted by most sold
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* View Switching */}
          {viewMode === 'table' ? (
            <SalesTable
              title="Inventory Table"
              columns={salesReportColumns}
              data={tableData}
              onRowClick={handleRowClick}
              headerActions={headerActions}
            />
          ) : (
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h2 className="text-3xl font-black text-[#1a1a1a] tracking-tight">Unit Wise Table</h2>
                {headerActions}
              </div>

              {unitFilterBadges}

              <div className="space-y-4">
                {floors.map(floor => (
                  <div key={floor} className="flex gap-4 items-stretch">
                    <div className="w-24 bg-[#FBF2FF] rounded-2xl flex items-center justify-center border border-purple-100">
                      <span className="text-[10px] font-black text-[#4A1D59] uppercase tracking-widest whitespace-nowrap">Floor {floor}</span>
                    </div>
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-3">
                      {[1, 2, 3, 4, 5].map(unit => {
                        const isRefugee = (floor === 18 && unit === 1) || (floor === 17 && unit > 2) || (floor === 16 && unit === 1);
                        const status = unit % 2 === 0 ? 'Sold' : 'Booked';
                        
                        if (isRefugee) {
                          return (
                            <div key={unit} className="h-24 rounded-2xl border-2 border-red-400 bg-red-50 flex items-center justify-center">
                              <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">Refugee Area</span>
                            </div>
                          );
                        }

                        return (
                          <div key={unit} className={cn(
                            "h-24 rounded-2xl border-2 p-3 flex flex-col justify-between transition-all hover:shadow-md cursor-pointer group",
                            status === 'Booked' ? unitColors.Booked : unitColors.Sold
                          )}>
                            <div className="flex justify-between items-start">
                              <div className="flex items-center gap-1.5">
                                <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center opacity-50">
                                  <span className="text-[8px]">i</span>
                                </div>
                                <span className="text-xs font-black uppercase tracking-tight">A-{floor}0{unit}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                {unit % 3 === 0 && <span className="text-[8px] font-black">XL</span>}
                                <Briefcase className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                              </div>
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-[9px] font-bold opacity-60">Mr. Sunil D'Souza</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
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
        sourceContext="booking"
      />
    </div>
  );
};

export default SalesReportPage;
