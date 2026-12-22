/**
 * @file LeadExpandedPage.tsx
 * @description Full-page lead workspace displaying profile summary, mini-tabs
 * (Overview, Status, History, Notes, WhatsApp chat), and stage-gated pipeline sections.
 */
import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { PortalBasePath } from '@/features/auth/utils/roleRouting';
import BookingForm from '@/features/sales/components/BookingForm';
import { type LeadSourceContext, getDefaultOpenSection } from '@/features/sales/components/LeadPreviewPanel';
import {
  SECTION_ORDER_EXPANDED,
  EXPANDED_CONTEXT_DEPTH,
  ALL_SECTIONS_LIST,
  SAMPLE_INSTALLMENTS,
  type InstallmentItem,
} from '@/features/sales/lead-expanded/leadExpandedConfig';
import { LeadExpandedHeader } from '@/features/sales/lead-expanded/LeadExpandedHeader';
import { LeadProfileSidebar } from '@/features/sales/lead-expanded/LeadProfileSidebar';
import { LeadChatView } from '@/features/sales/lead-expanded/LeadChatView';
import { LeadStatusTab } from '@/features/sales/lead-expanded/LeadStatusTab';
import { LeadHistoryTab } from '@/features/sales/lead-expanded/LeadHistoryTab';
import { LeadNotesTab } from '@/features/sales/lead-expanded/LeadNotesTab';
import { LeadEnquirySection } from '@/features/sales/lead-expanded/LeadEnquirySection';
import { LeadVisitSection } from '@/features/sales/lead-expanded/LeadVisitSection';
import { LeadRevisitSection } from '@/features/sales/lead-expanded/LeadRevisitSection';
import { LeadBookingSection } from '@/features/sales/lead-expanded/LeadBookingSection';
import { LeadPaymentSection } from '@/features/sales/lead-expanded/LeadPaymentSection';
import { LeadRegistrationSection } from '@/features/sales/lead-expanded/LeadRegistrationSection';
import { LeadCancellationSection } from '@/features/sales/lead-expanded/LeadCancellationSection';

interface LeadExpandedPageProps {
  section?: string;
  basePath?: PortalBasePath;
}

const LeadExpandedPage: React.FC<LeadExpandedPageProps> = ({ section: propSection, basePath = '/sales' }) => {
  const { id, section: urlSection } = useParams<{ id: string; section?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const sourceContext: LeadSourceContext = (location.state as { sourceContext?: LeadSourceContext } | null)?.sourceContext ?? 'leads';
  const depth = EXPANDED_CONTEXT_DEPTH[sourceContext];
  const allowedSections = new Set(SECTION_ORDER_EXPANDED.slice(0, depth));

  // Normalize section key (enquiry / overview maps to default open section based on context)
  const defaultSection = getDefaultOpenSection(sourceContext);
  const initialSection = propSection || urlSection || defaultSection;
  const [activeSection, setActiveSection] = useState<string>(
    initialSection === 'overview' ? defaultSection : initialSection
  );
  const [activeTab, setActiveTab] = useState<string>('Overview');

  // WhatsApp Chat View State
  const [isChatView, setIsChatView] = useState(false);
  const [chatTarget, setChatTarget] = useState('Lead');

  // Status Editing State
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedSubStatus, setSelectedSubStatus] = useState<string | null>(null);
  const [scheduledDate, setScheduledDate] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [discountedDate, setDiscountedDate] = useState('');
  const [discountedRate, setDiscountedRate] = useState('');
  const [isDiscountedDatePickerOpen, setIsDiscountedDatePickerOpen] = useState(false);
  const [notesText, setNotesText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [historyFilter, setHistoryFilter] = useState('All');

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

  // Installment update panel state
  const [expandedInstallment, setExpandedInstallment] = useState<number | null>(null);
  const [paymentMode, setPaymentMode] = useState('');
  const [amountReceived, setAmountReceived] = useState('');
  // Cheque
  const [chequeNumber, setChequeNumber] = useState('');
  const [chequeDate, setChequeDate] = useState('');
  const [chequeBankName, setChequeBankName] = useState('');
  const [depositDate, setDepositDate] = useState('');
  const [chequeImageFile, setChequeImageFile] = useState<File | null>(null);
  const [depositSlipFile, setDepositSlipFile] = useState<File | null>(null);
  // RTGS / NEFT
  const [utrNumber, setUtrNumber] = useState('');
  const [transferDate, setTransferDate] = useState('');
  const [rtgsBankName, setRtgsBankName] = useState('');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  // Cash
  const [paymentDate, setPaymentDate] = useState('');
  const [cashRemarks, setCashRemarks] = useState('');
  // Delay
  const [paymentDelayed, setPaymentDelayed] = useState(false);
  const [delayType, setDelayType] = useState('');
  const [delayDuration, setDelayDuration] = useState('');
  const [customDelayDate, setCustomDelayDate] = useState('');
  const [delayRemarks, setDelayRemarks] = useState('');

  // Registration accordion state
  const [regOpenSections, setRegOpenSections] = useState<Record<string, boolean>>({
    overview: true,
    kyc: true,
    stage1: true,
    stage2: true,
    stage3: true,
    stage4: true,
    final: true,
    timeline: true,
    readiness: true,
  });

  const toggleRegSection = (key: string) => {
    setRegOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Registration stage completion / lock states
  const [stage1Completed, setStage1Completed] = useState(false);
  const [stage1Locked, setStage1Locked] = useState(false);

  const [stage2Completed, setStage2Completed] = useState(false);
  const [stage2Locked, setStage2Locked] = useState(false);

  const [stage3Completed, setStage3Completed] = useState(false);
  const [stage3Locked, setStage3Locked] = useState(false);

  const [stage4Completed, setStage4Completed] = useState(false);
  const [stage4Locked, setStage4Locked] = useState(false);

  // Stage locking popup
  const [lockingStageKey, setLockingStageKey] = useState<string | null>(null);
  const confirmLockStage = () => {
    if (lockingStageKey === 'stage1') setStage1Locked(true);
    if (lockingStageKey === 'stage2') setStage2Locked(true);
    if (lockingStageKey === 'stage3') setStage3Locked(true);
    if (lockingStageKey === 'stage4') setStage4Locked(true);
    setLockingStageKey(null);
  };

  // Registration interactive mode states
  const [readingMode, setReadingMode] = useState<'Physical' | 'Online Meeting' | 'Video Call'>('Physical');
  const [customerSigningMode, setCustomerSigningMode] = useState<'Physical' | 'Digital'>('Physical');
  const [showReschedule, setShowReschedule] = useState(true);

  const resetUpdateForm = () => {
    setPaymentMode('');
    setAmountReceived('');
    setChequeNumber('');
    setChequeDate('');
    setChequeBankName('');
    setDepositDate('');
    setChequeImageFile(null);
    setDepositSlipFile(null);
    setUtrNumber('');
    setTransferDate('');
    setRtgsBankName('');
    setReceiptFile(null);
    setPaymentDate('');
    setCashRemarks('');
    setPaymentDelayed(false);
    setDelayType('');
    setDelayDuration('');
    setCustomDelayDate('');
    setDelayRemarks('');
  };

  const handleOpenInstallment = (idx: number) => {
    if (expandedInstallment === idx) {
      setExpandedInstallment(null);
      resetUpdateForm();
    } else {
      setExpandedInstallment(idx);
      resetUpdateForm();
    }
  };

  const handleSaveChanges = (installment: InstallmentItem) => {
    console.log('Save installment update', { installment, paymentMode, amountReceived, paymentDelayed, delayType, delayDuration });
    setExpandedInstallment(null);
    resetUpdateForm();
  };

  // Installment data
  const installments = SAMPLE_INSTALLMENTS;


  const leadId = id || '13123';
  const leadRawId = leadId.toString().replace('#', '');

  const handleSectionChange = (key: string) => {
    setActiveSection(key);
    setActiveTab('Overview');
    navigate(`${basePath}/leads/${leadRawId}/${key}`, { replace: true, state: { sourceContext } });
  };


  // Sample lead data matching exact UI screenshots
  const lead = {
    id: `#${leadRawId}`,
    name: 'Sunny Jaiswal',
    phone: '+91 1234123456',
    email: 'abcabc@gmail.com',
    location: 'Vikhroli East, Central Mumbai',
    specs: 'Buy • Residential • Flat • 1 BHK • INR 87.78 Lacs',
    assignedTo: 'Sanjana Maurya',
    assignedRole: 'Sales Executive',
    created: '15-12-2025 07:19 PM',
    modifiedBy: 'Nikhil G Dige',
    modifiedTime: '15-12-2025 07:19 PM'
  };

  const sectionsList = ALL_SECTIONS_LIST.filter(s => allowedSections.has(s.key as (typeof SECTION_ORDER_EXPANDED)[number]));

  return (
    <div className="min-h-screen bg-[#F0EEF6] font-sans flex flex-col text-slate-800">
      {selectedStatus === 'Book' && (
        <BookingForm
          leadName={lead.name}
          onClose={() => setSelectedStatus(null)}
        />
      )}
      {/* Top Header Navigation Bar & Secondary Mini-Tabs */}
      <LeadExpandedHeader
        activeTab={activeTab}
        onBack={() => navigate(`${basePath}/leads`)}
        onEditLead={() => navigate(`${basePath}/leads/edit/${leadRawId}`)}
        onSelectTab={setActiveTab}
        onOpenNotes={() => { setIsChatView(false); setActiveTab('Notes'); }}
        onOpenHistory={() => { setIsChatView(false); setActiveTab('History'); }}
        onOpenWhatsApp={() => { setActiveTab('Overview'); setIsChatView(true); }}
        onMinimize={() => navigate(`${basePath}/leads`, { state: { openPreviewId: leadRawId } })}
      />

      {/* Main Full Page Content Container: 2 Columns */}
      <main className="flex-1 p-6 md:p-8 flex flex-col lg:flex-row gap-6 max-w-[1600px] w-full mx-auto">

        {/* LEFT SIDEBAR CARDS COLUMN */}
        <LeadProfileSidebar
          lead={lead}
          onOpenWhatsApp={() => { setActiveTab('Overview'); setIsChatView(true); }}
          onOpenNotes={() => { setIsChatView(false); setActiveTab('Notes'); }}
          onChangeStatus={() => setActiveTab('Status')}
        />

        {/* RIGHT MAIN CONTENT AREA */}
        <section className="flex-1 space-y-5 min-w-0">

          {isChatView ? (
            <LeadChatView
              leadName={lead.name}
              chatTarget={chatTarget}
              onChatTargetChange={setChatTarget}
              onCancel={() => setIsChatView(false)}
            />
          ) : activeTab === 'Status' ? (
            <LeadStatusTab
              selectedStatus={selectedStatus}
              onSelectStatus={setSelectedStatus}
              selectedSubStatus={selectedSubStatus}
              onSelectSubStatus={setSelectedSubStatus}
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
              notesText={notesText}
              onNotesTextChange={setNotesText}
              onCancel={() => {
                setActiveTab('Overview');
                setSelectedStatus(null);
                setSelectedSubStatus(null);
              }}
            />
          ) : activeTab === 'History' ? (
            <LeadHistoryTab
              historyFilter={historyFilter}
              onFilterChange={setHistoryFilter}
            />
          ) : activeTab === 'Notes' ? (
            <LeadNotesTab
              notesText={notesText}
              onNotesTextChange={setNotesText}
              isListening={isListening}
              onMicClick={handleMicClick}
            />
          ) : (
            <>
              {/* Top Section Nav Tabs Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {sectionsList.map((sec) => (
                  <button
                    key={sec.key}
                    onClick={() => handleSectionChange(sec.key)}
                    className={cn(
                      "px-5 py-2 rounded-full text-xs font-black transition-all border cursor-pointer shrink-0",
                      activeSection === sec.key
                        ? "bg-[#60337C] text-white border-[#60337C] shadow-md"
                        : "bg-white/80 text-[#60337C] border-transparent hover:bg-white hover:border-purple-100"
                    )}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              {/* SECTION EXPANDED CARD */}
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">

                {/* 1. LEAD INFO SECTION */}
                {activeSection === 'enquiry' && <LeadEnquirySection />}

                {/* 2. VISIT SECTION */}
                {activeSection === 'visit' && <LeadVisitSection />}

                {/* 3. REVISIT SECTION */}
                {activeSection === 'revisit' && <LeadRevisitSection />}

                {/* 4. BOOKING SECTION */}
                {activeSection === 'booking' && <LeadBookingSection />}

                {/* 5. PAYMENT SECTION */}
                {activeSection === 'payment' && (
                  <LeadPaymentSection
                    installments={installments}
                    expandedInstallment={expandedInstallment}
                    onOpenInstallment={handleOpenInstallment}
                    onCloseInstallment={() => {
                      setExpandedInstallment(null);
                      resetUpdateForm();
                    }}
                    onSaveChanges={handleSaveChanges}
                    paymentMode={paymentMode}
                    onPaymentModeChange={setPaymentMode}
                    amountReceived={amountReceived}
                    onAmountReceivedChange={setAmountReceived}
                    chequeNumber={chequeNumber}
                    onChequeNumberChange={setChequeNumber}
                    chequeDate={chequeDate}
                    onChequeDateChange={setChequeDate}
                    chequeBankName={chequeBankName}
                    onChequeBankNameChange={setChequeBankName}
                    depositDate={depositDate}
                    onDepositDateChange={setDepositDate}
                    chequeImageFile={chequeImageFile}
                    onChequeImageFileChange={setChequeImageFile}
                    depositSlipFile={depositSlipFile}
                    onDepositSlipFileChange={setDepositSlipFile}
                    utrNumber={utrNumber}
                    onUtrNumberChange={setUtrNumber}
                    transferDate={transferDate}
                    onTransferDateChange={setTransferDate}
                    rtgsBankName={rtgsBankName}
                    onRtgsBankNameChange={setRtgsBankName}
                    receiptFile={receiptFile}
                    onReceiptFileChange={setReceiptFile}
                    paymentDate={paymentDate}
                    onPaymentDateChange={setPaymentDate}
                    cashRemarks={cashRemarks}
                    onCashRemarksChange={setCashRemarks}
                    paymentDelayed={paymentDelayed}
                    onPaymentDelayedChange={setPaymentDelayed}
                    delayType={delayType}
                    onDelayTypeChange={setDelayType}
                    delayDuration={delayDuration}
                    onDelayDurationChange={setDelayDuration}
                    customDelayDate={customDelayDate}
                    onCustomDelayDateChange={setCustomDelayDate}
                    delayRemarks={delayRemarks}
                    onDelayRemarksChange={setDelayRemarks}
                  />
                )}

                {/* 6. REGISTRATION SECTION */}
                {activeSection === 'registration' && (
                  <LeadRegistrationSection
                    regOpenSections={regOpenSections}
                    onToggleSection={toggleRegSection}
                    stage1Completed={stage1Completed}
                    onStage1CompletedChange={setStage1Completed}
                    stage1Locked={stage1Locked}
                    stage2Completed={stage2Completed}
                    onStage2CompletedChange={setStage2Completed}
                    stage2Locked={stage2Locked}
                    stage3Completed={stage3Completed}
                    onStage3CompletedChange={setStage3Completed}
                    stage3Locked={stage3Locked}
                    stage4Completed={stage4Completed}
                    onStage4CompletedChange={setStage4Completed}
                    stage4Locked={stage4Locked}
                    lockingStageKey={lockingStageKey}
                    onRequestLockStage={setLockingStageKey}
                    onConfirmLockStage={confirmLockStage}
                    readingMode={readingMode}
                    onReadingModeChange={setReadingMode}
                    customerSigningMode={customerSigningMode}
                    onCustomerSigningModeChange={setCustomerSigningMode}
                    showReschedule={showReschedule}
                    onToggleReschedule={() => setShowReschedule(!showReschedule)}
                  />
                )}

                {/* 7. CANCELLATION SECTION */}
                {activeSection === 'cancellation' && <LeadCancellationSection />}

              </div>
            </>
          )}
        </section>


      </main>
    </div>
  );
};

export default LeadExpandedPage;
