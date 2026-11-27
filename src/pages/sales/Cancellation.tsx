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
  Clock, 
  CheckCircle, 
  RefreshCcw, 
  XCircle
} from 'lucide-react';
import CancellationColumnModifier from '@/components/dashboard/sales/CancellationColumnModifier';
import RegistrationFilterPanel from '@/components/dashboard/sales/RegistrationFilterPanel';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import cancellationColumns, { CancellationItem } from '@/components/dashboard/sales/columns/cancellationColumns';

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
      className="w-14 h-14 rounded-[18px] flex items-center justify-center shadow-lg shadow-black/5"
      style={{ background: iconBg }}
    >
      {React.cloneElement(icon as React.ReactElement, { className: 'w-7 h-7 text-white' })}
    </div>
  </div>
);

const CancellationPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [selectedLead, setSelectedLead] = useState<Record<string, unknown> | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);
  
  if (!isAuthenticated) return <Navigate to="/" replace />;

  const handleRowClick = (item: CancellationItem) => {
    setSelectedLead(item as unknown as Record<string, unknown>);
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };
  
  const leads: CancellationItem[] = [
    { sr: '1', customer: 'Dattatray Raut', contact: '******9123', wing: 'A', floor: '14', unit: 'A-2102', agreementValue: '79,35,900', allInclusive: '90,21,2131', reason: 'Not Interested', cancellationSource: 'Marketing' },
    { sr: '2', customer: 'Dattatray Raut', contact: '******9123', wing: 'A', floor: '14', unit: 'A-2102', agreementValue: '79,35,900', allInclusive: '90,21,2131', reason: 'Not Interested', cancellationSource: 'Pre-sales' },
    { sr: '3', customer: 'Dattatray Raut', contact: '******9123', wing: 'A', floor: '14', unit: 'A-2102', agreementValue: '79,35,900', allInclusive: '90,21,2131', reason: 'Not Interested', cancellationSource: 'Referral' },
    { sr: '4', customer: 'Dattatray Raut', contact: '******9123', wing: 'A', floor: '14', unit: 'A-2102', agreementValue: '79,35,900', allInclusive: '90,21,2131', reason: 'Not Interested', cancellationSource: 'Channel Partner' },
  ];

  const tableData = [...Array(10)].map((_, i) => leads[i % leads.length]);

  const headerActions = (
    <>
      <CancellationColumnModifier />
      <RegistrationFilterPanel />
      <Button className="h-11 rounded-[16px] text-xs font-black text-[#4A1D59] border border-purple-100 bg-[#FBF2FF] px-6 hover:bg-purple-100 transition-colors shadow-sm">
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
            <span className="text-[#4A1D59]">Cancellation</span>
          </div>

          {/* Stat Cards Container */}
          <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-1">
            <StatCard 
              label="Requests" 
              value="4" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<Clock />}
              bgGradient="linear-gradient(151.16deg, rgba(43, 127, 255, 0.1) 7.98%, rgba(21, 93, 252, 0.1) 92.02%)"
              borderTopColor="#BEDBFF80"
              iconBg="#2B7FFF"
            />
            <StatCard 
              label="Approved" 
              value="3" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<CheckCircle />}
              bgGradient="linear-gradient(151.26deg, rgba(173, 70, 255, 0.1) 8%, rgba(152, 16, 250, 0.1) 92%)"
              borderTopColor="#E9D4FF80"
              iconBg="#AD46FF"
            />
            <StatCard 
              label="Refunds" 
              value="7" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<RefreshCcw />}
              bgGradient="linear-gradient(151.26deg, rgba(246, 51, 154, 0.1) 8%, rgba(230, 0, 118, 0.1) 92%)"
              borderTopColor="#FCCEE880"
              iconBg="#F6339A"
            />
            <StatCard 
              label="Cancellation %" 
              value="4%" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<XCircle />}
              bgGradient="linear-gradient(151.16deg, rgba(255, 105, 0, 0.2) 7.98%, rgba(245, 73, 0, 0.1) 92.02%)"
              borderTopColor="#FFD6A780"
              iconBg="#FF6900"
            />
          </div>

          {/* Table using SalesTable */}
          <SalesTable
            title="Cancelled Leads"
            columns={cancellationColumns}
            data={tableData}
            onRowClick={handleRowClick}
            headerActions={headerActions}
          />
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
        sourceContext="cancellation"
      />
    </div>
  );
};

export default CancellationPage;
