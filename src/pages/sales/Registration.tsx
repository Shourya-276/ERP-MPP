import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  TrendingUp, 
  TrendingDown, 
  PhoneIncoming, 
  CheckSquare, 
  ClipboardList, 
  XCircle,
  ChevronUp
} from 'lucide-react';
import RegistrationColumnModifier from '@/components/dashboard/sales/RegistrationColumnModifier';
import RegistrationFilterPanel from '@/components/dashboard/sales/RegistrationFilterPanel';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import { getRegistrationColumns, RegisteredLeadItem } from '@/components/dashboard/sales/columns/registrationColumns.tsx';
import createPaymentActions from '@/components/dashboard/sales/actions/paymentActions';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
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
      {React.isValidElement(icon) && React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: 'w-7 h-7 text-white' })}
    </div>
  </div>
);

const RegistrationPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Record<string, unknown> | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);
  
  if (!isAuthenticated) return <Navigate to="/" replace />;

  const handleView = (item: Record<string, unknown>) => {
    const rawId = item?.id ? String(item.id).replace('#', '') : (item?.sr ? String(item.sr).replace('#', '') : '13123');
    navigate(`/sales/leads/${rawId}/registration`, { state: { sourceContext: 'registration', mode: 'view' } });
  };

  const handleUpdate = (item: Record<string, unknown>) => {
    const rawId = item?.id ? String(item.id).replace('#', '') : (item?.sr ? String(item.sr).replace('#', '') : '13123');
    navigate(`/sales/leads/${rawId}/registration`, { state: { sourceContext: 'registration', mode: 'update' } });
  };

  const handleRowClick = (item: RegisteredLeadItem) => {
    setSelectedLead(item as unknown as Record<string, unknown>);
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };
  
  const registeredLeads: RegisteredLeadItem[] = [
    { 
      sr: '#13123', 
      client: 'Rahul Sharma', 
      contact: '******2413', 
      bookingDate: '01/06/2026', 
      regDate: '12/06/2026', 
      timeline: '12 days', 
      firstVisitDate: '21/11/25',
      revisitCount: '3', 
      lastVisit: '1/12/25',
      status: 'Registered',
      registrationStage: '-',
    },
    { 
      sr: '#13123', 
      client: 'Rahul Sharma', 
      contact: '******2413', 
      bookingDate: '01/06/2026', 
      regDate: '-', 
      timeline: '12 days', 
      firstVisitDate: '21/11/25',
      revisitCount: '3', 
      lastVisit: '1/12/25',
      status: 'Not Registered',
      registrationStage: 'Document Signing',
    },
  ];

  const pendingLeads: RegisteredLeadItem[] = [
    {
      sr: '#13123',
      client: 'Rahul Sharma',
      contact: '******2413',
      requirement: '1 BHK, 2 BHK',
      budget: '₹90L - ₹1.5 Cr',
      remarks: 'Documentation pending',
      revisitDate: '13/12/25',
      revisitCount: '1',
      lastVisit: '1/12/25',
      status: 'Not Registered'
    }
  ];

  const currentLeads = isReviewMode 
    ? registeredLeads.filter(lead => lead.status === 'Not Registered') 
    : registeredLeads;
  const tableData = [...Array(10)].map((_, i) => currentLeads[i % currentLeads.length]);
  const columns = getRegistrationColumns(isReviewMode, { onView: handleView, onUpdate: handleUpdate });

  const registrationActions = createPaymentActions({
    onComments: () => {},
    onHistory: () => {},
    onCall: () => {},
    onDelete: () => {},
  });

  const headerActions = (
    <>
      <RegistrationColumnModifier />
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
            <span className="text-[#4A1D59]">Registration</span>
          </div>

          {/* Stat Cards Container */}
          <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-1">
            <StatCard 
              label="Registration Pending" 
              value="4" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<PhoneIncoming />}
              bgGradient="linear-gradient(151.16deg, rgba(43, 127, 255, 0.1) 7.98%, rgba(21, 93, 252, 0.1) 92.02%)"
              borderTopColor="#BEDBFF80"
              iconBg="#2B7FFF"
            />
            <StatCard 
              label="Completed" 
              value="3" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<CheckSquare />}
              bgGradient="linear-gradient(151.26deg, rgba(173, 70, 255, 0.1) 8%, rgba(152, 16, 250, 0.1) 92%)"
              borderTopColor="#E9D4FF80"
              iconBg="#AD46FF"
            />
            <StatCard 
              label="Pending Docs" 
              value="7" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<ClipboardList />}
              bgGradient="linear-gradient(151.26deg, rgba(246, 51, 154, 0.1) 8%, rgba(230, 0, 118, 0.1) 92%)"
              borderTopColor="#FCCEE880"
              iconBg="#F6339A"
            />
            <StatCard 
              label="Completion %" 
              value="4%" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<XCircle />}
              bgGradient="linear-gradient(151.16deg, rgba(255, 105, 0, 0.2) 7.98%, rgba(245, 73, 0, 0.1) 92.02%)"
              borderTopColor="#FFD6A780"
              iconBg="#FF6900"
            />
          </div>

          {/* Pending Registrations Alert Banner */}
          <div className={cn(
            "mb-8 p-4 rounded-[24px] border transition-all duration-300 flex items-center justify-between shadow-sm relative overflow-hidden group",
            isReviewMode ? "bg-orange-50 border-orange-200" : "bg-white border-orange-100"
          )}>
             <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-[10px] font-black border-2 border-white">!</div>
             <div className="flex flex-col gap-1">
                <h4 className="text-sm font-black text-orange-600 uppercase tracking-tight">Pending Registrations</h4>
                <p className="text-[11px] font-bold text-gray-400">Review and complete registrations that are currently on hold</p>
             </div>
             <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                   <span className="text-sm font-black text-orange-600">24 Registrations</span>
                   <ChevronUp className={cn("w-5 h-5 text-orange-400 transition-transform", isReviewMode && "rotate-180")} />
                </div>
                <Button 
                  onClick={() => setIsReviewMode(!isReviewMode)}
                  className="h-11 rounded-[16px] px-8 bg-[#F15025] hover:bg-[#D43E19] text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-100 transition-all active:scale-95"
                >
                   {isReviewMode ? 'Close Review' : 'Review'}
                </Button>
             </div>
          </div>

           {/* Table using SalesTable */}
          <SalesTable
            title={isReviewMode ? 'Pending Registrations' : 'Registered Leads'}
            titleClassName={isReviewMode ? 'text-lg font-black text-orange-600' : undefined}
            columns={columns}
            data={tableData as unknown as Record<string, unknown>[]}
            onRowClick={(item) => handleRowClick(item as unknown as RegisteredLeadItem)}
            headerActions={headerActions}
            tableHeaderClassName={isReviewMode ? "bg-orange-50/80 text-orange-700" : "bg-[#FBF2FF]/80 text-[#4A1D59]"}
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
        sourceContext="registration"
      />
    </div>
  );
};

export default RegistrationPage;
