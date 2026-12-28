import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";
import {
  ArrowLeft,
  Edit2,
  FileText,
  History,
  Phone,
  Check,
  Maximize2,
  Mic,
  Trash2,
} from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";
import BookingForm from './BookingForm';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { PortalBasePath } from '@/features/auth/utils/roleRouting';
import {
  type LeadSourceContext,
  SECTION_ORDER,
  CONTEXT_DEPTH,
  getDefaultOpenSection,
  type PreviewLead,
  SUB_STATUSES,
} from '@/features/sales/lead-preview/leadPreviewConfig';

export type { LeadSourceContext } from '@/features/sales/lead-preview/leadPreviewConfig';
export { getDefaultOpenSection } from '@/features/sales/lead-preview/leadPreviewConfig';
import { LeadPreviewChatView } from '@/features/sales/lead-preview/LeadPreviewChatView';
import { LeadPreviewProfileCard } from '@/features/sales/lead-preview/LeadPreviewProfileCard';
import { LeadPreviewOverviewTab } from '@/features/sales/lead-preview/LeadPreviewOverviewTab';
import { LeadPreviewStatusTab } from '@/features/sales/lead-preview/LeadPreviewStatusTab';
import { LeadPreviewHistoryTab } from '@/features/sales/lead-preview/LeadPreviewHistoryTab';
import { LeadPreviewNotesTab } from '@/features/sales/lead-preview/LeadPreviewNotesTab';

interface LeadPreviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
  lead: PreviewLead | null;
  defaultTab?: string;
  openChatView?: boolean;
  sourceContext?: LeadSourceContext;
  basePath?: PortalBasePath;
  enableReassign?: boolean;
  onDeleteLead?: (lead: PreviewLead) => void;
}

const LeadPreviewPanel: React.FC<LeadPreviewPanelProps> = ({ isOpen, onClose, lead, defaultTab, openChatView = false, sourceContext = 'leads', basePath = '/sales', enableReassign = false, onDeleteLead }) => {
  const navigate = useNavigate();
  const [activeMiniTab, setActiveMiniTab] = useState('Overview');
  const [historyFilter, setHistoryFilter] = useState('All');
  const [isChatView, setIsChatView] = useState(false);
  const [chatTarget, setChatTarget] = useState('Lead');

  // Compute which sections are visible based on source context
  const depth = CONTEXT_DEPTH[sourceContext] ?? CONTEXT_DEPTH.leads;
  const visibleSections = new Set(SECTION_ORDER.slice(0, depth));

  // Accordion Section States (Multiple can stay open, Lead Enquiry Info open by default)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    enquiry: true,
    visit: false,
    revisit: false,
    booking: false,
    payment: false,
    registration: false,
    cancellation: false,
  });

  const toggleSection = (key: string) => {
    setOpenSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Reset activeMiniTab and openSections when panel opens based on defaultTab and sourceContext
  useEffect(() => {
    if (isOpen) {
      setActiveMiniTab(defaultTab ?? 'Overview');
      const defaultSec = getDefaultOpenSection(sourceContext);
      setOpenSections({
        enquiry: defaultSec === 'enquiry',
        visit: defaultSec === 'visit',
        revisit: defaultSec === 'revisit',
        booking: defaultSec === 'booking',
        payment: defaultSec === 'payment',
        registration: defaultSec === 'registration',
        cancellation: defaultSec === 'cancellation',
      });
    }
  }, [isOpen, defaultTab, sourceContext]);

  // Synchronize isChatView when panel opens or openChatView prop changes
  useEffect(() => {
    if (isOpen) {
      setIsChatView(!!openChatView);
    }
  }, [isOpen, openChatView]);

  // Status Editing State
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedSubStatus, setSelectedSubStatus] = useState<string | null>(null);
  const [scheduledDate, setScheduledDate] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [discountedDate, setDiscountedDate] = useState('');
  const [discountedRate, setDiscountedRate] = useState('');
  const [notesText, setNotesText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isDiscountedDatePickerOpen, setIsDiscountedDatePickerOpen] = useState(false);

  const handleMicClick = () => {
    type SpeechRecognitionCtor = new () => {
      continuous: boolean;
      interimResults: boolean;
      lang: string;
      onstart: () => void;
      onend: () => void;
      onerror: () => void;
      onresult: (event: { results: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void;
      start: () => void;
      stop: () => void;
    };
    const speechWindow = window as Window & {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        if (transcript) {
          setNotesText((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };

      if (isListening) {
        recognition.stop();
      } else {
        recognition.start();
      }
    } else {
      setIsListening((prev) => !prev);
    }
  };

  const subStatuses = SUB_STATUSES;

  const needsDate = ['Callback', 'Schedule Meeting', 'Schedule Site Visit'].includes(selectedStatus || '');

  if (!lead) return null;

  const leadRawId = (lead.id || '13123').toString().replace('#', '');

  return (
    <Sheet open={isOpen} onOpenChange={(val) => {
      if (!val) {
        setIsChatView(false);
        setActiveMiniTab('Overview');
        setSelectedStatus(null);
        setSelectedSubStatus(null);
      }
      onClose();
    }}>
      <SheetContent className="sm:max-w-[600px] w-full p-0 border-none bg-[#F8FAFC] overflow-y-auto flex flex-col">
        {selectedStatus === 'Book' && (
          <BookingForm
            leadName={lead.name}
            onClose={() => setSelectedStatus(null)}
          />
        )}
        {/* Header Actions */}
        <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={isChatView ? () => setIsChatView(false) : onClose}
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-gray-600" />
            </button>
            <h2 className="text-xl font-black text-[#60337C] tracking-tight">{isChatView ? "WhatsApp" : "Lead Preview"}</h2>
          </div>

          <div className="flex items-center gap-1">
            {[
              { icon: Edit2, color: 'text-emerald-500 hover:bg-emerald-50', title: 'Edit Lead', onClick: () => navigate(`${basePath}/leads/edit/${leadRawId}`) },
              { icon: FileText, color: 'text-lime-600 hover:bg-lime-50', title: 'Notes', onClick: () => { setIsChatView(false); setActiveMiniTab('Notes'); } },
              { icon: History, color: 'text-amber-500 hover:bg-amber-50', title: 'History', onClick: () => { setIsChatView(false); setActiveMiniTab('History'); } },
              { icon: FaWhatsapp, color: 'text-emerald-600 hover:bg-emerald-50', title: 'WhatsApp', onClick: () => setIsChatView(true) },
              { icon: Phone, color: 'text-blue-600 hover:bg-blue-50', title: 'Call', onClick: () => { } },
              { icon: Maximize2, color: 'text-purple-600 hover:bg-purple-50', title: 'Expand Full Page', onClick: () => navigate(`${basePath}/leads/${leadRawId}/overview`, { state: { sourceContext } }) },
              ...(onDeleteLead ? [{ icon: Trash2, color: 'text-red-500 hover:bg-red-50', title: 'Delete Lead', onClick: () => onDeleteLead(lead) }] : []),
            ].map((action, i) => (
              <button
                key={i}
                onClick={action.onClick}
                title={action.title}
                className={cn(
                  "p-2 rounded-xl transition-all active:scale-95 cursor-pointer",
                  action.color,
                  action.title === 'Call' && 'lg:hidden'
                )}
              >
                <action.icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {isChatView ? (
            <LeadPreviewChatView
              leadName={lead.name}
              chatTarget={chatTarget}
              onChatTargetChange={setChatTarget}
            />
          ) : (
            <>
              {/* Profile Card */}
              <LeadPreviewProfileCard lead={lead} />

              {/* Mini Tabs */}
              <div className="flex items-center gap-8 border-b border-gray-200 pb-px shrink-0">
                {['Overview', 'Status', 'History', 'Notes'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveMiniTab(tab)}
                    className={cn(
                      "pb-3 text-sm font-black transition-all relative cursor-pointer",
                      activeMiniTab === tab ? "text-[#60337C]" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    {tab}
                    {activeMiniTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#60337C] rounded-full"></div>}
                  </button>
                ))}
              </div>

              <div className="flex-1">
                {activeMiniTab === 'Overview' ? (
                  <LeadPreviewOverviewTab
                    visibleSections={visibleSections}
                    openSections={openSections}
                    onToggleSection={toggleSection}
                    onChangeStatusClick={() => setActiveMiniTab('Status')}
                    onNavigateToSection={(sectionPath) =>
                      navigate(`${basePath}/leads/${leadRawId}/${sectionPath}`, { state: { sourceContext } })
                    }
                    enableReassign={enableReassign}
                    onDeleteLead={onDeleteLead ? () => onDeleteLead(lead) : undefined}
                  />
                ) : activeMiniTab === 'Status' ? (
                  <LeadPreviewStatusTab
                    selectedStatus={selectedStatus}
                    onSelectStatus={setSelectedStatus}
                    selectedSubStatus={selectedSubStatus}
                    onSelectSubStatus={setSelectedSubStatus}
                    subStatuses={subStatuses}
                    needsDate={needsDate}
                    scheduledDate={scheduledDate}
                    onScheduledDateChange={setScheduledDate}
                    isPickerOpen={isPickerOpen}
                    onPickerOpenChange={setIsPickerOpen}
                    discountedDate={discountedDate}
                    onDiscountedDateChange={setDiscountedDate}
                    discountedRate={discountedRate}
                    onDiscountedRateChange={setDiscountedRate}
                    isDiscountedDatePickerOpen={isDiscountedDatePickerOpen}
                    onDiscountedDatePickerOpenChange={setIsDiscountedDatePickerOpen}
                    showDiscountedRate={basePath === '/sales'}
                  />
                ) : activeMiniTab === 'History' ? (
                  <LeadPreviewHistoryTab
                    historyFilter={historyFilter}
                    onHistoryFilterChange={setHistoryFilter}
                  />
                ) : activeMiniTab === 'Notes' ? (
                  <LeadPreviewNotesTab />
                ) : null}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {isChatView ? (
          <div className="sticky bottom-0 bg-white/80 backdrop-blur-md p-6 border-t border-gray-100 shrink-0">
            <Button className="w-full h-14 rounded-2xl bg-[#5C3471] hover:bg-[#4A295C] text-white font-black text-sm tracking-tight shadow-xl shadow-purple-100 active:scale-[0.98] transition-all">
              Send Message
            </Button>
          </div>
        ) : activeMiniTab === 'Status' ? (
          <div className="sticky bottom-0 bg-white/80 backdrop-blur-md p-6 border-t border-gray-100 flex gap-3 shrink-0">
            <Button variant="outline" onClick={() => { setActiveMiniTab('Overview'); setSelectedStatus(null); setSelectedSubStatus(null); }} className="flex-1 h-12 rounded-xl text-gray-500 font-bold border-gray-100">
              Cancel
            </Button>
            <Button className="flex-1 h-12 rounded-xl bg-[#60337C] hover:bg-[#351C43] text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-100">
              Save and Next
            </Button>
            <Button className="flex-1 h-12 rounded-xl bg-[#60337C] hover:bg-[#25132F] text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-100">
              Save and Close
            </Button>
          </div>
        ) : activeMiniTab === 'Notes' ? (
          <div className="sticky bottom-0 bg-white/80 backdrop-blur-md p-6 border-t border-gray-100 shrink-0">
            <div className="relative bg-white border border-gray-200 rounded-[24px] p-2 flex items-center gap-3 shadow-sm focus-within:ring-2 focus-within:ring-purple-100 transition-all">
              <Textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Type here"
                className="flex-1 min-h-[50px] max-h-[120px] border-none focus-visible:ring-0 resize-none py-2.5 px-4 font-semibold text-sm text-gray-600 placeholder:text-gray-400 shadow-none"
              />
              <div className="flex items-center gap-3 shrink-0 pr-1">
                <button
                  type="button"
                  onClick={handleMicClick}
                  className={cn(
                    "p-2 text-[#60337C] hover:bg-purple-50 rounded-xl transition-all cursor-pointer",
                    isListening && "text-red-500 bg-red-50 animate-pulse"
                  )}
                  title={isListening ? "Listening..." : "Voice Note"}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <button className="w-11 h-11 rounded-2xl bg-[#60337C] flex items-center justify-center text-white hover:bg-[#25132F] transition-all shadow-md active:scale-95 shrink-0">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
};

export default LeadPreviewPanel;
