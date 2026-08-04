import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import SalesSidebar from '@/components/dashboard/sales/SalesSidebar';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Download, 
  Phone, 
  TrendingUp,
  TrendingDown,
  UserCheck,
  PhoneOff
} from 'lucide-react';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';
import ColumnModifierDropdown from '@/components/dashboard/sales/ColumnModifierDropdown';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import leadColumns from '@/components/dashboard/sales/columns/leadColumns.tsx';
import createLeadActions from '@/components/dashboard/sales/actions/leadActions';

const LeadStatCard = ({ label, value, trend, icon, bgGradient, borderTopColor, iconBg }: any) => (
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

const SalesLeadsPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Lead Basket');
  const [activeFilterTab, setActiveFilterTab] = useState('All');
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);

  const location = useLocation();

  const leads = [
    { id: '#13123', date: 'Today', name: 'Rahul Sharma', contact: '******2413', remarks: 'Call Back\nNot Answered', source: '99 Acres', status: 'Hot' },
    { id: '#13123', date: 'Today', name: 'Rahul Sharma', contact: '******2413', remarks: 'Call Back\nNot Answered', source: '99 Acres', status: 'Warm' },
    { id: '#13123', date: '20/12/2015', name: 'Rahul Sharma', contact: '******2413', remarks: 'Call Back\nNot Answered', source: '99 Acres', status: 'Cold' },
    { id: '#13123', date: '20/12/2015', name: 'Rahul Sharma', contact: '******2413', remarks: 'Call Back\nNot Answered', source: '99 Acres', status: 'Lost' },
    { id: '#13123', date: '20/12/2015', name: 'Rahul Sharma', contact: '******2413', remarks: 'Call Back\nNot Answered', source: '99 Acres', status: 'Ready To Revisit' },
  ];

  const handleLeadClick = (lead: any) => {
    setSelectedLead(lead);
    setIsPreviewOpen(true);
    setPreviewTab('Overview');
    setOpenChatView(false);
  };

  // Auto-open panel when returning from LeadExpandedPage via Minimize button
  useEffect(() => {
    const state = location.state as { openPreviewId?: string } | null;
    if (state?.openPreviewId) {
      const matchedLead = leads.find(
        (l) => l.id.replace('#', '') === state.openPreviewId
      ) || { id: `#${state.openPreviewId}`, name: 'Sunny Jaiswal' };
      setSelectedLead(matchedLead);
      setIsPreviewOpen(true);
      setPreviewTab('Overview');
      setOpenChatView(false);
      window.history.replaceState({}, '');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (user?.role === 'Receptionist') return <Navigate to="/receptionist" replace />;

  const leadActions = createLeadActions({
    onEdit: (lead) => navigate(`/sales/leads/edit/${lead.id.replace('#', '')}`),
    onNotes: (lead) => {
      setSelectedLead(lead);
      setPreviewTab("Notes");
      setOpenChatView(false);
      setIsPreviewOpen(true);
    },
    onHistory: (lead) => {
      setSelectedLead(lead);
      setPreviewTab('History');
      setOpenChatView(false);
      setIsPreviewOpen(true);
    },
    onWhatsapp: (lead) => {
      setSelectedLead(lead);
      setPreviewTab('Overview');
      setOpenChatView(true);
      setIsPreviewOpen(true);
    },
    onCall: (lead) => {
      setSelectedLead(lead);
    }
  });

  const headerActions = (
    <>
      <ColumnModifierDropdown />
      <LeadsFilterDropdown />
      <Button className="h-11 rounded-[16px] text-xs font-black text-[#4A1D59] border border-purple-100 bg-[#FBF2FF] px-6 hover:bg-purple-100 transition-colors">
        <Download className="w-4 h-4 mr-2" /> Download Excel
      </Button>
    </>
  );

  const filterTabs = (
    <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
      {['All', 'Hot/Prospect', 'Warm/Interested', 'Cold/Followup', 'Lost/Dead', 'Ready To Visit'].map(tab => (
        <button
          key={tab}
          onClick={() => setActiveFilterTab(tab)}
          className={`px-4 py-3 text-[13px] font-black whitespace-nowrap transition-all flex flex-col items-center gap-1.5 ${activeFilterTab === tab ? 'text-[#371D45]' : 'text-[#B29AC0] hover:text-[#371D45]'}`}
        >
          <span>{tab}</span>
          <div 
            className={`h-1.5 rounded-full transition-all duration-300 ${activeFilterTab === tab ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
            style={{ 
              background: tab === 'All' 
                ? 'linear-gradient(90deg, #D00000 5.29%, #F9EF30 25%, #7ACFFA 50%, #939393 75%, #1D9825 100%)' 
                : tab === 'Hot/Prospect' ? '#D00000'
                : tab === 'Warm/Interested' ? '#F98030'
                : tab === 'Cold/Followup' ? '#7ACFFA'
                : tab === 'Lost/Dead' ? '#939393'
                : tab === 'Ready To Visit' ? '#1D9825'
                : '#4A1D59'
            }}
          />
        </button>
      ))}
    </div>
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
            <span>Leads</span>
            <span className="text-gray-300">/</span>
            <span className="text-[#4A1D59]">{activeTab}</span>
          </div>

          {/* Top Navigation Bar */}
          <div className="bg-[#EAE2F1] -mx-6 px-6 py-2 mb-6 flex items-center gap-2">
            {['Lead Basket', 'Lead Report'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-full text-sm font-black transition-all ${activeTab === tab 
                  ? 'bg-[#371D45] text-white shadow-lg' 
                  : 'text-[#371D45] hover:bg-white/20'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Stat Cards Container */}
          <div className="flex gap-4 mb-5 overflow-x-auto no-scrollbar pb-1">
            <LeadStatCard 
              label="New Leads" 
              value="145" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<UserCheck />}
              bgGradient="linear-gradient(151.16deg, rgba(43, 127, 255, 0.1) 7.98%, rgba(21, 93, 252, 0.1) 92.02%)"
              borderTopColor="#BEDBFF80"
              iconBg="#2B7FFF"
            />
            <LeadStatCard 
              label="Calls Done" 
              value="102" 
              trend={{ value: '5.2%', isPositive: true }}
              icon={<Phone />}
              bgGradient="linear-gradient(151.26deg, rgba(173, 70, 255, 0.1) 8%, rgba(152, 16, 250, 0.1) 92%)"
              borderTopColor="#E9D4FF80"
              iconBg="#AD46FF"
            />
            <LeadStatCard 
              label="Not Answered" 
              value="40" 
              trend={{ value: '5.2%', isPositive: false }}
              icon={<PhoneOff />}
              bgGradient="linear-gradient(151.26deg, rgba(246, 51, 154, 0.1) 8%, rgba(230, 0, 118, 0.1) 92%)"
              borderTopColor="#FCCEE880"
              iconBg="#F6339A"
            />
          </div>

          {/* Add Lead Action */}
          <div className="flex justify-end mb-4">
            <Button 
              onClick={() => navigate("/sales/leads/edit")}
              className="bg-[#4A1D59] hover:bg-[#351C43] rounded-2xl h-12 px-8 font-black shadow-xl shadow-purple-100 transition-all active:scale-95 group">
              <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" /> Add Lead
            </Button>
          </div>

          {/* Main Table using SalesTable */}
          <SalesTable
            title={activeTab}
            columns={leadColumns}
            actions={leadActions}
            data={leads}
            onRowClick={handleLeadClick}
            headerActions={headerActions}
            filterTabs={filterTabs}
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
      />
    </div>
  );
};

export default SalesLeadsPage;
