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
  Briefcase, 
  Coins, 
  ShieldCheck, 
  ChevronUp,
  FileText
} from 'lucide-react';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import PaymentColumnModifier from '@/components/dashboard/sales/PaymentColumnModifier';
import PaymentCommentsModal from '@/components/dashboard/sales/PaymentCommentsModal';
import PaymentHistoryModal from '@/components/dashboard/sales/PaymentHistoryModal';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import { getPaymentColumns } from '@/components/dashboard/sales/columns/paymentColumns.tsx';
import createPaymentActions from '@/components/dashboard/sales/actions/paymentActions';
import { cn } from '@/lib/utils';

interface PaymentStatCardProps {
  label: string;
  value: string | number;
  trend?: { value: string; isPositive: boolean };
  icon: React.ReactNode;
  bgGradient: string;
  borderTopColor: string;
  iconBg: string;
}

const PaymentStatCard = ({ label, value, trend, icon, bgGradient, borderTopColor, iconBg }: PaymentStatCardProps) => (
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

const PaymentPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Record<string, unknown> | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);
  
  if (!isAuthenticated) return <Navigate to="/" replace />;

  const handleView = (item: Record<string, unknown>) => {
    const rawId = item?.id ? String(item.id).replace('#', '') : (item?.sr ? String(item.sr).replace('#', '') : '13123');
    navigate(`/sales/leads/${rawId}/payment`, { state: { sourceContext: 'payment', mode: 'view' } });
  };

  const handleUpdate = (item: Record<string, unknown>) => {
    const rawId = item?.id ? String(item.id).replace('#', '') : (item?.sr ? String(item.sr).replace('#', '') : '13123');
    navigate(`/sales/leads/${rawId}/payment`, { state: { sourceContext: 'payment', mode: 'update' } });
  };

  const handleRowClick = (item: Record<string, unknown>) => {
    setSelectedLead(item);
    setPreviewTab('Overview');
    setOpenChatView(false);
    setIsPreviewOpen(true);
  };
  
  const payments = [
    { 
      sr: '1', 
      customer: 'Dattatray Raut', 
      unit: 'A-2102', 
      loanProvider: 'HDFC',
      ownContribution: '73,40,330',
      bankLoan: '30,10,000',
      receivable: '14%',
      received: '86%',
    },
    { 
      sr: '2', 
      customer: 'Dattatray Raut', 
      unit: 'A-2102', 
      loanProvider: 'HDFC',
      ownContribution: '73,40,330',
      bankLoan: '30,10,000',
      receivable: '0%',
      received: '100%',
    },
  ];

  const currentPayments = isReviewMode 
    ? payments.filter(p => p.received !== '100%') 
    : payments;

  const tableData = [...Array(12)].map((_, i) => currentPayments[i % currentPayments.length]);

  const basePaymentColumns = getPaymentColumns({ onView: handleView, onUpdate: handleUpdate });

  const columns = isReviewMode 
    ? [
        ...basePaymentColumns, 
        {
          key: 'remarks',
          header: 'Remarks',
          accessor: () => 'Payment Delay',
          className: 'text-xs font-bold text-red-500',
        }
      ]
    : basePaymentColumns;

  const paymentActions = createPaymentActions({
    onComments: () => setIsCommentsOpen(true),
    onHistory: () => setIsHistoryOpen(true),
    onCall: () => {},
    onDelete: () => {},
  });

  const headerActions = (
    <>
      <PaymentColumnModifier />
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
            <span className="text-[#4A1D59]">Payment</span>
          </div>

          {/* Stat Cards Container */}
          <div className="flex gap-4 mb-8 overflow-x-auto no-scrollbar pb-1">
            <PaymentStatCard 
              label="Collected" 
              value="12" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<Briefcase />}
              bgGradient="linear-gradient(151.16deg, rgba(43, 127, 255, 0.1) 7.98%, rgba(21, 93, 252, 0.1) 92.02%)"
              borderTopColor="#BEDBFF80"
              iconBg="#2B7FFF"
            />
            <PaymentStatCard 
              label="Pending" 
              value="9" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<FileText />}
              bgGradient="linear-gradient(151.26deg, rgba(173, 70, 255, 0.1) 8%, rgba(152, 16, 250, 0.1) 92%)"
              borderTopColor="#E9D4FF80"
              iconBg="#AD46FF"
            />
            <PaymentStatCard 
              label="Part-Payments" 
              value="7" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<Coins />}
              bgGradient="linear-gradient(151.26deg, rgba(246, 51, 154, 0.1) 8%, rgba(230, 0, 118, 0.1) 92%)"
              borderTopColor="#FCCEE880"
              iconBg="#F6339A"
            />
            <PaymentStatCard 
              label="Completion %" 
              value="48%" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<ShieldCheck />}
              bgGradient="linear-gradient(151.16deg, rgba(255, 105, 0, 0.2) 7.98%, rgba(245, 73, 0, 0.1) 92.02%)"
              borderTopColor="#FFD6A780"
              iconBg="#FF6900"
            />
          </div>

          {/* Pending Payments Alert Banner */}
          <div className={cn(
            "mb-8 p-4 rounded-[24px] border transition-all duration-300 flex items-center justify-between shadow-sm relative overflow-hidden group",
            isReviewMode ? "bg-orange-50 border-orange-200" : "bg-white border-orange-100"
          )}>
             <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-[10px] font-black border-2 border-white">!</div>
             <div className="flex flex-col gap-1">
                <h4 className="text-sm font-black text-orange-600 uppercase tracking-tight">Pending Payments</h4>
                <p className="text-[11px] font-bold text-gray-400">Review and complete payments that are currently on hold</p>
             </div>
             <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                   <span className="text-sm font-black text-orange-600">12 Payments</span>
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
            title={isReviewMode ? 'Pending Payments' : 'Payment Report'}
            titleClassName={isReviewMode ? 'text-lg font-black text-orange-600' : undefined}
            columns={columns}
            data={tableData}
            onRowClick={handleRowClick}
            headerActions={headerActions}
          />
        </main>
      </div>

      <PaymentCommentsModal 
        isOpen={isCommentsOpen}
        onClose={() => setIsCommentsOpen(false)}
        customerName="Dattatray Raut"
        phoneNumber="999999991"
      />

      <PaymentHistoryModal 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        customerName="Mrs. Durgadevi Jaiswal"
        unitNo="A-1301"
      />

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
        sourceContext="payment"
      />
    </div>
  );
};

export default PaymentPage;
