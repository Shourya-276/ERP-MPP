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
  PhoneOff,
  Link as LinkIcon
} from 'lucide-react';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';
import ColumnModifierDropdown from '@/components/dashboard/sales/ColumnModifierDropdown';
import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import leadColumns from '@/components/dashboard/sales/columns/leadColumns.tsx';
import createLeadActions from '@/components/dashboard/sales/actions/leadActions';
import StatusBadge from '@/components/dashboard/sales/table/StatusBadge';
import { ColumnDef } from '@/types/salesTable';

interface LeadStatCardProps {
  label: string;
  value: string | number;
  trend?: { value: string; isPositive: boolean };
  icon: React.ReactNode;
  bgGradient: string;
  borderTopColor: string;
  iconBg: string;
}

const LeadStatCard = ({ label, value, trend, icon, bgGradient, borderTopColor, iconBg }: LeadStatCardProps) => (
  <div
    className="rounded-[24px] p-5 flex-1 shadow-sm flex items-center justify-between min-w-[240px] relative overflow-hidden border border-white"
    style={{ background: bgGradient, borderTop: `1px solid ${borderTopColor}` }}
  >
    <div className="relative z-10 space-y-1">
      <p className="text-[13px] font-black text-[#60337C] tracking-tight">{label}</p>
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

interface SalesLeadItem {
  id: string;
  date?: string;
  name: string;
  contact?: string;
  visitScheduledOn?: string;
  remarks?: string;
  source?: string;
  status?: string;
  [key: string]: unknown;
}

const SalesLeadsPage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Lead Basket');
  const [activeFilterTab, setActiveFilterTab] = useState('All');
  const [selectedLead, setSelectedLead] = useState<SalesLeadItem | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);

  const location = useLocation();

  const leads = [
    { id: '#13101', date: 'Today', name: 'Rahul Sharma', contact: '******2413', visitScheduledOn: '19/05/2026', remarks: 'Call Back\nNot Answered', source: '99 Acres', status: 'Hot' },
    { id: '#13102', date: 'Today', name: 'Rahul Verma', contact: '******2413', visitScheduledOn: '19/05/2026', remarks: 'Call Back\nNot Answered', source: 'MagicBricks', status: 'Warm' },
    { id: '#13103', date: '19/06/2026', name: 'R. Sharma', contact: '******2413', visitScheduledOn: '19/05/2026', remarks: 'Meeting Scheduled', source: '99 Acres', status: 'Ready To Visit' },
    { id: '#13104', date: 'Today', name: 'Priya Gupta', contact: '******8871', visitScheduledOn: '19/05/2026', remarks: 'Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
    { id: '#13105', date: '18/06/2026', name: 'Priya G.', contact: '******8871', visitScheduledOn: '19/05/2026', remarks: 'Call Back Later', source: '99 Acres', status: 'Cold' },
    { id: '#13106', date: '17/06/2026', name: 'Amit Kumar', contact: '******5523', visitScheduledOn: '19/05/2026', remarks: 'Not Interested', source: 'MagicBricks', status: 'Lost' },
    { id: '#13107', date: '16/06/2026', name: 'Sunita Patel', contact: '******7734', visitScheduledOn: '19/05/2026', remarks: 'Site Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
    { id: '#13108', date: '16/06/2026', name: 'Sunita Patel', contact: '******7734', visitScheduledOn: '19/05/2026', remarks: 'Site Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
    { id: '#13109', date: '16/06/2026', name: 'Sunita Patel', contact: '******7734', visitScheduledOn: '19/05/2026', remarks: 'Site Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
    { id: '#13110', date: '16/06/2026', name: 'Sunita Patel', contact: '******7734', visitScheduledOn: '19/05/2026', remarks: 'Site Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
    { id: '#13111', date: '16/06/2026', name: 'Sunita Patel', contact: '******7734', visitScheduledOn: '19/05/2026', remarks: 'Site Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
    { id: '#13112', date: '16/06/2026', name: 'Sunita Patel', contact: '******7734', visitScheduledOn: '19/05/2026', remarks: 'Site Visit Scheduled', source: 'Housing.com', status: 'Ready To Visit' },
  ];

  const isReadyToVisitTab = activeFilterTab === 'Ready To Visit';

  const filteredLeads = leads.filter(lead => {
    if (activeFilterTab === 'All') return true;
    if (activeFilterTab === 'Hot/Prospect') return lead.status === 'Hot' || lead.status === 'Hot/Prospect';
    if (activeFilterTab === 'Warm/Interested') return lead.status === 'Warm' || lead.status === 'Warm/Interested';
    if (activeFilterTab === 'Cold/Followup') return lead.status === 'Cold' || lead.status === 'Cold/Followup';
    if (activeFilterTab === 'Lost/Dead') return lead.status === 'Lost' || lead.status === 'Lost/Dead';
    if (activeFilterTab === 'Ready To Visit') return true;
    return true;
  }).map(lead => {
    if (isReadyToVisitTab) {
      return { ...lead, status: 'Ready To Visit' };
    }
    return lead;
  });

  const dynamicColumns: ColumnDef<SalesLeadItem>[] = [
    {
      key: 'id',
      header: 'Sr. no',
      accessor: 'id',
      className: 'text-[11px] font-bold text-gray-400',
    },
    {
      key: 'date',
      header: 'Date',
      accessor: 'date',
      className: 'text-[13px] font-bold text-gray-600',
    },
    {
      key: 'name',
      header: 'Lead Name',
      accessor: 'name',
      cell: (item: SalesLeadItem, index?: number) => (
        <div className="flex items-center gap-2">
          <span className="text-sm font-black text-gray-900 hover:text-purple-600 transition-colors text-left inline-block">
            {item.name}
          </span>
          {index !== undefined && index < 3 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF9E6] border border-[#FDE68A] text-[#D97706] text-[11px] font-bold shrink-0">
              <LinkIcon className="w-3 h-3 text-[#D97706]" />
              DUP x3
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'contact',
      header: 'Contact No.',
      accessor: 'contact',
      className: 'text-xs font-bold text-gray-600',
    },
    ...(isReadyToVisitTab ? [
      {
        key: 'visitScheduledOn',
        header: 'Visit Scheduled On',
        accessor: 'visitScheduledOn',
        cell: (item: SalesLeadItem) => (
          <span className="text-xs font-bold text-red-600">
            {item.visitScheduledOn || '19/05/2026'}
          </span>
        ),
      }
    ] : [
      {
        key: 'remarks',
        header: 'Remarks',
        accessor: 'remarks',
        className: 'leading-relaxed',
        cell: (item: SalesLeadItem) => {
          const parts = item.remarks ? item.remarks.split('\n') : [];
          return (
            <div>
              <span className="text-red-500 block text-xs font-black">{parts[0] || item.remarks}</span>
              {parts[1] && <span className="text-gray-400 block text-[10px] italic font-bold">{parts[1]}</span>}
            </div>
          );
        },
      }
    ]),
    {
      key: 'source',
      header: 'Source',
      accessor: 'source',
      className: 'text-[13px] font-bold text-gray-600',
    },
    {
      key: 'status',
      header: 'Status',
      accessor: 'status',
      align: 'center',
      cell: (item: SalesLeadItem) => <StatusBadge status={item.status} variant="lead" />,
    },
  ];

  const handleLeadClick = (lead: SalesLeadItem) => {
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

  const leadActions = createLeadActions<SalesLeadItem>({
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
      <Button className="h-11 rounded-[16px] text-xs font-black text-[#60337C] border border-purple-100 bg-[#FBF2FF] px-6 hover:bg-purple-100 transition-colors">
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
          className={`px-4 py-3 text-[13px] font-black whitespace-nowrap transition-all flex flex-col items-center gap-1.5 ${activeFilterTab === tab ? 'text-[#60337C]' : 'text-[#B29AC0] hover:text-[#60337C]'}`}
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
                          : '#60337C'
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
            <span className="text-[#60337C]">{activeTab}</span>
          </div>

          {/* Top Navigation Bar */}
          <div className="bg-[#EAE2F1] -mx-6 px-6 py-2 mb-6 flex items-center gap-2">
            {['Lead Basket', 'Lead Report'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-full text-sm font-black transition-all ${activeTab === tab
                  ? 'bg-[#60337C] text-white shadow-lg'
                  : 'text-[#60337C] hover:bg-white/20'}`}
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
              className="bg-[#60337C] hover:bg-[#351C43] rounded-2xl h-12 px-8 font-black shadow-xl shadow-purple-100 transition-all active:scale-95 group">
              <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" /> Add Lead
            </Button>
          </div>

          {/* Main Table using SalesTable */}
          <SalesTable
            title={activeTab}
            columns={dynamicColumns}
            actions={leadActions}
            data={filteredLeads}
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
        sourceContext="leads"
      />
    </div>
  );
};

export default SalesLeadsPage;
