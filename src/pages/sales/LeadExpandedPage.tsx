import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  ArrowLeft, 
  Edit2, 
  Calendar, 
  RotateCcw, 
  Bookmark, 
  CreditCard, 
  Building, 
  AlertTriangle, 
  User, 
  Phone, 
  Mail, 
  MapPin,
  FileText,
  MessageCircle,
  Clock,
  Tag,
  ExternalLink,
  Minimize2,
  CheckCircle2,
  Download,
  Send,
  Plus,
  Upload,
  X,
  ChevronDown,
  ChevronUp,
  Lock,
  ShieldCheck,
  FileCheck,
  Landmark,
  Check,
  XCircle,
  AlertCircle,
  Sparkles,
  BookOpen,
  ThumbsDown,
  Slash,
  Percent,
  Calendar as CalendarIcon,
  Paperclip,
  Mic
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import DateTimePicker from '@/components/dashboard/sales/DateTimePicker';
import BookingForm from '@/components/dashboard/sales/BookingForm';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type LeadSourceContext, getDefaultOpenSection } from '@/components/dashboard/sales/LeadPreviewPanel';

const SECTION_ORDER_EXPANDED = ['enquiry', 'visit', 'revisit', 'booking', 'payment', 'registration', 'cancellation'] as const;
const EXPANDED_CONTEXT_DEPTH: Record<LeadSourceContext, number> = {
  leads:        1,
  sitevisit:    2,
  revisit:      3,
  booking:      4,
  payment:      5,
  registration: 6,
  cancellation: 7,
  salesreport:  7,
  inventory:    7,
};


interface LeadExpandedPageProps {
  section?: string;
}

const FieldGroup = ({ label, value, valueClass }: { label: string; value: React.ReactNode; valueClass?: string }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">{label}</p>
    <p className={cn("text-xs font-bold text-[#371D45] break-words", valueClass)}>{value || '---'}</p>
  </div>
);

const SectionHeading = ({ title }: { title: string }) => (
  <div className="pt-3 pb-1 border-t border-purple-100/60">
    <p className="text-[10px] font-black text-[#4A1D59] uppercase tracking-widest">{title}</p>
  </div>
);

const LeadExpandedPage: React.FC<LeadExpandedPageProps> = ({ section: propSection }) => {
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

  const subStatuses: Record<string, string[]> = {
    'Callback': ['Follow up', 'Plan Postponed', 'To Schedule A Meeting', 'Busy', 'Not Reachable', 'Not Answered', 'Need More Info', 'To Schedule Site Visit'],
    'Schedule Meeting': ['On call', 'In Person', 'Online'],
    'Schedule Site Visit': ['First Visit', 'Revisit'],
    'Not Interested': ['Unmatched Budget', 'Different Location', 'Different Requirements'],
    'Drop': ['Wrong/Invalid No', 'Purchased From Others', 'Not looking', 'Ringing Not Received'],
    'Expression Of Interest': []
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

  const handleSaveChanges = (installment: { num: number; dueDate: string; dueAmount: string; mode: string; paymentDate: string; amountReceived: string; status: string }) => {
    console.log('Save installment update', { installment, paymentMode, amountReceived, paymentDelayed, delayType, delayDuration });
    setExpandedInstallment(null);
    resetUpdateForm();
  };

  // Installment data
  const installments = [
    { num: 1, dueDate: '15-Jan-2025', dueAmount: '₹5,00,000',  mode: 'Cheque', paymentDate: '15-Jan-2025', amountReceived: '₹5,00,000', status: 'Paid' },
    { num: 2, dueDate: '15-Apr-2025', dueAmount: '₹10,00,000', mode: 'RTGS',   paymentDate: '—',           amountReceived: '—',          status: 'Pending' },
    { num: 3, dueDate: '15-Jul-2025', dueAmount: '₹10,00,000', mode: 'Cheque', paymentDate: '—',           amountReceived: '—',          status: 'Pending' },
    { num: 4, dueDate: '15-Oct-2025', dueAmount: '₹10,00,000', mode: '—',      paymentDate: '—',           amountReceived: '—',          status: 'Pending' },
    { num: 5, dueDate: '15-Jan-2026', dueAmount: '₹10,00,000', mode: '—',      paymentDate: '—',           amountReceived: '—',          status: 'Pending' },
    { num: 6, dueDate: '15-Apr-2026', dueAmount: '₹10,00,000', mode: '—',      paymentDate: '—',           amountReceived: '—',          status: 'Pending' },
  ];

  // Reusable upload box
  const UploadBox = ({ label, file, onChange }: { label: string; file: File | null; onChange: (f: File | null) => void }) => (
    <label className="flex-1 min-w-[200px] cursor-pointer">
      <div className="flex items-center gap-2 px-4 py-3 border border-dashed border-purple-300 rounded-xl bg-white hover:bg-purple-50/40 transition-colors">
        <Upload className="w-4 h-4 text-[#4A1D59]" />
        <span className="text-xs font-bold text-[#4A1D59] truncate">{file ? file.name : label}</span>
      </div>
      <input type="file" className="hidden" onChange={e => onChange(e.target.files?.[0] ?? null)} />
    </label>
  );

  // Field style helpers
  const inputCls = "w-full h-10 bg-white border border-gray-200 rounded-xl px-3 text-xs font-bold text-[#371D45] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all";
  const labelCls = "block text-xs font-black text-[#371D45] mb-1";
  const selectCls = "w-full h-10 bg-white border border-gray-200 rounded-xl px-3 text-xs font-bold text-[#371D45] focus:outline-none focus:ring-2 focus:ring-purple-200 appearance-none cursor-pointer transition-all";


  const leadId = id || '13123';
  const leadRawId = leadId.toString().replace('#', '');

  const handleSectionChange = (key: string) => {
    setActiveSection(key);
    setActiveTab('Overview');
    navigate(`/sales/leads/${leadRawId}/${key}`, { replace: true, state: { sourceContext } });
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

  const allSectionsList = [
    { key: 'enquiry', label: 'Lead Info' },
    { key: 'visit', label: 'Visit' },
    { key: 'revisit', label: 'Revisit' },
    { key: 'booking', label: 'Booking' },
    { key: 'payment', label: 'Payment' },
    { key: 'registration', label: 'Registration' },
    { key: 'cancellation', label: 'Cancellation' },
  ];
  const sectionsList = allSectionsList.filter(s => allowedSections.has(s.key as (typeof SECTION_ORDER_EXPANDED)[number]));

  return (
    <div className="min-h-screen bg-[#F0EEF6] font-sans flex flex-col text-slate-800">
      {selectedStatus === 'Book' && (
        <BookingForm 
          leadName={lead.name}
          onClose={() => setSelectedStatus(null)} 
        />
      )}
      {/* Top Header Navigation Bar */}

      <header className="sticky top-0 z-50 bg-white border-b border-purple-100 shadow-xs px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/sales/leads')}
            className="flex items-center gap-2 text-[#371D45] hover:text-purple-900 font-black text-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
            Lead Preview
          </button>
        </div>

        {/* Top Right Action Icons */}
        <div className="flex items-center gap-2">
          {[
            { icon: Edit2, title: 'Edit Lead', color: 'text-blue-500 hover:bg-blue-50', onClick: () => navigate(`/sales/leads/edit/${leadRawId}`) },
            { icon: FileText, title: 'Note', color: 'text-amber-500 hover:bg-amber-50', onClick: () => { setIsChatView(false); setActiveTab('Notes'); } },
            { icon: Clock, title: 'History', color: 'text-slate-500 hover:bg-slate-50', onClick: () => { setIsChatView(false); setActiveTab('History'); } },
            { icon: FaWhatsapp, title: 'WhatsApp', color: 'text-emerald-600 hover:bg-emerald-50', onClick: () => { setActiveTab('Overview'); setIsChatView(true); } },
            { icon: Phone, title: 'Call', color: 'text-blue-600 hover:bg-blue-50', onClick: () => {} },
            { icon: Minimize2, title: 'Close Full Screen', color: 'text-purple-600 hover:bg-purple-50', onClick: () => navigate('/sales/leads', { state: { openPreviewId: leadRawId } }) },
          ].map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              title={action.title}
              className={cn("p-2 rounded-xl transition-all cursor-pointer active:scale-95", action.color)}
            >
              <action.icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </header>

      {/* Secondary Mini-Tabs Bar under Top Header */}
      <div className="bg-white border-b border-purple-100 px-8 py-0 flex items-center gap-8">
        {['Overview', 'Status', 'History', 'Notes'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "py-3 text-xs font-black transition-all relative cursor-pointer",
              activeTab === tab ? "text-[#371D45]" : "text-gray-400 hover:text-gray-600"
            )}
          >
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#371D45] rounded-full" />}
          </button>
        ))}
      </div>

      {/* Main Full Page Content Container: 2 Columns */}
      <main className="flex-1 p-6 md:p-8 flex flex-col lg:flex-row gap-6 max-w-[1600px] w-full mx-auto">
        
        {/* LEFT SIDEBAR CARDS COLUMN */}
        <aside className="w-full lg:w-[320px] shrink-0 space-y-4">
          
          {/* Profile Card */}
          <div className="bg-white rounded-2xl p-5 shadow-xs border border-purple-100/70 space-y-4 text-center relative overflow-hidden">
            <div className="flex flex-col items-center gap-2">
              <Avatar className="w-20 h-20 border-4 border-[#FBF2FF] shadow-sm">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.name}`} />
                <AvatarFallback className="bg-purple-100 text-purple-900 font-black text-xl">{lead.name[0]}</AvatarFallback>
              </Avatar>
              <h2 className="text-lg font-black text-[#371D45]">{lead.name}</h2>
              <p className="text-xs font-bold text-gray-500">{lead.email}</p>
            </div>

            <div className="space-y-2 text-left pt-2 border-t border-purple-50 text-xs font-bold text-gray-600">
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>{lead.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-gray-300 shrink-0" />
                <span className="text-gray-400">---</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>{lead.location}</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="inline-block bg-[#FBF5FF] border border-purple-100 text-[#371D45] font-black text-[10px] px-3 py-1.5 rounded-full uppercase tracking-wider">
                {lead.specs}
              </span>
            </div>

            {/* Quick action buttons at bottom of profile card */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-purple-50">
              <button
                onClick={() => { setActiveTab('Overview'); setIsChatView(true); }}
                className="flex flex-col items-center justify-center p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <FaWhatsapp className="w-4 h-4 mb-1 text-emerald-600" />
                <span className="text-[10px] font-black">WhatsApp</span>
              </button>
              <button className="flex flex-col items-center justify-center p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer">
                <Phone className="w-4 h-4 mb-1 text-blue-600" />
                <span className="text-[10px] font-black">Call</span>
              </button>
              <button
                onClick={() => { setIsChatView(false); setActiveTab('Notes'); }}
                className="flex flex-col items-center justify-center p-2 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 mb-1 text-purple-600" />
                <span className="text-[10px] font-black">Notes</span>
              </button>
            </div>
          </div>

          {/* Lead Status Card */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-2.5">
            <h3 className="text-xs font-black text-[#371D45] tracking-tight">Lead Status</h3>
            <div className="bg-[#FFF8E7] border border-[#FFE7A5] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-900">
                  <User className="w-3.5 h-3.5" />
                  <span className="text-xs font-black">Not Interested - Unmatched Budget</span>
                </div>
                <Button 
                  size="sm" 
                  className="h-6 bg-[#4A1D59] hover:bg-[#371D45] text-white font-black text-[9px] uppercase tracking-wider px-2.5 rounded-md" 
                  onClick={() => setActiveTab("Status")}
                >
                  Change
                </Button>
              </div>
              <div className="flex items-center gap-2 text-amber-900/70 pl-5">
                <MessageCircle className="w-3 h-3 text-amber-600" />
                <span className="text-[10px] font-bold italic">Not interested</span>
              </div>
            </div>
          </div>

          {/* Tags Card */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-2.5">
            <h3 className="text-xs font-black text-[#371D45] tracking-tight">Tags</h3>
            <div className="flex flex-wrap gap-1.5">
              {['Hot', 'Warm', 'Cold', 'Lost', 'Ready To Visit'].map((t) => (
                <span
                  key={t}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border flex items-center gap-1",
                    t === 'Lost' ? "bg-[#FFF6D8] border-[#FFE7A5] text-[#371D45]" : "bg-white border-gray-100 text-gray-400"
                  )}
                >
                  <Tag className="w-3 h-3" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Assigned To Card */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-2">
            <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">ASSIGNED TO</p>
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 border border-purple-100">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
                <AvatarFallback>SM</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs font-black text-[#371D45]">{lead.assignedTo}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{lead.assignedRole}</p>
              </div>
            </div>
          </div>

          {/* Last Activity Card */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-purple-100/70 space-y-3">
            <h3 className="text-xs font-black text-[#371D45] tracking-tight">Last Activity</h3>
            <div className="space-y-2 text-xs font-bold">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">CREATED</p>
                <p className="text-gray-700">{lead.created}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">MODIFIED BY</p>
                <p className="text-purple-900 font-bold">{lead.modifiedBy}</p>
                <p className="text-[10px] text-gray-400">{lead.modifiedTime}</p>
              </div>
            </div>
          </div>

        </aside>

        {/* RIGHT MAIN CONTENT AREA */}
        <section className="flex-1 space-y-5 min-w-0">
          
          {isChatView ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              {/* Lead Name Card */}
              <div className="bg-white rounded-3xl p-6 shadow-xs border border-purple-100/70">
                <p className="text-base font-black text-[#371D45]">
                  <span className="opacity-60 font-bold">Lead:</span> {lead.name}
                </p>
              </div>

              {/* WhatsApp Chat Card */}
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
                {/* Lead / Project toggle */}
                <div className="flex gap-4">
                  {['Lead', 'Project'].map(pill => (
                    <button
                      key={pill}
                      onClick={() => setChatTarget(pill)}
                      className={cn(
                        "px-8 py-2.5 rounded-full text-xs font-black transition-all border-2 cursor-pointer",
                        chatTarget === pill ? "bg-[#FFF6D8] border-[#FFE7A5] text-[#371D45]" : "bg-white border-gray-100 text-gray-400 hover:border-purple-200"
                      )}
                    >
                      {pill}
                    </button>
                  ))}
                </div>

                {/* Select Template */}
                <div className="space-y-2">
                  <p className="text-sm font-black text-[#371D45] tracking-tight">Select Template</p>
                  <Select>
                    <SelectTrigger className="h-12 bg-gray-100/50 border-none rounded-2xl px-5 font-bold text-gray-500 focus:ring-0 text-xs">
                      <SelectValue placeholder="Select Template" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                      <SelectItem value="site-visit">Site Visit Reminder</SelectItem>
                      <SelectItem value="follow-up">General Follow-up</SelectItem>
                      <SelectItem value="cost-sheet">Share Cost Sheet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message Preview */}
                <div className="space-y-2">
                  <p className="text-sm font-black text-[#371D45] tracking-tight">Message</p>
                  <div className="bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-3xl p-6 space-y-4 min-h-[200px]">
                    <p className="text-xs font-bold text-gray-400 leading-relaxed">
                      Ex. Dear {lead.name}, As per our telephonic Discussion your site visit is confirm. This is a reminder message please confirm the time sir.
                    </p>
                    <p className="text-xs font-bold text-gray-400">Thank you</p>
                    <div>
                      <p className="text-xs font-bold text-gray-400">Regards,</p>
                      <p className="text-xs font-bold text-gray-400">Vikram Surelia</p>
                    </div>
                  </div>
                </div>

                {/* Attachment + Send */}
                <div className="flex items-center justify-between pt-2">
                  <button className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border-2 border-[#371D45] text-[#371D45] font-black text-xs uppercase tracking-widest hover:bg-purple-50 transition-all active:scale-95 cursor-pointer">
                    <Paperclip className="w-4 h-4" />
                    Attachment
                  </button>
                  <Button
                    onClick={() => setIsChatView(false)}
                    variant="outline"
                    className="text-xs font-bold text-gray-500 border-gray-200 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </Button>
                </div>
              </div>

              {/* Send Message footer */}
              <div className="bg-white rounded-3xl p-5 shadow-xs border border-purple-100/70">
                <Button className="w-full h-12 rounded-2xl bg-[#371D45] hover:bg-[#25132F] text-white font-black text-sm tracking-tight shadow-lg active:scale-[0.98] transition-all">
                  Send Message
                </Button>
              </div>
            </div>
          ) : activeTab === 'Status' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              {/* Update Status Card */}

              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-base font-black text-[#371D45] tracking-tight">Update Status</h3>

                  {!selectedStatus || selectedStatus === 'Book' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { name: 'Callback', icon: Phone },
                        { name: 'Expression Of Interest', icon: Sparkles },
                        { name: 'Schedule Meeting', icon: Calendar },
                        { name: 'Schedule Site Visit', icon: User },
                        { name: 'Book', icon: BookOpen },
                        { name: 'Not Interested', icon: ThumbsDown },
                        { name: 'Drop', icon: Slash },
                        { name: 'Discounted Rate', icon: Percent }
                      ].map(({ name, icon: Icon }) => (
                        <button
                          key={name}
                          onClick={() => setSelectedStatus(name)}
                          className={cn(
                            "px-4 py-3.5 rounded-2xl text-xs font-black border transition-all flex items-center gap-2.5 shadow-2xs active:scale-95 cursor-pointer",
                            selectedStatus === name
                              ? "bg-[#4A1D59] text-white border-[#4A1D59]"
                              : "border-gray-200 text-[#371D45] hover:border-[#4A1D59] hover:bg-purple-50/50 bg-white"
                          )}
                        >
                          <Icon className={cn("w-4 h-4 shrink-0", selectedStatus === name ? "text-white" : "text-purple-600")} />
                          <span className="truncate">{name}</span>
                        </button>
                      ))}
                    </div>
                  ) : selectedStatus === 'Discounted Rate' ? (
                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-5 py-2 rounded-xl text-xs font-black text-[#371D45] shadow-xs flex items-center gap-3">
                          Discounted Rate
                        </div>
                        <button 
                          type="button"
                          onClick={() => { 
                            setSelectedStatus(null); 
                            setSelectedSubStatus(null); 
                            setDiscountedDate('');
                            setDiscountedRate('');
                          }}
                          className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-xs font-black text-[#371D45] tracking-tight block">
                            Date
                          </label>
                          <Popover open={isDiscountedDatePickerOpen} onOpenChange={setIsDiscountedDatePickerOpen}>
                            <PopoverTrigger asChild>
                              <div className="relative cursor-pointer group">
                                <Input 
                                  value={discountedDate}
                                  onChange={(e) => setDiscountedDate(e.target.value)}
                                  placeholder="19/06/2025" 
                                  className="h-12 rounded-xl border-gray-200 focus:ring-[#371D45] bg-white px-4 font-bold text-xs text-[#371D45] placeholder:text-gray-400 group-hover:border-purple-200 transition-all cursor-pointer"
                                />
                                <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              </div>
                            </PopoverTrigger>
                            <PopoverContent className="p-0 border-none bg-transparent shadow-none w-auto" align="start">
                              <DateTimePicker 
                                onSet={(val) => { setDiscountedDate(val); setIsDiscountedDatePickerOpen(false); }} 
                                onCancel={() => setIsDiscountedDatePickerOpen(false)} 
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-black text-[#371D45] tracking-tight block">
                            Discounted Rate
                          </label>
                          <Input 
                            value={discountedRate}
                            onChange={(e) => setDiscountedRate(e.target.value)}
                            placeholder="₹75 LPA, 5% Discount" 
                            className="h-12 rounded-xl border-gray-200 focus:ring-[#371D45] bg-white px-4 font-bold text-xs text-[#371D45] placeholder:text-gray-400 hover:border-purple-200 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-5 py-2 rounded-xl text-xs font-black text-[#371D45] shadow-xs flex items-center gap-3">
                          {selectedStatus}
                        </div>
                        <button 
                          onClick={() => { setSelectedStatus(null); setSelectedSubStatus(null); }}
                          className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>

                      {subStatuses[selectedStatus] && subStatuses[selectedStatus].length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {subStatuses[selectedStatus].map(sub => (
                            <button 
                              key={sub} 
                              onClick={() => setSelectedSubStatus(sub)}
                              className={cn(
                                "px-4 py-2 rounded-xl text-xs font-black border transition-all active:scale-95 cursor-pointer",
                                selectedSubStatus === sub 
                                  ? "bg-[#371D45] border-[#371D45] text-white shadow-md" 
                                  : "bg-white border-gray-200 text-gray-600 hover:border-purple-200 hover:bg-purple-50/40"
                              )}
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                      )}

                      {['Callback', 'Schedule Meeting', 'Schedule Site Visit'].includes(selectedStatus || '') && (
                        <div className="space-y-2 max-w-sm pt-2">
                          <label className="text-xs font-black text-[#371D45] tracking-tight block">Schedule Date</label>
                          <Popover open={isPickerOpen} onOpenChange={setIsPickerOpen}>
                            <PopoverTrigger asChild>
                              <div className="relative cursor-pointer group">
                                <Input 
                                  readOnly
                                  value={scheduledDate}
                                  placeholder="ex. 19/06/2025, 12:00 pm" 
                                  className="h-12 rounded-xl border-gray-200 focus:ring-[#371D45] bg-white px-4 font-bold text-xs text-gray-600 cursor-pointer group-hover:border-purple-200 transition-all"
                                />
                                <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              </div>
                            </PopoverTrigger>
                            <PopoverContent className="p-0 border-none bg-transparent shadow-none w-auto" align="start">
                              <DateTimePicker 
                                onSet={(val) => { setScheduledDate(val); setIsPickerOpen(false); }} 
                                onCancel={() => setIsPickerOpen(false)} 
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>


              {/* Notes Card */}
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-4">
                <h3 className="text-base font-black text-[#371D45] tracking-tight">Notes</h3>
                <Textarea 
                  value={notesText}
                  onChange={(e) => setNotesText(e.target.value)}
                  placeholder="ex. I want to say" 
                  className="min-h-[140px] rounded-2xl border-gray-200 focus:ring-[#371D45] bg-white p-4 font-bold text-xs text-[#371D45]"
                />
              </div>

              {/* Action Buttons Card */}
              <div className="bg-white rounded-3xl p-6 shadow-xs border border-purple-100/70 flex items-center justify-end gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => { setActiveTab('Overview'); setSelectedStatus(null); setSelectedSubStatus(null); }} 
                  className="h-11 rounded-xl text-gray-600 font-bold border-gray-200 px-6 text-xs hover:bg-gray-50"
                >
                  Cancel
                </Button>
                <Button className="h-11 rounded-xl bg-[#4A1D59] hover:bg-[#351C43] text-white font-black text-xs uppercase tracking-widest px-6 shadow-md">
                  Save and Next
                </Button>
                <Button className="h-11 rounded-xl bg-[#371D45] hover:bg-[#25132F] text-white font-black text-xs uppercase tracking-widest px-6 shadow-md">
                  Save and Close
                </Button>
              </div>
            </div>
          ) : activeTab === 'History' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white rounded-3xl p-6 shadow-xs border border-purple-100/70 space-y-6">
                <h3 className="text-base font-black text-[#371D45] tracking-tight">History</h3>
                <div className="flex items-center gap-6 bg-purple-50/50 p-3 rounded-2xl border border-purple-100">
                  {['All', 'Status', 'Assignment', 'Notes'].map(filter => (
                    <button 
                      key={filter}
                      onClick={() => setHistoryFilter(filter)}
                      className="flex items-center gap-2.5 px-3 py-1.5 transition-all group cursor-pointer"
                    >
                      <div className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
                        historyFilter === filter ? "border-[#371D45] bg-[#371D45]" : "border-gray-300 group-hover:border-purple-200"
                      )}>
                        {historyFilter === filter && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <span className={cn(
                        "text-xs font-bold transition-all",
                        historyFilter === filter ? "text-[#371D45]" : "text-gray-400 group-hover:text-gray-600"
                      )}>{filter}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-6 relative pl-4">
                  <div className="flex gap-8">
                    <div className="w-16 shrink-0 pt-1">
                      <p className="text-xs font-black text-[#371D45]">Today</p>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="bg-[#FFF9E7] border border-[#FFE7A5]/50 rounded-2xl p-4 text-xs font-bold space-y-2">
                        <p className="text-[#371D45]">Reason updated <span className="font-black text-[#371D45]">Not Answered → Different Requirements</span></p>
                        <p className="text-[#371D45]"><span className="font-black">Notes:</span> booked with competitor</p>
                        <p className="text-[#371D45]">Lead Status updated <span className="font-black text-[#371D45]">Callback → Not Interested</span></p>
                        <p className="text-[10px] text-gray-400 pt-1">Done by Anjali Pokharkar • 05:03 pm</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'Notes' ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
                <h3 className="text-base font-black text-[#371D45] tracking-tight">Notes</h3>
                <div className="bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-2xl p-4 space-y-2">
                  <p className="text-xs font-black text-[#371D45]">Sanjana Maurya</p>
                  <p className="text-xs font-bold text-gray-600">Not interested</p>
                  <p className="text-[10px] font-bold text-gray-400 text-right">16-12-2024 • 01:24 PM</p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="relative bg-white border border-gray-200 rounded-[20px] p-2 flex items-center gap-3 shadow-xs focus-within:ring-2 focus-within:ring-purple-100 focus-within:border-purple-300 transition-all">
                    <Textarea 
                      value={notesText}
                      onChange={(e) => setNotesText(e.target.value)}
                      placeholder="Type here" 
                      className="flex-1 min-h-[48px] max-h-[120px] border-none focus-visible:ring-0 resize-none py-2.5 px-3 font-semibold text-xs text-gray-700 placeholder:text-gray-400 shadow-none"
                    />
                    <div className="flex items-center gap-3 shrink-0 pr-1">
                      <button 
                        type="button"
                        onClick={handleMicClick}
                        className={cn(
                          "p-2 text-[#371D45] hover:bg-purple-50 rounded-xl transition-all cursor-pointer",
                          isListening && "text-red-500 bg-red-50 animate-pulse"
                        )}
                        title={isListening ? "Listening..." : "Voice Note"}
                      >
                        <Mic className="w-5 h-5" />
                      </button>
                      <Button className="h-10 w-10 md:h-11 md:w-11 rounded-xl bg-[#371D45] hover:bg-[#25132F] text-white p-0 flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-all">
                        <Check className="w-5 h-5 stroke-[2.5]" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
                        ? "bg-[#371D45] text-white border-[#371D45] shadow-md"
                        : "bg-white/80 text-[#371D45] border-transparent hover:bg-white hover:border-purple-100"
                    )}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              {/* SECTION EXPANDED CARD */}
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-purple-100/70 space-y-6">
                
                {/* 1. LEAD INFO SECTION */}
                {activeSection === 'enquiry' && (

              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-purple-50 pb-4">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#4A1D59]" />
                    <h3 className="text-base font-black text-[#371D45]">Lead Enquiry Info</h3>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-xs px-3 py-0.5 rounded-full border-none">
                    Active
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <FieldGroup label="Gender" value="Male" />
                  <FieldGroup label="Date of Birth" value="" />
                  <FieldGroup label="Marital Status" value="" />
                  <FieldGroup label="Anniversary Date" value="" />
                  <FieldGroup label="Lead Source" value="99 Acres" />
                  <FieldGroup label="Sub-Source" value="The Avenue" />
                  <FieldGroup label="Enquired For" value="" />
                  <FieldGroup label="Purpose" value="" />
                  <FieldGroup label="Buyer" value="" />
                  <FieldGroup label="Payment Plan" value="" />
                </div>

                <SectionHeading title="DETAILS" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Project</p>
                    <span className="inline-block px-3 py-1 bg-purple-50 border border-purple-200 text-[#371D45] rounded-full text-xs font-black">
                      Swastik Legacy
                    </span>
                  </div>
                  <FieldGroup label="Project Type" value="Residential" />
                  <FieldGroup label="Property Sub-Type" value="Flat" />
                  <FieldGroup label="BHK" value="3 BHK" />
                  <FieldGroup label="BHK Type" value="Others" />
                  <FieldGroup label="Min. Budget" value="INR 2.35 Cr" />
                  <FieldGroup label="Max. Budget" value="INR 2.35 Cr" />
                </div>

                <SectionHeading title="LOCATION" />
                <p className="text-xs font-bold text-[#371D45]">Chembur East, Central Mumbai, India</p>

                <SectionHeading title="OTHERS" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <FieldGroup label="Agency Name" value="" />
                  <FieldGroup label="Assign From" value="Vipul Shah" />
                  <FieldGroup label="Company Name" value="" />
                  <FieldGroup label="Referral Number" value="" />
                  <FieldGroup label="Carpet Area" value="" />
                  <FieldGroup label="Built-Up Area" value="" />
                  <FieldGroup label="Saleable Area" value="" />
                  <FieldGroup label="Deleted Date" value="" />
                  <FieldGroup label="Possession Needed By" value="" />
                  <FieldGroup label="Referral Email" value="" />
                  <FieldGroup label="Serial Number" value="TH0000005156" />
                  <FieldGroup label="Sourcing Manager" value="" />
                  <FieldGroup label="Closing Manager" value="" />
                  <FieldGroup label="Channel Partner Name" value="" />
                  <FieldGroup label="Campaign Name" value="" />
                  <FieldGroup label="Profession" value="" />
                  <FieldGroup label="Customer Location" value="" />
                </div>

                <SectionHeading title="FACEBOOK INFO" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <FieldGroup label="Ad ID" value="" />
                  <FieldGroup label="Ad Name" value="" />
                  <FieldGroup label="Ad Set ID" value="" />
                  <FieldGroup label="Ad Set Name" value="" />
                  <FieldGroup label="Page ID" value="" />
                  <FieldGroup label="Campaign ID" value="" />
                  <FieldGroup label="Campaign Name" value="" />
                  <FieldGroup label="Ad Account ID" value="" />
                  <FieldGroup label="Ad Account Name" value="" />
                  <FieldGroup label="Name" value="Vipul Shah" />
                  <FieldGroup label="Facebook ID" value="" />
                </div>

                <div className="bg-[#FFF9E7] border border-[#FFE7A5] rounded-2xl p-5 space-y-3">
                  <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest">OTHER PROJECT BOOKED</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Booked With Other Project</p>
                      <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">No</span>
                    </div>
                    <FieldGroup label="Project Name" value="" />
                    <FieldGroup label="Booked Rate" value="" />
                    <FieldGroup label="Builder / Developer" value="" />
                  </div>
                </div>
              </div>
            )}

            {/* 2. VISIT SECTION */}
            {activeSection === 'visit' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-purple-50 pb-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#4A1D59]" />
                    <h3 className="text-base font-black text-[#371D45]">Visit</h3>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-xs px-3 py-0.5 rounded-full border-none">
                    Scheduled
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Visit Scheduled</p>
                    <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Yes</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Status</p>
                    <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Confirmed</span>
                  </div>
                  <FieldGroup label="Scheduled Date" value="15 Jan 2026, 11:00 AM" />
                  <FieldGroup label="Assigned Agent" value="Sanjana Maurya" />
                </div>

                <div className="bg-[#FFF9E7] border border-[#FFE7A5] rounded-2xl p-4 flex items-center gap-3 text-amber-950 text-xs font-bold">
                  <MessageCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Client confirmed visit via WhatsApp. Will arrive at site office.</span>
                </div>
              </div>
            )}

            {/* 3. REVISIT SECTION */}
            {activeSection === 'revisit' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-purple-50 pb-4">
                  <div className="flex items-center gap-3">
                    <RotateCcw className="w-5 h-5 text-[#4A1D59]" />
                    <h3 className="text-base font-black text-[#371D45]">Revisit</h3>
                  </div>
                  <Badge className="bg-slate-100 text-slate-600 font-bold text-xs px-3 py-0.5 rounded-full border-none">
                    Not Scheduled
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <FieldGroup label="Revisit Scheduled" value="No" />
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Status</p>
                    <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-black">Pending</span>
                  </div>
                  <FieldGroup label="Scheduled Date" value="" />
                  <FieldGroup label="Assigned Agent" value="" />
                </div>
              </div>
            )}

            {/* 4. BOOKING SECTION */}
            {activeSection === 'booking' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-purple-50 pb-4">
                  <div className="flex items-center gap-3">
                    <Bookmark className="w-5 h-5 text-[#4A1D59]" />
                    <h3 className="text-base font-black text-[#371D45]">Booking</h3>
                  </div>
                  <Badge className="bg-slate-100 text-slate-600 font-bold text-xs px-3 py-0.5 rounded-full border-none">
                    Not Booked
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <FieldGroup label="Flat / Unit Booked" value="" />
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Car Parking Taken</p>
                    <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">No</span>
                  </div>
                  <FieldGroup label="Configuration" value="" />
                  <FieldGroup label="Carpet Area" value="" />
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Booking Form</p>
                  <button className="flex items-center gap-2 px-3.5 py-1.5 bg-purple-50 border border-purple-200 text-purple-800 rounded-full text-xs font-bold hover:bg-purple-100 transition-colors">
                    <FileText className="w-3.5 h-3.5 text-purple-600" />
                    Booking_Form.pdf
                    <ExternalLink className="w-3 h-3 text-purple-500" />
                  </button>
                </div>

                <SectionHeading title="BOOKING DETAILS" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
                  <FieldGroup label="Date of Booking" value="" />
                  <FieldGroup label="Date of Interest Expressed" value="" />
                  <FieldGroup label="Agreement Date" value="" />
                  <FieldGroup label="Token Amount Date" value="" />
                </div>
              </div>
            )}

            {/* 5. PAYMENT SECTION */}
            {activeSection === 'payment' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-purple-50 pb-4">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-[#4A1D59]" />
                    <h3 className="text-base font-black text-[#371D45]">Payment</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-amber-100 text-amber-700 font-bold text-xs px-3 py-0.5 rounded-full border-none">
                      Pending
                    </Badge>
                    <Button size="sm" className="bg-[#4A1D59] hover:bg-[#371D45] text-white font-bold text-xs rounded-xl px-4">
                      Update Payment
                    </Button>
                  </div>
                </div>

                {/* Top Summary Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4">
                  <FieldGroup label="1st Installment Paid" value="No" />
                  <FieldGroup label="Total Installments" value="6" />
                  <FieldGroup label="Installments Paid So Far" value="0" />
                  <FieldGroup label="Latest Installment" value="—" />
                  <FieldGroup label="Last Payment Date" value="—" />
                  <FieldGroup label="Outstanding Amount" value="—" />
                </div>

                {/* Payment Plan */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-black text-[#371D45]">Payment Plan</p>
                    <span className="px-2.5 py-0.5 bg-purple-100 text-purple-800 rounded-full text-[10px] font-bold">Auto-synced from Booking</span>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-2xl p-4 space-y-3">
                    <div className="grid grid-cols-3 gap-4 text-xs font-bold text-gray-700">
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Payment Plan</p>
                        <p>Construction Linked Plan</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Duration</p>
                        <p>18 Months</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Booking Amount</p>
                        <p>₹5,00,000</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-xs font-bold text-gray-700">
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Agreement Value</p>
                        <p>₹1,20,00,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">GST Applicable</p>
                        <p>Yes</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Stamp Duty Applicable</p>
                        <p>Yes</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Installment Schedule Table */}
                <div className="space-y-3">
                  <p className="text-xs font-black text-[#371D45]">Installment Schedule</p>
                  <div className="overflow-x-auto rounded-2xl border border-gray-100">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-purple-50/50 text-[#371D45] font-black border-b border-purple-100">
                        <tr>
                          <th className="p-3">Installment</th>
                          <th className="p-3">Due Date</th>
                          <th className="p-3">Due Amount</th>
                          <th className="p-3">Mode</th>
                          <th className="p-3">Payment Date</th>
                          <th className="p-3">Amount Received</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
                        {installments.map((inst) => (
                          <React.Fragment key={inst.num}>
                            <tr className={cn(expandedInstallment === inst.num && 'bg-purple-50/30')}>
                              <td className="p-3">{inst.num}</td>
                              <td className="p-3">{inst.dueDate}</td>
                              <td className="p-3">{inst.dueAmount}</td>
                              <td className="p-3">{inst.mode}</td>
                              <td className="p-3">{inst.paymentDate}</td>
                              <td className="p-3">{inst.amountReceived}</td>
                              <td className="p-3">
                                <span className={cn(
                                  'px-2 py-0.5 rounded-full text-[10px]',
                                  inst.status === 'Paid'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-amber-100 text-amber-700'
                                )}>{inst.status}</span>
                              </td>
                              <td className="p-3">
                                {inst.status === 'Paid' ? (
                                  <span>—</span>
                                ) : expandedInstallment === inst.num ? (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-7 text-xs border-[#4A1D59] text-[#4A1D59]"
                                    onClick={() => handleOpenInstallment(inst.num)}
                                  >Close</Button>
                                ) : (
                                  <Button
                                    size="sm"
                                    className="h-7 text-xs bg-[#4A1D59] text-white hover:bg-[#371D45]"
                                    onClick={() => handleOpenInstallment(inst.num)}
                                  >Update</Button>
                                )}
                              </td>
                            </tr>

                            {/* Expanded update panel */}
                            {expandedInstallment === inst.num && (
                              <tr>
                                <td colSpan={8} className="p-0">
                                  <div className="bg-[#F5F0FA] border-t border-purple-100 px-6 py-5 space-y-5 animate-in fade-in slide-in-from-top-1 duration-200">

                                    {/* Header */}
                                    <div className="flex items-center justify-between">
                                      <h4 className="text-sm font-black text-[#371D45]">
                                        Update Installment {inst.num} — Due {inst.dueDate}
                                      </h4>
                                      <button
                                        type="button"
                                        onClick={() => { setExpandedInstallment(null); resetUpdateForm(); }}
                                        className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-black/5 cursor-pointer"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    </div>

                                    {/* Row 1: Payment Mode + Amount Received + conditional 3rd field */}
                                    <div className="flex flex-wrap gap-4">
                                      <div className="flex-1 min-w-[160px]">
                                        <label className={labelCls}>Payment Mode</label>
                                        <div className="relative">
                                          <select
                                            value={paymentMode}
                                            onChange={e => setPaymentMode(e.target.value)}
                                            className={selectCls}
                                          >
                                            <option value="">Select Mode</option>
                                            <option value="Cheque">Cheque</option>
                                            <option value="RTGS">RTGS</option>
                                            <option value="NEFT">NEFT</option>
                                            <option value="Cash">Cash</option>
                                          </select>
                                        </div>
                                      </div>
                                      <div className="flex-1 min-w-[160px]">
                                        <label className={labelCls}>Amount Received</label>
                                        <input
                                          className={inputCls}
                                          placeholder="-"
                                          value={amountReceived}
                                          onChange={e => setAmountReceived(e.target.value)}
                                        />
                                      </div>
                                      {paymentMode === 'Cheque' && (
                                        <div className="flex-1 min-w-[160px]">
                                          <label className={labelCls}>Cheque Number</label>
                                          <input className={inputCls} placeholder="e.g. 123456" value={chequeNumber} onChange={e => setChequeNumber(e.target.value)} />
                                        </div>
                                      )}
                                      {(paymentMode === 'RTGS' || paymentMode === 'NEFT') && (
                                        <div className="flex-1 min-w-[160px]">
                                          <label className={labelCls}>UTR Number</label>
                                          <input className={inputCls} placeholder="e.g. HDFC12345678" value={utrNumber} onChange={e => setUtrNumber(e.target.value)} />
                                        </div>
                                      )}
                                    </div>

                                    {/* Cheque: Row 2 */}
                                    {paymentMode === 'Cheque' && (
                                      <>
                                        <div className="flex flex-wrap gap-4">
                                          <div className="flex-1 min-w-[160px]">
                                            <label className={labelCls}>Cheque Date</label>
                                            <input type="date" className={inputCls} value={chequeDate} onChange={e => setChequeDate(e.target.value)} />
                                          </div>
                                          <div className="flex-1 min-w-[160px]">
                                            <label className={labelCls}>Bank Name</label>
                                            <input className={inputCls} placeholder="e.g. HDFC Bank" value={chequeBankName} onChange={e => setChequeBankName(e.target.value)} />
                                          </div>
                                          <div className="flex-1 min-w-[160px]">
                                            <label className={labelCls}>Deposit Date</label>
                                            <input type="date" className={inputCls} value={depositDate} onChange={e => setDepositDate(e.target.value)} />
                                          </div>
                                        </div>
                                        <div className="flex flex-wrap gap-4">
                                          <UploadBox label="Upload Cheque Image" file={chequeImageFile} onChange={setChequeImageFile} />
                                          <UploadBox label="Upload Deposit Slip" file={depositSlipFile} onChange={setDepositSlipFile} />
                                        </div>
                                      </>
                                    )}

                                    {/* RTGS / NEFT: Row 2 */}
                                    {(paymentMode === 'RTGS' || paymentMode === 'NEFT') && (
                                      <>
                                        <div className="flex flex-wrap gap-4">
                                          <div className="flex-1 min-w-[160px]">
                                            <label className={labelCls}>Transfer Date</label>
                                            <input type="date" className={inputCls} value={transferDate} onChange={e => setTransferDate(e.target.value)} />
                                          </div>
                                          <div className="flex-1 min-w-[160px]">
                                            <label className={labelCls}>Bank Name</label>
                                            <input className={inputCls} placeholder="e.g. SBI" value={rtgsBankName} onChange={e => setRtgsBankName(e.target.value)} />
                                          </div>
                                        </div>
                                        <div className="flex flex-wrap gap-4">
                                          <UploadBox label="Upload Receipt" file={receiptFile} onChange={setReceiptFile} />
                                        </div>
                                      </>
                                    )}

                                    {/* Cash: extra fields */}
                                    {paymentMode === 'Cash' && (
                                      <div className="flex flex-wrap gap-4">
                                        <div className="flex-1 min-w-[160px]">
                                          <label className={labelCls}>Payment Date</label>
                                          <input type="date" className={inputCls} value={paymentDate} onChange={e => setPaymentDate(e.target.value)} />
                                        </div>
                                        <div className="flex-1 min-w-[280px]">
                                          <label className={labelCls}>Remarks</label>
                                          <textarea
                                            className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                                            rows={2}
                                            placeholder="Add remarks..."
                                            value={cashRemarks}
                                            onChange={e => setCashRemarks(e.target.value)}
                                          />
                                        </div>
                                      </div>
                                    )}

                                    {/* Divider */}
                                    <div className="border-t border-purple-100" />

                                    {/* Payment Delay */}
                                    <div className="space-y-3">
                                      <p className="text-xs font-black text-[#371D45]">Payment Delay</p>
                                      <label className="flex items-center gap-2 cursor-pointer select-none">
                                        <input
                                          type="checkbox"
                                          checked={paymentDelayed}
                                          onChange={e => { setPaymentDelayed(e.target.checked); if (!e.target.checked) { setDelayType(''); setDelayDuration(''); setCustomDelayDate(''); setDelayRemarks(''); } }}
                                          className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer"
                                        />
                                        <span className="text-xs font-bold text-[#371D45]">Payment Delayed</span>
                                      </label>

                                      {paymentDelayed && (
                                        <div className="space-y-4 pl-1 animate-in fade-in duration-150">
                                          {/* Delay Type */}
                                          <div className="space-y-2">
                                            <p className="text-xs font-black text-[#371D45]">Delay Type</p>
                                            <div className="flex flex-wrap gap-3">
                                              {['Customer Requested Delay', 'Internal Hold', 'Post-Dated Cheque', 'Awaiting Bank Clearance'].map(opt => (
                                                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                                                  <input
                                                    type="radio"
                                                    name="delayType"
                                                    value={opt}
                                                    checked={delayType === opt}
                                                    onChange={() => setDelayType(opt)}
                                                    className="accent-[#4A1D59] cursor-pointer"
                                                  />
                                                  <span className="text-xs font-bold text-gray-700">{opt}</span>
                                                </label>
                                              ))}
                                            </div>
                                          </div>

                                          {/* Delay Duration */}
                                          <div className="flex flex-wrap gap-4 items-end">
                                            <div className="flex-1 min-w-[160px]">
                                              <label className={labelCls}>Delay Duration</label>
                                              <div className="relative">
                                                <select
                                                  value={delayDuration}
                                                  onChange={e => { setDelayDuration(e.target.value); if (e.target.value !== 'Custom') setCustomDelayDate(''); }}
                                                  className={selectCls}
                                                >
                                                  <option value="">Select</option>
                                                  <option value="1 Day">1 Day</option>
                                                  <option value="3 Days">3 Days</option>
                                                  <option value="7 Days">7 Days</option>
                                                  <option value="15 Days">15 Days</option>
                                                  <option value="Custom">Custom</option>
                                                </select>
                                              </div>
                                            </div>
                                            {delayDuration === 'Custom' && (
                                              <div className="flex-1 min-w-[160px]">
                                                <label className={labelCls}>Custom Delay Date</label>
                                                <input type="date" className={inputCls} value={customDelayDate} onChange={e => setCustomDelayDate(e.target.value)} />
                                              </div>
                                            )}
                                          </div>

                                          {/* Remarks */}
                                          <div>
                                            <label className={labelCls}>Remarks</label>
                                            <textarea
                                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                                              rows={3}
                                              placeholder="Add remarks..."
                                              value={delayRemarks}
                                              onChange={e => setDelayRemarks(e.target.value)}
                                            />
                                            <p className="text-[10px] text-gray-400 mt-1">Remarks will automatically sync to Notes Timeline.</p>
                                          </div>
                                        </div>
                                      )}
                                    </div>

                                    {/* Footer Buttons */}
                                    <div className="flex justify-end gap-3 pt-2">
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="px-5 text-xs font-bold border-gray-300 text-gray-600 hover:bg-gray-50"
                                        onClick={() => { setExpandedInstallment(null); resetUpdateForm(); }}
                                      >Cancel</Button>
                                      <Button
                                        size="sm"
                                        className="px-5 text-xs font-black bg-[#4A1D59] hover:bg-[#371D45] text-white"
                                        onClick={() => handleSaveChanges(inst)}
                                      >Save Changes</Button>
                                    </div>

                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* GST Tracking */}
                <div className="space-y-3">
                  <p className="text-xs font-black text-[#371D45]">GST Tracking</p>
                  <div className="overflow-x-auto rounded-2xl border border-gray-100">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-purple-50/50 text-[#371D45] font-black border-b border-purple-100">
                        <tr>
                          <th className="p-3">GST Stage</th>
                          <th className="p-3">Amount</th>
                          <th className="p-3">Due Date</th>
                          <th className="p-3">Paid Date</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
                        {[
                          { stage: 'GST 1', amount: '₹1,20,000', dueDate: '15-Jan-2025', paidDate: '15-Jan-2025', status: 'Paid' },
                          { stage: 'GST 2', amount: '₹1,20,000', dueDate: '15-Apr-2025', paidDate: '—',            status: 'Pending' },
                          { stage: 'GST 3', amount: '₹1,20,000', dueDate: '15-Jul-2025', paidDate: '—',            status: 'Pending' },
                          { stage: 'GST 4', amount: '₹1,20,000', dueDate: '15-Oct-2025', paidDate: '—',            status: 'Pending' },
                          { stage: 'GST 5', amount: '₹1,20,000', dueDate: '15-Jan-2026', paidDate: '—',            status: 'Pending' },
                        ].map(row => (
                          <tr key={row.stage}>
                            <td className="p-3">{row.stage}</td>
                            <td className="p-3">{row.amount}</td>
                            <td className="p-3">{row.dueDate}</td>
                            <td className="p-3">{row.paidDate}</td>
                            <td className="p-3">
                              <span className={cn('px-2 py-0.5 rounded-full text-[10px]', row.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')}>
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex gap-8 text-xs font-bold pt-1">
                    <div><span className="text-gray-500">Total GST</span> <span className="text-[#371D45] ml-2">₹6,00,000</span></div>
                    <div><span className="text-gray-500">GST Paid</span> <span className="text-emerald-600 ml-2">₹1,20,000</span></div>
                    <div><span className="text-gray-500">GST Outstanding</span> <span className="text-red-500 ml-2">₹4,80,000</span></div>
                  </div>
                </div>

                {/* Statutory Payments */}
                <div className="space-y-3">
                  <p className="text-xs font-black text-[#371D45]">Statutory Payments</p>
                  <div className="overflow-x-auto rounded-2xl border border-gray-100">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-purple-50/50 text-[#371D45] font-black border-b border-purple-100">
                        <tr>
                          <th className="p-3">Charge Type</th>
                          <th className="p-3">Amount</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Payment Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
                        {[
                          { type: 'Stamp Duty',            amount: '₹2,40,000', status: 'Paid',    date: '20-Jan-2025' },
                          { type: 'Registration Charges',  amount: '₹1,20,000', status: 'Pending', date: '—' },
                          { type: 'Legal Charges',         amount: '₹50,000',   status: 'Pending', date: '—' },
                          { type: 'Processing Charges',    amount: '₹25,000',   status: 'Paid',    date: '20-Jan-2025' },
                        ].map(row => (
                          <tr key={row.type}>
                            <td className="p-3">{row.type}</td>
                            <td className="p-3">{row.amount}</td>
                            <td className="p-3">
                              <span className={cn('px-2 py-0.5 rounded-full text-[10px]', row.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')}>
                                {row.status}
                              </span>
                            </td>
                            <td className="p-3">{row.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex gap-8 text-xs font-bold pt-1">
                    <div><span className="text-gray-500">Total Statutory Charges</span> <span className="text-[#371D45] ml-2">₹4,35,000</span></div>
                    <div><span className="text-gray-500">Paid</span> <span className="text-emerald-600 ml-2">₹2,65,000</span></div>
                    <div><span className="text-gray-500">Outstanding</span> <span className="text-red-500 ml-2">₹1,70,000</span></div>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="space-y-3">
                  <p className="text-xs font-black text-[#371D45]">Payment Summary</p>
                  <div className="bg-white border border-gray-100 rounded-2xl p-4 space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4 text-xs">
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Agreement Value</p>
                        <p className="font-black text-[#371D45]">₹1,20,00,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Total Amount Received</p>
                        <p className="font-black text-emerald-600">₹5,00,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Total Outstanding</p>
                        <p className="font-black text-red-500">₹1,15,00,000</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">GST Outstanding</p>
                        <p className="font-black text-red-500">₹4,80,000</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-4 text-xs">
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Stamp Duty Outstanding</p>
                        <p className="font-black text-[#371D45]">₹0</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Installments Paid</p>
                        <p className="font-black text-[#371D45]">1 of 6</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 mb-0.5">Installments Remaining</p>
                        <p className="font-black text-[#371D45]">5</p>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 mb-1">
                        <span>Collection Progress</span>
                        <span>17% Collected</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-[#4A1D59] h-2 rounded-full" style={{ width: '17%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Registration Eligibility */}
                <div className="space-y-3">
                  <p className="text-xs font-black text-[#371D45]">Registration Eligibility</p>
                  <div className="bg-[#FFFCE8] border border-amber-200 rounded-2xl p-4 space-y-4">
                    <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-[10px] font-black rounded-lg border border-amber-300 uppercase tracking-wider">
                      NOT READY FOR REGISTRATION
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-y-2 gap-x-4">
                      {[
                        { label: 'Booking Amount Paid',      done: true },
                        { label: 'All Installments Cleared', done: false },
                        { label: 'GST Fully Paid',           done: false },
                        { label: 'Stamp Duty Paid',          done: true },
                        { label: 'Registration Charges Paid',done: false },
                        { label: 'No Outstanding Balance',   done: false },
                      ].map(item => (
                        <div key={item.label} className="flex items-center gap-2">
                          <span className={cn('w-3.5 h-3.5 rounded-full flex-shrink-0 border-2', item.done ? 'border-emerald-500 bg-emerald-100' : 'border-gray-300 bg-white')} />
                          <span className={cn('text-xs font-bold', item.done ? 'text-emerald-700' : 'text-gray-500')}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider mb-2">Missing Requirements:</p>
                      <ul className="space-y-1">
                        {['All Installments Cleared', 'GST Fully Paid', 'Registration Charges Paid', 'No Outstanding Balance'].map(item => (
                          <li key={item} className="flex items-center gap-1.5 text-xs font-bold text-amber-700">
                            <span className="text-amber-500">›</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Sticky Footer Bar */}
                <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-purple-100 p-3.5 z-40 flex flex-wrap items-center justify-between gap-3 shadow-lg px-6 md:px-12">
                  <Button variant="ghost" size="sm" className="text-xs font-bold text-gray-600 hover:bg-gray-100">
                    Cancel
                  </Button>
                  <div className="flex flex-wrap items-center gap-2">
                    
                    <Button variant="outline" size="sm" className="border-purple-200 text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      Generate Receipt
                    </Button>
                    <Button variant="outline" size="sm" className="border-purple-200 text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      Download Statement
                    </Button>
                    <Button size="sm" className="bg-[#4A1D59] hover:bg-[#371D45] text-white font-black text-xs rounded-xl px-5">
                      Save Changes
                    </Button>
                  </div>
                </div>

              </div>
            )}

            {/* 6. REGISTRATION SECTION */}
            {activeSection === 'registration' && (
              <div className="space-y-5 animate-in fade-in duration-200 pb-20">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-purple-50 pb-4 gap-3">
                  <div className="flex items-center gap-3">
                    <Landmark className="w-5 h-5 text-[#4A1D59]" />
                    <h3 className="text-base font-black text-[#371D45]">Registration</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 font-extrabold text-xs rounded-full">
                      Registration In Progress
                    </span>
                    <Button variant="outline" size="sm" className="border-[#4A1D59] text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      <FileText className="w-3.5 h-3.5 mr-1.5" />
                      Update Registration
                    </Button>
                    <button 
                      type="button" 
                      onClick={() => toggleRegSection('all')}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Top Summary Info Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
                  <FieldGroup label="Booking Date" value="12-Sep-2024" />
                  <FieldGroup label="Registration Date" value="—" />
                  <FieldGroup label="Registration Timeline" value="90 Days from Booking" />
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Registration Status</p>
                    <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs font-bold border border-amber-200">
                      Registration In Progress
                    </span>
                  </div>
                </div>

                {/* Section 1: Registration Overview */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('overview')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <span className="text-sm font-black text-[#371D45]">Registration Overview</span>
                    <div className="text-purple-400">
                      {regOpenSections.overview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.overview && (
                    <div className="px-5 pb-5 pt-1 border-t border-gray-50 animate-in fade-in duration-150">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-6 pt-2 text-xs">
                        <FieldGroup label="Booking Date" value="12-Sep-2024" />
                        <FieldGroup label="Agreement Value" value="₹1,24,50,000" />
                        <FieldGroup label="Project Name" value="Prestige Lakeside Habitat" />
                        <FieldGroup label="Unit Number" value="B-1204" />
                        <FieldGroup label="Customer Name" value="Rajesh Kumar Sharma" />
                        <FieldGroup label="Assigned Relationship Manager" value="Priya Nair" />
                      </div>
                      <div className="mt-4 pt-3 border-t border-gray-50 space-y-1">
                        <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Registration Status</p>
                        <span className="inline-block px-3 py-1 bg-[#FFF9E7] text-[#B45309] rounded-full text-xs font-bold border border-[#FDE68A]">
                          Documentation In Progress
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 2: KYC Collection Status */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('kyc')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#371D45]">KYC Collection Status</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-amber-100 text-amber-800 border-amber-200">
                        KYC Pending
                      </span>
                    </div>
                    <div className="text-purple-400">
                      {regOpenSections.kyc ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.kyc && (
                    <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      <div className="overflow-x-auto rounded-xl border border-gray-100 mt-2">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-purple-50/30 text-[#371D45] font-black border-b border-purple-100">
                            <tr>
                              <th className="p-3">Document</th>
                              <th className="p-3">Uploaded</th>
                              <th className="p-3">Verified</th>
                              <th className="p-3">Uploaded Date</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
                            {[
                              { name: 'PAN Card', uploaded: true, status: 'Verified', date: '05-Oct-2024' },
                              { name: 'Aadhaar Card', uploaded: true, status: 'Verified', date: '05-Oct-2024' },
                              { name: 'Passport Photo', uploaded: true, status: 'Verified', date: '06-Oct-2024' },
                              { name: 'Address Proof', uploaded: false, status: 'Pending', date: '—' },
                              { name: 'Income Proof', uploaded: true, status: 'Verified', date: '07-Oct-2024' },
                              { name: 'Bank Statement', uploaded: true, status: 'Rejected', date: '07-Oct-2024' },
                              { name: 'Additional Documents', uploaded: false, status: 'Pending', date: '—' },
                            ].map(row => (
                              <tr key={row.name}>
                                <td className="p-3 text-[#371D45]">{row.name}</td>
                                <td className="p-3">
                                  {row.uploaded ? (
                                    <span className="flex items-center gap-1 text-emerald-600 font-bold">
                                      <Check className="w-3.5 h-3.5" /> Uploaded
                                    </span>
                                  ) : (
                                    <span className="text-gray-400 font-normal">—</span>
                                  )}
                                </td>
                                <td className="p-3">
                                  {row.status === 'Verified' && (
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
                                      <Check className="w-3 h-3" /> Verified
                                    </span>
                                  )}
                                  {row.status === 'Pending' && (
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
                                      <Clock className="w-3 h-3 text-amber-700" /> Pending
                                    </span>
                                  )}
                                  {row.status === 'Rejected' && (
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 inline-flex items-center gap-1">
                                      <X className="w-3 h-3" /> Rejected
                                    </span>
                                  )}
                                </td>
                                <td className="p-3 text-gray-500">{row.date}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* KYC Status Badge & Remarks */}
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-black text-[#371D45]">KYC Status</label>
                          <span className="px-3 py-0.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">
                            Pending
                          </span>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-black text-[#371D45]">KYC Remarks</label>
                          <textarea
                            rows={3}
                            className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                            placeholder="Enter KYC remarks..."
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 3: Stage 1 — Document Collection */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('stage1')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#371D45]">Stage 1 — Document Collection</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-amber-100 text-amber-800 border-amber-200">
                        In Progress
                      </span>
                    </div>
                    <div className="text-purple-400">
                      {regOpenSections.stage1 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.stage1 && (
                    <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      {stage1Locked ? (
                        /* Locked Stage View */
                        <div className="space-y-4 py-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-5 rounded-full bg-[#4A1D59] flex items-center p-0.5">
                              <div className="w-4 h-4 rounded-full bg-white ml-auto shadow-sm" />
                            </div>
                            <span className="text-xs font-bold text-[#371D45]">Mark Stage Complete</span>
                            <span className="flex items-center gap-1 text-xs font-bold text-purple-900">
                              <Lock className="w-3 h-3" /> Locked
                            </span>
                          </div>
                          <div className="bg-[#FBF5FF] border border-[#F3E8FF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[#4A1D59] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                                <Lock className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-black text-[#371D45]">Stage locked by <span className="text-[#4A1D59]">@rajesh.kumar</span></p>
                                <p className="text-[11px] font-bold text-gray-500">Rajesh Kumar · Sales Manager</p>
                                <p className="text-[10px] text-gray-400 font-bold">10 Jul 2026, 01:16 pm</p>
                              </div>
                            </div>
                            <span className="self-start sm:self-center px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-emerald-200">Authorized</span>
                          </div>
                        </div>
                      ) : (
                        /* Editable Content */
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            {/* Checklist */}
                            <div className="space-y-2.5">
                              {[
                                { label: 'Agreement Draft Generated', checked: true },
                                { label: 'Customer Documents Collected', checked: true },
                                { label: 'KYC Verified', checked: false },
                                { label: 'Legal Verification Completed', checked: false },
                                { label: 'Payment Verification Completed', checked: true },
                                { label: 'Stamp Duty Assessment Completed', checked: false },
                              ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2.5 text-xs font-bold">
                                  {item.checked ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                  ) : (
                                    <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                                  )}
                                  <span className={item.checked ? 'text-[#371D45]' : 'text-gray-500'}>{item.label}</span>
                                </div>
                              ))}
                            </div>
                            {/* Upload Supporting Documents Card */}
                            <div className="space-y-2 flex flex-col">
                              <p className="text-xs font-black text-[#371D45]">Upload Supporting Documents</p>
                              <div className="flex-1 border border-dashed border-gray-200 rounded-2xl bg-[#F9FAFB] p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-purple-50/20 transition-colors">
                                <Upload className="w-6 h-6 text-gray-400 mb-2" />
                                <p className="text-[10px] font-bold text-gray-400 mb-3">PDF, JPG, PNG accepted</p>
                                <Button size="sm" variant="outline" className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-4 flex items-center gap-1.5">
                                  <Upload className="w-3.5 h-3.5" /> Upload Files
                                </Button>
                              </div>
                            </div>
                          </div>
                          {/* Remarks */}
                          <div className="space-y-1">
                            <label className="text-xs font-black text-[#371D45]">Remarks</label>
                            <textarea rows={3} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none" placeholder="Enter stage remarks..." />
                          </div>
                          {/* Controls */}
                          <div className="flex items-center justify-between pt-2">
                            <label className="flex items-center gap-2.5 cursor-pointer select-none">
                              <input type="checkbox" checked={stage1Completed} onChange={e => setStage1Completed(e.target.checked)} className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer" />
                              <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                            </label>
                            <Button
                              size="sm"
                              disabled={!stage1Completed}
                              onClick={() => setLockingStageKey('stage1')}
                              className={cn("h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all", stage1Completed ? "bg-[#4A1D59] hover:bg-[#371D45]" : "bg-[#4A1D59]/40 cursor-not-allowed")}
                            >
                              <Lock className="w-3.5 h-3.5" /> Lock Stage
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Section 4: Stage 2 — Document Reading */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('stage2')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#371D45]">Stage 2 — Document Reading</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-amber-100 text-amber-800 border-amber-200">
                        In Progress
                      </span>
                    </div>
                    <div className="text-purple-400">
                      {regOpenSections.stage2 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.stage2 && (
                    <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      {stage2Locked ? (
                        <div className="space-y-4 py-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-5 rounded-full bg-[#4A1D59] flex items-center p-0.5">
                              <div className="w-4 h-4 rounded-full bg-white ml-auto shadow-sm" />
                            </div>
                            <span className="text-xs font-bold text-[#371D45]">Mark Stage Complete</span>
                            <span className="flex items-center gap-1 text-xs font-bold text-purple-900"><Lock className="w-3 h-3" /> Locked</span>
                          </div>
                          <div className="bg-[#FBF5FF] border border-[#F3E8FF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[#4A1D59] text-white flex items-center justify-center flex-shrink-0 shadow-sm"><Lock className="w-4 h-4" /></div>
                              <div>
                                <p className="text-xs font-black text-[#371D45]">Stage locked by <span className="text-[#4A1D59]">@rajesh.kumar</span></p>
                                <p className="text-[11px] font-bold text-gray-500">Rajesh Kumar · Sales Manager</p>
                                <p className="text-[10px] text-gray-400 font-bold">10 Jul 2026, 01:16 pm</p>
                              </div>
                            </div>
                            <span className="self-start sm:self-center px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-emerald-200">Authorized</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        <FieldGroup label="Reading Scheduled Date" value="18-Oct-2024" />
                        <FieldGroup label="Reading Conducted By" value="Priya Nair" />
                        <FieldGroup label="Reading Completion Date" value="—" />
                      </div>

                      {/* Mode Selection */}
                      <div className="space-y-1.5 border-t border-gray-50 pt-3">
                        <label className="text-xs font-black text-[#371D45]">Mode</label>
                        <div className="flex items-center gap-5">
                          {(['Physical', 'Online Meeting', 'Video Call'] as const).map(m => (
                            <label key={m} className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#371D45]">
                              <input
                                type="radio"
                                name="readingMode"
                                checked={readingMode === m}
                                onChange={() => setReadingMode(m)}
                                className="accent-[#4A1D59] cursor-pointer"
                              />
                              <span>{m}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Checklist Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-gray-50">
                        <div className="space-y-2.5">
                          {[
                            { label: 'Agreement Explained', checked: true },
                            { label: 'Possession Terms Explained', checked: false },
                            { label: 'Customer Queries Addressed', checked: false },
                          ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2.5 text-xs font-bold">
                              {item.checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                              ) : (
                                <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                              )}
                              <span className={item.checked ? 'text-[#371D45]' : 'text-gray-500'}>{item.label}</span>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-2.5">
                          {[
                            { label: 'Payment Terms Explained', checked: true },
                            { label: 'Legal Clauses Reviewed', checked: false },
                            { label: 'Customer Approval Received', checked: false },
                          ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2.5 text-xs font-bold">
                              {item.checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                              ) : (
                                <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                              )}
                              <span className={item.checked ? 'text-[#371D45]' : 'text-gray-500'}>{item.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Remarks */}
                      <div className="space-y-1 pt-2">
                        <label className="text-xs font-black text-[#371D45]">Remarks</label>
                        <textarea
                          rows={3}
                          className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                          placeholder="Enter reading remarks..."
                        />
                      </div>

                      {/* Controls */}
                      <div className="flex items-center justify-between pt-2">
                        <label className="flex items-center gap-2.5 cursor-pointer select-none">
                          <input type="checkbox" checked={stage2Completed} onChange={e => setStage2Completed(e.target.checked)} className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer" />
                          <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                        </label>
                        <Button
                          size="sm"
                          disabled={!stage2Completed}
                          onClick={() => setLockingStageKey('stage2')}
                          className={cn("h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all", stage2Completed ? "bg-[#4A1D59] hover:bg-[#371D45]" : "bg-[#4A1D59]/40 cursor-not-allowed")}
                        >
                          <Lock className="w-3.5 h-3.5" /> Lock Stage
                        </Button>
                      </div>
                        </>
                      )}
                    </div>
                  )}
                </div>


                {/* Section 5: Stage 3 — Document Signing */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('stage3')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#371D45]">Stage 3 — Document Signing</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-slate-100 text-slate-700 border-slate-200">
                        Pending
                      </span>
                    </div>
                    <div className="text-purple-400">
                      {regOpenSections.stage3 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.stage3 && (
                    <div className="px-5 pb-5 pt-2 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      {stage3Locked ? (
                        <div className="space-y-4 py-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-5 rounded-full bg-[#4A1D59] flex items-center p-0.5">
                              <div className="w-4 h-4 rounded-full bg-white ml-auto shadow-sm" />
                            </div>
                            <span className="text-xs font-bold text-[#371D45]">Mark Stage Complete</span>
                            <span className="flex items-center gap-1 text-xs font-bold text-purple-900"><Lock className="w-3 h-3" /> Locked</span>
                          </div>
                          <div className="bg-[#FBF5FF] border border-[#F3E8FF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[#4A1D59] text-white flex items-center justify-center flex-shrink-0 shadow-sm"><Lock className="w-4 h-4" /></div>
                              <div>
                                <p className="text-xs font-black text-[#371D45]">Stage locked by <span className="text-[#4A1D59]">@rajesh.kumar</span></p>
                                <p className="text-[11px] font-bold text-gray-500">Rajesh Kumar · Sales Manager</p>
                                <p className="text-[10px] text-gray-400 font-bold">10 Jul 2026, 01:16 pm</p>
                              </div>
                            </div>
                            <span className="self-start sm:self-center px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-emerald-200">Authorized</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            {/* Customer Signing Card */}
                            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                                <h4 className="text-xs font-black text-[#371D45]">Customer Signing</h4>
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                                  Pending
                                </span>
                              </div>
                              <FieldGroup label="Signing Date" value="—" />
                              <div className="space-y-1">
                                <label className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Signing Mode</label>
                                <div className="flex items-center gap-4">
                                  {(['Physical', 'Digital'] as const).map(sm => (
                                    <label key={sm} className="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-[#371D45]">
                                      <input
                                        type="radio"
                                        name="customerSigningMode"
                                        checked={customerSigningMode === sm}
                                        onChange={() => setCustomerSigningMode(sm)}
                                        className="accent-[#4A1D59] cursor-pointer"
                                      />
                                      <span>{sm}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Upload Signed Agreement</label>
                                <div>
                                  <Button size="sm" variant="outline" className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5">
                                    <Upload className="w-3.5 h-3.5" /> Upload Files
                                  </Button>
                                </div>
                              </div>
                              <textarea
                                rows={3}
                                className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-400 resize-none"
                                placeholder="Customer signing remarks..."
                              />
                            </div>

                            {/* Developer Signing Card */}
                            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                                <h4 className="text-xs font-black text-[#371D45]">Developer Signing</h4>
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                                  Pending
                                </span>
                              </div>
                              <FieldGroup label="Developer Sign Date" value="—" />
                              <FieldGroup label="Authorized Signatory" value="—" />
                              <div className="space-y-1">
                                <label className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Upload Executed Agreement</label>
                                <div>
                                  <Button size="sm" variant="outline" className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5">
                                    <Upload className="w-3.5 h-3.5" /> Upload Files
                                  </Button>
                                </div>
                              </div>
                              <textarea
                                rows={3}
                                className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-400 resize-none"
                                placeholder="Developer signing remarks..."
                              />
                            </div>
                          </div>

                          {/* Info Banner */}
                          <div className="bg-[#FFFDF3] border border-[#FDE68A] rounded-xl p-3 flex items-center gap-2.5 text-[#B45309] text-xs font-bold">
                            <AlertCircle className="w-4 h-4 text-[#D97706] flex-shrink-0" />
                            <span>Stage marked complete only when both Customer and Developer have signed.</span>
                          </div>

                          {/* Controls */}
                          <div className="flex items-center justify-between pt-2">
                            <label className="flex items-center gap-2.5 cursor-pointer select-none">
                              <input type="checkbox" checked={stage3Completed} onChange={e => setStage3Completed(e.target.checked)} className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer" />
                              <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                            </label>
                            <Button
                              size="sm"
                              disabled={!stage3Completed}
                              onClick={() => setLockingStageKey('stage3')}
                              className={cn("h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all", stage3Completed ? "bg-[#4A1D59] hover:bg-[#371D45]" : "bg-[#4A1D59]/40 cursor-not-allowed")}
                            >
                              <Lock className="w-3.5 h-3.5" /> Lock Stage
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Section 6: Stage 4 — Registration Meeting */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('stage4')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#371D45]">Stage 4 — Registration Meeting</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-blue-100 text-blue-800 border-blue-200">
                        Scheduled
                      </span>
                    </div>
                    <div className="text-purple-400">
                      {regOpenSections.stage4 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.stage4 && (
                    <div className="px-5 pb-5 pt-2 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      {stage4Locked ? (
                        <div className="space-y-4 py-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-5 rounded-full bg-[#4A1D59] flex items-center p-0.5">
                              <div className="w-4 h-4 rounded-full bg-white ml-auto shadow-sm" />
                            </div>
                            <span className="text-xs font-bold text-[#371D45]">Mark Stage Complete</span>
                            <span className="flex items-center gap-1 text-xs font-bold text-purple-900"><Lock className="w-3 h-3" /> Locked</span>
                          </div>
                          <div className="bg-[#FBF5FF] border border-[#F3E8FF] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-[#4A1D59] text-white flex items-center justify-center flex-shrink-0 shadow-sm"><Lock className="w-4 h-4" /></div>
                              <div>
                                <p className="text-xs font-black text-[#371D45]">Stage locked by <span className="text-[#4A1D59]">@rajesh.kumar</span></p>
                                <p className="text-[11px] font-bold text-gray-500">Rajesh Kumar · Sales Manager</p>
                                <p className="text-[10px] text-gray-400 font-bold">10 Jul 2026, 01:16 pm</p>
                              </div>
                            </div>
                            <span className="self-start sm:self-center px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-emerald-200">Authorized</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 pt-2">
                            <FieldGroup label="Appointment Date" value="15-Dec-2024" />
                            <FieldGroup label="Appointment Time" value="10:30 AM" />
                            <FieldGroup label="Registration Office" value="Sub-Registrar Office, Whitefield" />
                            <FieldGroup label="Registrar Name" value="Mr. Suresh Babu" />
                            <FieldGroup label="Assigned Executive" value="Kiran Mehta" />
                            <div className="space-y-1">
                              <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Client Attendance</p>
                              <span className="inline-block px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">Confirmed</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-50 pt-3">
                            <div className="space-y-1">
                              <label className="text-xs font-black text-[#371D45]">Date</label>
                              <div className="relative">
                                <input type="text" defaultValue="15-Dec-2024" className="w-full h-10 bg-[#F9FAFB] border border-gray-200 rounded-xl pl-9 pr-3 text-xs font-bold text-[#371D45] focus:outline-none focus:ring-2 focus:ring-purple-200" />
                                <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-black text-[#371D45]">Location</label>
                              <div className="relative">
                                <input type="text" defaultValue="Sub-Registrar Office, Whitefield" className="w-full h-10 bg-[#F9FAFB] border border-gray-200 rounded-xl pl-9 pr-3 text-xs font-bold text-[#371D45] focus:outline-none focus:ring-2 focus:ring-purple-200" />
                                <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-black text-[#371D45]">Meeting Notes</label>
                            <textarea rows={3} className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none" placeholder="Enter meeting notes..." />
                          </div>

                          <div>
                            <Button variant="outline" size="sm" onClick={() => setShowReschedule(!showReschedule)} className="h-8 text-xs font-bold border-gray-200 text-gray-700 rounded-xl px-4 flex items-center gap-1.5">
                              <RotateCcw className="w-3.5 h-3.5" /> Reschedule Appointment
                            </Button>
                          </div>

                          {showReschedule && (
                            <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-4 space-y-3 animate-in fade-in duration-150">
                              <div className="space-y-1">
                                <label className="text-xs font-black text-[#371D45]">Reason for Rescheduling</label>
                                <textarea rows={2} className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-400 resize-none" placeholder="Enter reason..." />
                              </div>
                              <FieldGroup label="New Date" value="—" />
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-2">
                            <label className="flex items-center gap-2.5 cursor-pointer select-none">
                              <input type="checkbox" checked={stage4Completed} onChange={e => setStage4Completed(e.target.checked)} className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer" />
                              <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                            </label>
                            <Button
                              size="sm"
                              disabled={!stage4Completed}
                              onClick={() => setLockingStageKey('stage4')}
                              className={cn("h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all", stage4Completed ? "bg-[#4A1D59] hover:bg-[#371D45]" : "bg-[#4A1D59]/40 cursor-not-allowed")}
                            >
                              <Lock className="w-3.5 h-3.5" /> Lock Stage
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Section 7: Final Registration */}

                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('final')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#371D45]">Final Registration</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border bg-emerald-100 text-emerald-800 border-emerald-200">
                        Completed
                      </span>
                    </div>
                    <div className="text-purple-400">
                      {regOpenSections.final ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.final && (
                    <div className="px-5 pb-5 pt-1 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-6 pt-2">
                        <FieldGroup label="Registration Number" value="REG-2025-45872" />
                        <FieldGroup label="Document Number" value="DOC-2025-9921" />
                        <FieldGroup label="Registered Date" value="15-Dec-2025" />
                        <FieldGroup label="Registration Authority" value="Sub-Registrar, Whitefield" />
                        <div className="space-y-1 col-span-2">
                          <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Registered Agreement</p>
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5">
                              <Upload className="w-3.5 h-3.5" /> Upload Agreement
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5">
                              <Download className="w-3.5 h-3.5" /> Download Copy
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Final Verification Checklist */}
                      <div className="space-y-2 border-t border-gray-50 pt-3">
                        <p className="text-xs font-black text-[#371D45]">Final Verification Checklist</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-2.5">
                            {[
                              'KYC Complete',
                              'Reading Complete',
                              'Developer Signed',
                              'Registration Number Generated',
                            ].map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#371D45]">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-2.5">
                            {[
                              'Document Collection Complete',
                              'Customer Signed',
                              'Registration Meeting Completed',
                            ].map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#371D45]">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Final Registration Notes */}
                      <div className="space-y-1 border-t border-gray-50 pt-3">
                        <label className="text-xs font-black text-[#371D45]">Final Registration Notes</label>
                        <textarea
                          rows={3}
                          className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                          placeholder="Enter final registration notes..."
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 8: Registration Timeline */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('timeline')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <span className="text-sm font-black text-[#371D45]">Registration Timeline</span>
                    <div className="text-purple-400">
                      {regOpenSections.timeline ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.timeline && (
                    <div className="px-5 pb-6 pt-3 border-t border-gray-50 animate-in fade-in duration-150">
                      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-100">
                        {[
                          { title: 'KYC Submitted', date: '15-Sep-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
                          { title: 'KYC Approved', date: '18-Sep-2024', status: 'Completed', icon: ShieldCheck, iconColor: 'text-emerald-600 bg-emerald-50' },
                          { title: 'Documents Collected', date: '22-Sep-2024', status: 'Completed', icon: FileCheck, iconColor: 'text-emerald-600 bg-emerald-50' },
                          { title: 'Reading Completed', date: '25-Sep-2024', status: 'Completed', icon: FileText, iconColor: 'text-emerald-600 bg-emerald-50' },
                          { title: 'Customer Signed', date: '28-Sep-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
                          { title: 'Developer Signed', date: '01-Oct-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
                          { title: 'Registration Scheduled', date: '05-Oct-2024', status: 'In Progress', icon: Clock, iconColor: 'text-blue-600 bg-blue-50' },
                          { title: 'Registration Completed', date: 'Pending', status: 'Pending', icon: Clock, iconColor: 'text-gray-400 bg-gray-50' },
                        ].map((item, idx) => {
                          const IconComp = item.icon;
                          return (
                            <div key={idx} className="relative flex items-start gap-4">
                              <div className={cn("absolute -left-6 top-0.5 p-1 rounded-full border border-purple-100 z-10", item.iconColor)}>
                                <IconComp className="w-3.5 h-3.5" />
                              </div>
                              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                                <div>
                                  <p className="font-extrabold text-[#371D45]">{item.title}</p>
                                  <p className="text-[10px] text-gray-400 font-bold">{item.date}</p>
                                </div>
                                <span className={cn(
                                  "self-start sm:self-center px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 sm:mt-0",
                                  item.status === 'Completed' && "bg-emerald-100 text-emerald-800",
                                  item.status === 'In Progress' && "bg-blue-100 text-blue-800",
                                  item.status === 'Pending' && "bg-gray-100 text-gray-600"
                                )}>
                                  {item.status}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Section 9: Registration Readiness */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-xs overflow-hidden transition-all hover:border-purple-200">
                  <button
                    type="button"
                    onClick={() => toggleRegSection('readiness')}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-[#371D45] select-none cursor-pointer hover:bg-purple-50/20 transition-colors"
                  >
                    <span className="text-sm font-black text-[#371D45]">Registration Readiness</span>
                    <div className="text-purple-400">
                      {regOpenSections.readiness ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {regOpenSections.readiness && (
                    <div className="px-5 pb-5 pt-3 border-t border-gray-50 space-y-4 animate-in fade-in duration-150">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2.5 text-xs font-bold text-[#371D45]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>KYC Completed</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-xs font-bold text-gray-500">
                            <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                            <span>Stage 2 Completed</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-xs font-bold text-[#371D45]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>Registration Appointment Completed</span>
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2.5 text-xs font-bold text-gray-500">
                            <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                            <span>Stage 1 Completed</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-xs font-bold text-gray-500">
                            <span className="w-4 h-4 rounded-full border border-gray-300 flex-shrink-0" />
                            <span>Stage 3 Completed</span>
                          </div>
                        </div>
                      </div>

                      {/* Summary Banner Card */}
                      <div className="bg-[#FFFDF3] border border-[#FDE68A] rounded-2xl p-4 space-y-2">
                        <div className="flex items-center gap-2 text-[#B45309] font-black text-xs uppercase tracking-wider">
                          <AlertCircle className="w-4 h-4 text-[#D97706] flex-shrink-0" />
                          <span>REGISTRATION IN PROGRESS</span>
                        </div>
                        <div className="space-y-1 text-xs font-bold text-[#B45309]">
                          <p className="font-extrabold">Pending Items:</p>
                          <ul className="space-y-1 pl-1">
                            <li>• Stage 1 (Document Collection) pending</li>
                            <li>• Stage 2 (Document Reading) pending</li>
                            <li>• Customer Signature Pending</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Lock Stage Confirmation Modal */}
                {lockingStageKey && (
                  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-150">
                    <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl space-y-5 text-center border border-gray-100 animate-in zoom-in-95 duration-200">
                      <div className="w-14 h-14 rounded-full bg-purple-100 text-[#4A1D59] flex items-center justify-center mx-auto">
                        <Lock className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-black text-[#371D45]">Lock Stage?</h3>
                        <p className="text-xs font-bold text-gray-500 leading-relaxed max-w-xs mx-auto">
                          Are you sure this stage is completed? Once locked, no further edits can be made to this section.
                        </p>
                      </div>
                      <div className="flex items-center gap-3 pt-1">
                        <Button
                          variant="outline"
                          onClick={() => setLockingStageKey(null)}
                          className="flex-1 h-11 border-gray-200 text-[#371D45] font-bold text-sm rounded-2xl hover:bg-gray-50"
                        >
                          No, Go Back
                        </Button>
                        <Button
                          onClick={confirmLockStage}
                          className="flex-1 h-11 bg-[#4A1D59] hover:bg-[#371D45] text-white font-black text-sm rounded-2xl shadow-sm"
                        >
                          Yes, Lock Stage
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sticky Footer Bar */}
                <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-purple-100 p-3.5 z-40 flex flex-wrap items-center justify-between gap-3 shadow-lg px-6 md:px-12">
                  <Button variant="ghost" size="sm" className="text-xs font-bold text-gray-600 hover:bg-gray-100">
                    Cancel
                  </Button>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" size="sm" className="border-purple-200 text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      Generate Registration Pack
                    </Button>
                    <Button variant="outline" size="sm" className="border-purple-200 text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      Download Documents
                    </Button>
                    <Button variant="outline" size="sm" className="border-purple-200 text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      Schedule Registration
                    </Button>
                    <Button variant="outline" size="sm" className="border-purple-200 text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50">
                      Move To Next Stage
                    </Button>
                    <Button size="sm" className="bg-[#4A1D59] hover:bg-[#371D45] text-white font-black text-xs rounded-xl px-5">
                      Save Changes
                    </Button>
                  </div>
                </div>

              </div>
            )}

            {/* 7. CANCELLATION SECTION */}
            {activeSection === 'cancellation' && (
              <div className="space-y-6 animate-in fade-in duration-200 bg-[#FFF4F4] -m-6 md:-m-8 p-6 md:p-8 rounded-3xl border border-red-200/80">
                <div className="flex items-center justify-between border-b border-red-200/60 pb-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <h3 className="text-base font-black text-red-900">Cancellation Record</h3>
                  </div>
                  <Badge className="bg-red-100 text-red-700 font-bold text-xs px-3 py-0.5 rounded-full border-none">
                    Cancelled
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-5 gap-x-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-red-900/60 uppercase tracking-widest">Cancellation Reason</p>
                    <p className="text-xs font-bold text-red-950 leading-relaxed">
                      Budget mismatch — client unwilling to proceed at current price point.
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-red-900/60 uppercase tracking-widest">Stage at Cancellation</p>
                    <span className="inline-block px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold border border-red-200/60">
                      Cancelled at Payment Stage
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-red-900/60 uppercase tracking-widest">Cancellation Date</p>
                    <p className="text-xs font-bold text-red-950">15/10/2025</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </>
      )}
    </section>


      </main>
    </div>
  );
};

export default LeadExpandedPage;
