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
  Calendar,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  FileText,
  X
} from 'lucide-react';
import LeadPreviewPanel from '@/components/dashboard/sales/LeadPreviewPanel';
import SiteVisitColumnModifier from '@/components/dashboard/sales/SiteVisitColumnModifier';
import LeadsFilterDropdown from '@/components/dashboard/sales/LeadsFilterPanel';

import SalesTable from '@/components/dashboard/sales/table/SalesTable';
import siteVisitColumns from '@/components/dashboard/sales/columns/siteVisitColumns.tsx';
import createLeadActions from '@/components/dashboard/sales/actions/leadActions';

const SiteVisitPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All Visit');
  const [activeFilterTab, setActiveFilterTab] = useState('All');
  const [selectedLead, setSelectedLead] = useState<Record<string, unknown> | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<string>('Overview');
  const [openChatView, setOpenChatView] = useState<boolean>(false);
  const [isAllConfigsOpen, setIsAllConfigsOpen] = useState<boolean>(false);

  if (!isAuthenticated) return <Navigate to="/" replace />;

  const visits = [
    { id: '#13123', name: 'Rahul Sharma', contact: '******2413', requirement: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', status: 'Warm', source: 'Marketing' },
    { id: '#13123', name: 'Rahul Sharma', contact: '******2413', requirement: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', status: 'Cold', source: 'Marketing' },
    { id: '#13123', name: 'Rahul Sharma', contact: '******2413', requirement: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', status: 'Lost', source: 'Marketing' },
    { id: '#13123', name: 'Rahul Sharma', contact: '******2413', requirement: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', status: 'Ready To Revisit', source: 'Marketing' },
    { id: '#13123', name: 'Rahul Sharma', contact: '******2413', requirement: '1 BHK, 2 BHK', budget: '₹90L - ₹1.5 Cr', status: 'Hot', source: 'Marketing' },
  ];

  const handleRowClick = (visit: Record<string, unknown>) => {
    setSelectedLead(visit);
    setIsPreviewOpen(true);
  };

  const siteVisitActions = createLeadActions<{ id: string;[key: string]: unknown }>({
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
      <SiteVisitColumnModifier />
      <LeadsFilterDropdown />
      <Button className="h-11 rounded-[16px] text-xs font-black text-[#60337C] border border-purple-100 bg-[#FBF2FF] px-6 hover:bg-purple-100 transition-colors">
        <Download className="w-4 h-4 mr-2" /> Download Excel
      </Button>
    </>
  );

  const filterTabs = (
    <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
      {['All', 'Hot/Prospect', 'Warm/Interested', 'Cold/Followup', 'Lost/Dead', 'Ready To Revisit'].map(tab => (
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
                        : tab === 'Ready To Revisit' ? '#1D9825'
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
            <span>Site Visit</span>
            <span className="text-gray-300">/</span>
            <span className="text-[#60337C] uppercase">{activeTab}</span>
          </div>

          {/* Top Navigation Bar */}
          <div className="bg-[#EAE2F1] -mx-6 px-6 py-2 mb-6 flex items-center gap-2">
            {['All Visit', 'Report/Stats'].map(tab => (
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

          {/* Custom Site Visit Stat Cards (No horizontal scroll, compact grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            {/* Card 1: Visit Breakdown */}
            <div className="bg-[#EEF4FF] rounded-[20px] p-3.5 border border-[#D5E3FC]">
              <h4 className="text-xs font-bold text-[#3E1C55] mb-2">Visit Breakdown</h4>
              <div className="flex items-center justify-between gap-1.5">
                {/* Scheduled */}
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                    <Calendar className="w-3 h-3 text-blue-500" />
                    <span>Scheduled</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 tracking-tight">40</div>
                  <div className="inline-flex items-center gap-0.5 bg-[#DCFCE7] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    <TrendingUp className="w-2.5 h-2.5" />
                    <span>+5.2%</span>
                  </div>
                </div>

                {/* Completed */}
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                    <CheckCircle2 className="w-3 h-3 text-purple-500" />
                    <span>Completed</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 tracking-tight">
                    12<span className="text-[10px] text-gray-400 font-normal">/20</span>
                  </div>
                  <div className="inline-flex items-center gap-0.5 bg-[#DCFCE7] text-[#15803D] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    <TrendingUp className="w-2.5 h-2.5" />
                    <span>+5.2%</span>
                  </div>
                </div>

                {/* Missed */}
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                    <AlertCircle className="w-3 h-3 text-rose-500" />
                    <span>Missed</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 tracking-tight">6</div>
                  <div className="inline-flex items-center gap-0.5 bg-[#FEE2E2] text-[#B91C1C] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    <TrendingDown className="w-2.5 h-2.5" />
                    <span>-5.2%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Lead Status Breakdown */}
            <div className="bg-[#F6EEFD] rounded-[20px] p-3.5 border border-[#E9D9F8]">
              <h4 className="text-xs font-bold text-[#3E1C55] mb-2">Lead Status Breakdown</h4>
              <div className="grid grid-cols-4 gap-1.5">
                <div className="bg-[#FBCFCF] rounded-xl py-2 px-1 text-center flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-[#A51D1D]">12</span>
                  <span className="text-[10px] font-bold text-[#A51D1D]">Hot</span>
                </div>
                <div className="bg-[#FCE3CF] rounded-xl py-2 px-1 text-center flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-[#C45E12]">8</span>
                  <span className="text-[10px] font-bold text-[#C45E12]">Warm</span>
                </div>
                <div className="bg-[#D7E7FE] rounded-xl py-2 px-1 text-center flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-[#1E60B8]">10</span>
                  <span className="text-[10px] font-bold text-[#1E60B8]">Cold</span>
                </div>
                <div className="bg-[#DDD9E3] rounded-xl py-2 px-1 text-center flex flex-col items-center justify-center">
                  <span className="text-lg font-black text-[#5C5566]">5</span>
                  <span className="text-[10px] font-bold text-[#5C5566]">Lost</span>
                </div>
              </div>
            </div>

            {/* Card 3: Configuration Breakdown (Relative for Popover) */}
            <div className="bg-[#FDF0F6] rounded-[20px] p-3.5 border border-[#F9D7E8] relative">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-xs font-bold text-[#3E1C55]">Configuration Breakdown</h4>
                <button
                  onClick={() => setIsAllConfigsOpen(!isAllConfigsOpen)}
                  className="bg-[#F9D6E7] hover:bg-[#F4C2DC] text-[#A53478] text-[9px] font-bold px-2 py-0.5 rounded-full cursor-pointer transition-colors flex items-center gap-0.5"
                >
                  <span>View all</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 w-10">1 BHK</span>
                  <div className="h-1.5 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#341B54] rounded-full" style={{ width: '65%' }} />
                  </div>
                  <span className="text-xs font-black text-slate-800 w-4 text-right">15</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 w-10">2 BHK</span>
                  <div className="h-1.5 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#6B3E9E] rounded-full" style={{ width: '80%' }} />
                  </div>
                  <span className="text-xs font-black text-slate-800 w-4 text-right">18</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700 w-10">3 BHK</span>
                  <div className="h-1.5 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#AA88DA] rounded-full" style={{ width: '35%' }} />
                  </div>
                  <span className="text-xs font-black text-slate-800 w-4 text-right">7</span>
                </div>
              </div>

              {/* All Configurations Popover (Attached below Card 3, no screen backdrop) */}
              {isAllConfigsOpen && (
                <div className="absolute top-[calc(100%+8px)] right-0 z-40 bg-[#FDF0F6] rounded-[24px] p-4 border border-[#F9D7E8] shadow-2xl w-72 md:w-80 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-[#3E1C55]">All Configurations</h3>
                    <button
                      onClick={() => setIsAllConfigsOpen(false)}
                      className="p-1 text-slate-400 hover:text-slate-700 transition-colors rounded-full hover:bg-black/5"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {/* 2 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">2 BHK</span>
                      <div className="h-2 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                        <div className="h-full bg-[#6B3E9E] rounded-full" style={{ width: '85%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">18</span>
                    </div>
                    {/* 1 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">1 BHK</span>
                      <div className="h-2 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                        <div className="h-full bg-[#341B54] rounded-full" style={{ width: '70%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">15</span>
                    </div>
                    {/* 3 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">3 BHK</span>
                      <div className="h-2 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                        <div className="h-full bg-[#AA88DA] rounded-full" style={{ width: '40%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">7</span>
                    </div>
                    {/* 1 RK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">1 RK</span>
                      <div className="h-2 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                        <div className="h-full bg-[#6B3E9E] rounded-full" style={{ width: '30%' }} />
                      </div>
                      <span className="text-xs font-black text-slate-800 w-5 text-right">5</span>
                    </div>
                    {/* 4 BHK */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-bold text-slate-700 w-10">4 BHK</span>
                      <div className="h-2 flex-1 bg-[#F9D8E8] rounded-full overflow-hidden">
                        <div className="h-full bg-[#AA88DA] rounded-full" style={{ width: '20%' }} />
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

            {/* Card 4: Ready to Revisit */}
            <div className="bg-[#FFF0E5] rounded-[20px] p-3.5 border border-[#FDE0CE]">
              <h4 className="text-xs font-bold text-[#3E1C55] mb-2">Ready to Revisit</h4>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-black text-slate-900 tracking-tight">20</span>
                <div className="bg-[#DDECD2] border border-[#C5E1B1] text-[#2F5917] px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 shadow-sm">
                  <FileText className="w-3 h-3" />
                  <span>8 with cheque</span>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['Marketing', 'Chembur', 'Vikhroli', 'Ghatkopar', '90 lacs - 1 Cr'].map(filter => (
              <div key={filter} className="flex items-center gap-2 bg-[#F1F5F9] border border-gray-100 px-4 py-2 rounded-xl text-[10px] font-black text-[#60337C] uppercase tracking-widest shadow-sm">
                {filter}
                <X className="w-3.5 h-3.5 text-gray-400 hover:text-red-400 cursor-pointer transition-colors" />
              </div>
            ))}
          </div>

          {/* Table using SalesTable */}
          <SalesTable
            title="Site Visits"
            columns={siteVisitColumns}
            actions={siteVisitActions}
            data={visits}
            onRowClick={handleRowClick}
            headerActions={headerActions}
            filterTabs={filterTabs}
            totalEntries={40}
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
        sourceContext="sitevisit"
      />

    </div>
  );
};

export default SiteVisitPage;
