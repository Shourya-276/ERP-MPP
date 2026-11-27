import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sheet, 
  SheetContent 
} from "@/components/ui/sheet";
import { 
  ArrowLeft, 
  Edit2, 
  Calendar, 
  History, 
  MessageCircle, 
  Phone, 
  MapPin,
  Mail,
  User,
  Check,
  Tag,
  Paperclip,
  ChevronDown,
  X,
  Calendar as CalendarIcon,
  ClipboardList,
  RotateCcw,
  Bookmark,
  CreditCard,
  Building,
  AlertTriangle,
  FileText,
  Maximize2,
  ExternalLink,
  Mic
} from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import DateTimePicker from './DateTimePicker';
import BookingForm from './BookingForm';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type LeadSourceContext =
  | 'leads'
  | 'sitevisit'
  | 'revisit'
  | 'booking'
  | 'payment'
  | 'registration'
  | 'cancellation'
  | 'salesreport'
  | 'inventory';

/** Ordered list of pipeline section keys */
const SECTION_ORDER = ['enquiry', 'visit', 'revisit', 'booking', 'payment', 'registration', 'cancellation'] as const;

/** How many sections (from the start of SECTION_ORDER) are visible for each context */
const CONTEXT_DEPTH: Record<LeadSourceContext, number> = {
  leads:        1, // enquiry only
  sitevisit:    2, // enquiry + visit
  revisit:      3, // enquiry + visit + revisit
  booking:      4, // ... + booking
  payment:      5, // ... + payment
  registration: 6, // ... + registration
  cancellation: 7, // all
  salesreport:  7, // all (sales report shows full history)
  inventory:    7, // all
};

export const getDefaultOpenSection = (context: LeadSourceContext): string => {
  switch (context) {
    case 'leads': return 'enquiry';
    case 'sitevisit': return 'visit';
    case 'revisit': return 'revisit';
    case 'booking':
    case 'salesreport':
    case 'inventory':
      return 'booking';
    case 'payment': return 'payment';
    case 'registration': return 'registration';
    case 'cancellation': return 'cancellation';
    default: return 'enquiry';
  }
};

interface PreviewLead {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  client?: string;
  customer?: string;
  [key: string]: unknown;
}

interface LeadPreviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
  lead: PreviewLead | null;
  defaultTab?: string;
  openChatView?: boolean;
  sourceContext?: LeadSourceContext;
}

const FieldItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">{label}</p>
    <p className="text-xs font-bold text-[#371D45] break-words">{value || '---'}</p>
  </div>
);

const SectionSubHeader = ({ title }: { title: string }) => (
  <div className="pt-3 pb-1 border-t border-purple-100/60">
    <p className="text-[10px] font-black text-[#4A1D59] uppercase tracking-widest">{title}</p>
  </div>
);

interface TimelineItemProps {
  user: string;
  time: string;
  children?: React.ReactNode;
  note?: string;
  isContact?: boolean;
}

const TimelineItem = ({ user, time, children, note, isContact }: TimelineItemProps) => (
  <div className="relative pl-8 pb-8 last:pb-0">
    <div className="absolute left-[3px] top-1.5 w-3 h-3 rounded-full bg-gray-200 border-2 border-white z-10"></div>
    <div className="flex justify-between items-start mb-2">
      <p className="text-[13px] font-black text-[#371D45]">done by <span className="text-[#371D45] underline decoration-purple-200">{user}</span></p>
      <p className="text-[11px] font-bold text-gray-400">{time}</p>
    </div>
    <div className="space-y-3">
      {children}
      {(note || isContact) && (
        <div className={cn(
          "rounded-xl p-3 text-xs font-bold border",
          isContact ? "bg-[#FFFCEF] border-[#FFE7A5]/30 text-amber-900" : "bg-[#FFF8E7] border-[#FFE7A5]/50 text-amber-950"
        )}>
          {isContact ? (
             <span>Contact initiated through <span className="font-black">Call</span></span>
          ) : (
             <div className="flex items-center justify-between">
                <span><span className="font-black">Notes:</span> {note}</span>
                {note.includes('Cost sheet') && <span className="text-purple-600 underline cursor-pointer">view</span>}
             </div>
          )}
        </div>
      )}
    </div>
  </div>
);

const NoteCard = ({ author, content, time }: { author: string; content: string; time: string }) => (
  <div className="flex flex-col items-end gap-1 ml-16">
    <div className="w-full bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-2xl p-4 shadow-sm">
      <p className="text-sm font-black text-[#371D45] mb-2">{author}</p>
      <p className="text-[13px] font-bold text-gray-600 leading-relaxed whitespace-pre-line">{content}</p>
      <p className="text-[10px] font-bold text-gray-400 mt-2 text-right">{time}</p>
    </div>
  </div>
);

const LeadPreviewPanel: React.FC<LeadPreviewPanelProps> = ({ isOpen, onClose, lead, defaultTab, openChatView = false, sourceContext = 'leads' }) => {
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

  const subStatuses: Record<string, string[]> = {
    'Callback': ['Follow up', 'Plan Postponed', 'To Schedule A Meeting', 'Busy', 'Not Reachable', 'Not Answered', 'Need More Info', 'To Schedule Site Visit'],
    'Schedule Meeting': ['On call', 'In Person', 'Online'],
    'Schedule Site Visit': ['First Visit', 'Revisit'],
    'Not Interested': ['Unmatched Budget', 'Different Location', 'Different Requirements'],
    'Drop': ['Wrong/Invalid No', 'Purchased From Others', 'Not looking', 'Ringing Not Received'],
    'Expression Of Interest': []
  };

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
            <h2 className="text-xl font-black text-[#371D45] tracking-tight">{isChatView ? "WhatsApp" : "Lead Preview"}</h2>
          </div>
          
          <div className="flex items-center gap-1.5">
            {[
              { icon: Edit2, color: 'text-blue-500 hover:bg-blue-50', title: 'Edit Lead', onClick: () => navigate(`/sales/leads/edit/${leadRawId}`) },
              { icon: FaWhatsapp, color: 'text-emerald-600 hover:bg-emerald-50', title: 'WhatsApp', onClick: () => setIsChatView(true) },
              { icon: Phone, color: 'text-blue-600 hover:bg-blue-50', title: 'Call', onClick: () => {} },
              { icon: Maximize2, color: 'text-purple-600 hover:bg-purple-50', title: 'Expand Full Page', onClick: () => navigate(`/sales/leads/${leadRawId}/overview`, { state: { sourceContext } }) },
            ].map((action, i) => (
              <button 
                key={i} 
                onClick={action.onClick}
                title={action.title}
                className={cn("p-2 rounded-xl transition-all active:scale-95 cursor-pointer", action.color)}
              >
                <action.icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {isChatView ? (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
               <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
                  <p className="text-lg font-black text-[#371D45]">
                     <span className="opacity-60 font-bold">Lead:</span> {lead.name}
                  </p>
               </div>
               <div className="flex gap-4">
                  {['Lead', 'Project'].map(pill => (
                    <button
                      key={pill}
                      onClick={() => setChatTarget(pill)}
                      className={cn(
                        "px-8 py-2.5 rounded-full text-xs font-black transition-all border-2",
                        chatTarget === pill ? "bg-[#FFF6D8] border-[#FFE7A5] text-[#371D45]" : "bg-white border-gray-100 text-gray-400"
                      )}
                    >
                      {pill}
                    </button>
                  ))}
               </div>
               <div className="space-y-3">
                  <p className="text-base font-black text-[#371D45] tracking-tight">Select Template</p>
                  <Select>
                     <SelectTrigger className="h-14 bg-gray-100/50 border-none rounded-2xl px-6 font-bold text-gray-500 focus:ring-0">
                        <SelectValue placeholder="Select Template" />
                     </SelectTrigger>
                     <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                        <SelectItem value="site-visit">Site Visit Reminder</SelectItem>
                        <SelectItem value="follow-up">General Follow-up</SelectItem>
                        <SelectItem value="cost-sheet">Share Cost Sheet</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div className="space-y-3">
                  <p className="text-base font-black text-[#371D45] tracking-tight">Message</p>
                  <div className="bg-[#FFF9E7] border border-[#FFE7A5]/40 rounded-3xl p-8 space-y-6 min-h-[240px]">
                     <p className="text-sm font-bold text-gray-400 leading-relaxed">
                        Ex. Dear Nichola ferrell, As per our telephonic Discussion your site visit is confirm.This is a reminder message please confirm the time sir.
                     </p>
                     <p className="text-sm font-bold text-gray-400">Thank you</p>
                     <div className="space-y-0">
                        <p className="text-sm font-bold text-gray-400">Regards,</p>
                        <p className="text-sm font-bold text-gray-400">Vikram Surelia</p>
                     </div>
                  </div>
               </div>
               <button className="flex items-center gap-3 px-6 py-3 rounded-xl border-2 border-[#371D45] text-[#371D45] font-black text-xs uppercase tracking-widest hover:bg-purple-50 transition-all active:scale-95">
                  <Paperclip className="w-4 h-4" />
                  Attachment
               </button>
            </div>
          ) : (
            <>
              {/* Profile Card */}
              <div className="bg-white rounded-[28px] p-6 shadow-xs border border-purple-100/60 flex flex-col md:flex-row gap-6 relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FBF2FF] rounded-full -mr-16 -mt-16 opacity-50"></div>
                <div className="flex flex-col items-center gap-3 relative z-10">
                  <Avatar className="w-20 h-20 border-4 border-[#FBF2FF] shadow-md">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.name}`} />
                    <AvatarFallback className="bg-purple-100 text-purple-900 font-black">{lead.name ? lead.name[0] : 'L'}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-black text-[#371D45] text-center">{lead.name || 'Sunny Jaiswal'}</h3>
                </div>
                <div className="flex-1 space-y-3.5 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2.5 gap-x-4">
                    <div className="flex items-center gap-2.5 text-gray-600">
                      <Phone className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      <span className="text-xs font-bold">{lead.phone || '+91 1234123456'}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-gray-600">
                      <Mail className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      <span className="text-xs font-bold">{lead.email || 'abcabc@gmail.com'}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-gray-600 md:col-span-2">
                      <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      <span className="text-xs font-bold">{lead.location || 'Vikhroli East, Central Mumbai, India'}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-purple-50/80 flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-[#FBF2FF] text-[#371D45] border-purple-100 px-3.5 py-1 rounded-full font-black text-[10px] uppercase tracking-wider">
                      Buy • Residential • Flat • 1 BHK • ~ INR 87.78 Lacs
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Mini Tabs */}
              <div className="flex items-center gap-8 border-b border-gray-200 pb-px shrink-0">
                {['Overview', 'Status', 'History', 'Notes'].map((tab) => (
                  <button 
                    key={tab} 
                    onClick={() => setActiveMiniTab(tab)}
                    className={cn(
                      "pb-3 text-sm font-black transition-all relative cursor-pointer",
                      activeMiniTab === tab ? "text-[#371D45]" : "text-gray-400 hover:text-gray-600"
                    )}
                  >
                    {tab}
                    {activeMiniTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#371D45] rounded-full"></div>}
                  </button>
                ))}
              </div>

              <div className="flex-1">
                {activeMiniTab === 'Overview' ? (
                  <div className="space-y-5">
                    {/* Lead Status */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black text-[#371D45] tracking-tight">Lead Status</h3>
                        <Button 
                          onClick={() => setActiveMiniTab('Status')} 
                          size="sm" 
                          className="bg-[#4A1D59] hover:bg-[#371D45] text-white rounded-xl font-black text-[10px] uppercase tracking-wider px-3.5 h-8 cursor-pointer"
                        >
                          Change Status
                        </Button>
                      </div>
                      <div className="bg-[#FFF8E7] border border-[#FFE7A5] rounded-2xl p-4 space-y-2">
                        <div className="flex items-center gap-2.5 text-amber-900">
                            <User className="w-4 h-4 text-amber-700" />
                            <span className="text-xs font-black">Not Interested - Unmatched Budget</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-amber-900/70 pl-6">
                            <MessageCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span className="text-[11px] font-bold italic">Not interested</span>
                        </div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="space-y-2.5">
                      <p className="text-sm font-black text-[#371D45] tracking-tight">Tags</p>
                      <div className="flex flex-wrap gap-2">
                        {['Hot', 'Warm', 'Cold', 'Lost', 'Ready To Visit'].map(tag => (
                          <button 
                            key={tag} 
                            className={cn(
                              "px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all border flex items-center gap-1.5 cursor-pointer",
                              tag === 'Lost' 
                                ? "bg-[#FFF6D8] border-[#FFE7A5] text-[#371D45] shadow-xs" 
                                : "bg-white border-gray-100 text-gray-400 hover:border-purple-200"
                            )}
                          >
                            <Tag className="w-3 h-3" />
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Assigned To */}
                    <div className="space-y-2.5">
                      <p className="text-sm font-black text-[#371D45] tracking-tight">Assigned To</p>
                      <div className="bg-[#FBF5FF] rounded-2xl p-3.5 flex items-center gap-3.5 border border-purple-100/70">
                        <Avatar className="w-11 h-11 border-2 border-white shadow-xs">
                            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
                            <AvatarFallback className="bg-purple-100 text-purple-900 font-bold text-xs">SM</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm font-black text-[#371D45]">Sanjana Maurya</p>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sales Executive</p>
                        </div>
                      </div>
                    </div>

                    {/* ACCORDION CARDS SECTION */}
                    <div className="space-y-3.5 pt-2">
                      
                      {/* 1. Lead Enquiry Info Card */}
                      {visibleSections.has('enquiry') && (
                      <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('enquiry')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <ClipboardList className="w-4 h-4 text-[#4A1D59]" />
                            <span className="text-sm font-black text-[#371D45]">Lead Enquiry Info</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Active
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/enquiry`, { state: { sourceContext } });
                              }}
                              className="text-purple-400 hover:text-purple-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", openSections.enquiry && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.enquiry && (
                          <div className="px-5 pb-5 pt-2 space-y-4 border-t border-purple-100/60 animate-in fade-in duration-200">
                            {/* Main Enquiry Info Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Gender" value="Male" />
                              <FieldItem label="Date of Birth" value="" />
                              <FieldItem label="Lead Source" value="99 Acres" />
                              <FieldItem label="Sub-Source" value="The Avenue" />
                              <FieldItem label="Marital Status" value="" />
                              <FieldItem label="Anniversary Date" value="" />
                              <FieldItem label="Enquired For" value="" />
                              <FieldItem label="Purpose" value="" />
                              <FieldItem label="Buyer" value="" />
                              <FieldItem label="Payment Plan" value="" />
                            </div>

                            {/* Details */}
                            <SectionSubHeader title="Details" />
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <div className="space-y-1">
                                <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Project</p>
                                <span className="inline-block px-2.5 py-0.5 bg-[#FFF6D8] border border-[#FFE7A5] text-[#371D45] rounded-full text-xs font-black">
                                  Swastik Legacy
                                </span>
                              </div>
                              <FieldItem label="Project Type" value="Residential" />
                              <FieldItem label="Property Sub-Type" value="Flat" />
                              <FieldItem label="BHK" value="1 BHK" />
                              <FieldItem label="BHK Type" value="Others" />
                              <FieldItem label="Min. Budget" value="INR 2.35 Cr" />
                              <FieldItem label="Max. Budget" value="INR 2.35 Cr" />
                            </div>

                            {/* Location */}
                            <SectionSubHeader title="Location" />
                            <p className="text-xs font-bold text-[#371D45]">Chembur East, Central Mumbai, India</p>

                            {/* Others */}
                            <SectionSubHeader title="Others" />
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Agency Name" value="" />
                              <FieldItem label="Assign From" value="Vipul Shah" />
                              <FieldItem label="Company Name" value="" />
                              <FieldItem label="Optional Number" value="" />
                              <FieldItem label="Carpet Area" value="" />
                              <FieldItem label="Built-Up Area" value="" />
                              <FieldItem label="Saleable Area" value="" />
                              <FieldItem label="Saleable Rate" value="" />
                              <FieldItem label="Possession Needed By" value="" />
                              <FieldItem label="Referral Email" value="" />
                              <FieldItem label="Serial Number" value="TH00000084NA" />
                              <FieldItem label="Sourcing Manager" value="" />
                              <FieldItem label="Closing Manager" value="" />
                              <FieldItem label="Channel Partner Name" value="" />
                              <FieldItem label="Campaign Name" value="" />
                              <FieldItem label="Profession" value="" />
                              <FieldItem label="Customer Location" value="" />
                            </div>

                            {/* Facebook Info */}
                            <SectionSubHeader title="Facebook Info" />
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Ad ID" value="" />
                              <FieldItem label="Ad Name" value="" />
                              <FieldItem label="Ad Set ID" value="" />
                              <FieldItem label="Ad Set Name" value="" />
                              <FieldItem label="Page ID" value="" />
                              <FieldItem label="Campaign ID" value="" />
                              <FieldItem label="Campaign Name" value="" />
                              <FieldItem label="Ad Account ID" value="" />
                              <FieldItem label="Ad Account Name" value="" />
                              <FieldItem label="Name" value="Vipul Shah" />
                              <FieldItem label="Facebook ID" value="" />
                            </div>

                            {/* Other Project Booked */}
                            <div className="bg-[#FFF9E7] border border-[#FFE7A5] rounded-2xl p-4 space-y-3">
                              <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Other Project Booked</p>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-3">
                                <FieldItem label="Booked With Other Project" value="Yes" />
                                <FieldItem label="Project Name" value="" />
                                <FieldItem label="Booked Rate" value="" />
                                <FieldItem label="Builder / Developer" value="" />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      )}

                      {/* 2. Visit Card */}
                      {visibleSections.has('visit') && (
                      <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('visit')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4 text-[#4A1D59]" />
                            <span className="text-sm font-black text-[#371D45]">Visit</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Scheduled
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/visit`, { state: { sourceContext } });
                              }}
                              className="text-purple-400 hover:text-purple-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", openSections.visit && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.visit && (
                          <div className="px-5 pb-5 pt-3 border-t border-purple-100/60 animate-in fade-in duration-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <div className="space-y-1">
                                <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Visit Scheduled</p>
                                <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Yes</span>
                              </div>
                              <div className="space-y-1">
                                <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Status</p>
                                <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-black">Confirmed</span>
                              </div>
                              <FieldItem label="Scheduled Date" value="16 Jan 2026, 11:00 AM" />
                              <FieldItem label="Assigned Agent" value="Sanjana Maurya" />
                            </div>
                          </div>
                        )}
                      </div>
                      )}

                      {/* 3. Revisit Card */}
                      {visibleSections.has('revisit') && (
                      <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('revisit')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <RotateCcw className="w-4 h-4 text-[#4A1D59]" />
                            <span className="text-sm font-black text-[#371D45]">Revisit</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Not Scheduled
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/revisit`, { state: { sourceContext } });
                              }}
                              className="text-purple-400 hover:text-purple-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", openSections.revisit && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.revisit && (
                          <div className="px-5 pb-5 pt-3 border-t border-purple-100/60 animate-in fade-in duration-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Revisit Scheduled" value="No" />
                              <div className="space-y-1">
                                <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Status</p>
                                <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-black">Pending</span>
                              </div>
                              <FieldItem label="Scheduled Date" value="" />
                              <FieldItem label="Assigned Agent" value="" />
                            </div>
                          </div>
                        )}
                      </div>
                      )}

                      {/* 4. Booking Card */}
                      {visibleSections.has('booking') && (
                      <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('booking')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Bookmark className="w-4 h-4 text-[#4A1D59]" />
                            <span className="text-sm font-black text-[#371D45]">Booking</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Not Booked
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/booking`, { state: { sourceContext } });
                              }}
                              className="text-purple-400 hover:text-purple-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", openSections.booking && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.booking && (
                          <div className="px-5 pb-5 pt-3 space-y-4 border-t border-purple-100/60 animate-in fade-in duration-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Flat / Unit Booked" value="" />
                              <FieldItem label="Car Parking Total" value="No" />
                              <FieldItem label="Configuration" value="" />
                              <FieldItem label="Carpet Area" value="" />
                              <FieldItem label="Booking Rate" value="" />
                              <div className="space-y-1 md:col-span-2">
                                <p className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">Booking Form</p>
                                <button className="flex items-center gap-1.5 px-3 py-1 bg-purple-50 border border-purple-200 text-purple-800 rounded-full text-xs font-black hover:bg-purple-100 transition-colors">
                                  <FileText className="w-3.5 h-3.5 text-purple-600" />
                                  Booking Form.pdf
                                </button>
                              </div>
                            </div>

                            <SectionSubHeader title="Booking Details" />
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Name of Booking" value="" />
                              <FieldItem label="Date of Interest Expressed" value="" />
                              <FieldItem label="Agreement Date" value="" />
                              <FieldItem label="Token Amount Date" value="" />
                            </div>
                          </div>
                        )}
                      </div>
                      )}

                      {/* 5. Payment Card */}
                      {visibleSections.has('payment') && (
                      <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('payment')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <CreditCard className="w-4 h-4 text-[#4A1D59]" />
                            <span className="text-sm font-black text-[#371D45]">Payment</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Pending
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/payment`, { state: { sourceContext } });
                              }}
                              className="text-purple-400 hover:text-purple-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", openSections.payment && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.payment && (
                          <div className="px-5 pb-5 pt-3 border-t border-purple-100/60 animate-in fade-in duration-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Payment Status" value="Pending" />
                              <FieldItem label="Total Amount" value="INR 87.78 Lacs" />
                              <FieldItem label="Amount Paid" value="INR 0" />
                              <FieldItem label="Balance Amount" value="INR 87.78 Lacs" />
                              <FieldItem label="Payment Plan" value="Construction Linked" />
                              <FieldItem label="Due Date" value="20 Jan 2026" />
                            </div>
                          </div>
                        )}
                      </div>
                      )}

                      {/* 6. Registration Card */}
                      {visibleSections.has('registration') && (
                      <div className="bg-[#FBF5FF] border border-purple-100/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('registration')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-purple-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Building className="w-4 h-4 text-[#4A1D59]" />
                            <span className="text-sm font-black text-[#371D45]">Registration</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Not Registered
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/registration`, { state: { sourceContext } });
                              }}
                              className="text-purple-400 hover:text-purple-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", openSections.registration && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.registration && (
                          <div className="px-5 pb-5 pt-3 border-t border-purple-100/60 animate-in fade-in duration-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3">
                              <FieldItem label="Registration Status" value="Not Registered" />
                              <FieldItem label="Registration Date" value="" />
                              <FieldItem label="Document No" value="" />
                              <FieldItem label="Stamp Duty Paid" value="" />
                              <FieldItem label="Registration Office" value="" />
                            </div>
                          </div>
                        )}
                      </div>
                      )}

                      {/* 7. Cancellation Card (Red Themed Card) */}
                      {visibleSections.has('cancellation') && (
                      <div className="bg-[#FFF4F4] border border-red-200/80 rounded-2xl overflow-hidden transition-all duration-300">
                        <div 
                          onClick={() => toggleSection('cancellation')}
                          className="px-4 py-3.5 flex items-center justify-between cursor-pointer select-none hover:bg-red-100/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                            <span className="text-sm font-black text-red-900">Cancellation</span>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Badge className="bg-red-100 text-red-700 hover:bg-red-100 font-bold text-[11px] px-2.5 py-0.5 rounded-full border-none">
                              Cancelled
                            </Badge>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/sales/leads/${leadRawId}/cancellation`, { state: { sourceContext } });
                              }}
                              className="text-red-400 hover:text-red-700 transition-colors p-1"
                              title="Open full page"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                            <ChevronDown className={cn("w-4 h-4 text-red-500 transition-transform duration-300", openSections.cancellation && "rotate-180")} />
                          </div>
                        </div>

                        {openSections.cancellation && (
                          <div className="px-5 pb-5 pt-3 border-t border-red-200/60 animate-in fade-in duration-200 space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-3">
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
                      )}

                    </div>

                    {/* LAST ACTIVITY SECTION */}
                    <div className="pt-4 border-t border-gray-200 space-y-2">
                      <p className="text-xs font-black text-[#371D45] tracking-tight">Last Activity</p>
                      <div className="grid grid-cols-2 gap-4 text-xs font-bold text-gray-500">
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Created</p>
                          <p className="text-gray-700">Thu 12/2024, 01:40 PM</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Modified by</p>
                          <p className="text-purple-900 font-bold">Nitesh G Dige</p>
                          <p className="text-[11px] text-gray-400">15/10/2025 03:47 PM</p>
                        </div>
                      </div>
                    </div>

                  </div>
                ) : activeMiniTab === 'Status' ? (
                  <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                    {!selectedStatus ? (
                      <div className="space-y-8">
                        <div className="space-y-4">
                          <h3 className="text-lg font-black text-[#371D45] tracking-tight">Current Lead Status</h3>
                          <div className="bg-[#FFF8E7] border border-[#FFE7A5] rounded-2xl p-5 space-y-3">
                            <div className="flex items-center gap-3 text-amber-900">
                                <User className="w-4 h-4" />
                                <span className="text-xs font-black">Not Interested - Unmatched Budget</span>
                            </div>
                            <div className="flex items-center gap-3 text-amber-900/60 pl-7">
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span className="text-[11px] font-bold italic">Not interested</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {Object.keys(subStatuses).concat(['Discounted Rate', 'Book']).map(action => (
                            <button 
                              key={action} 
                              onClick={() => setSelectedStatus(action)}
                              className="px-6 py-3 rounded-xl text-[11px] font-black border-2 border-gray-100 text-gray-600 hover:border-[#371D45] hover:text-[#371D45] bg-white transition-all active:scale-95 cursor-pointer"
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : selectedStatus === 'Discounted Rate' ? (
                      <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-3">
                          <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-6 py-2.5 rounded-xl text-[11px] font-black text-[#371D45] shadow-xs flex items-center gap-4">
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

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                          <div className="space-y-2">
                            <label className="text-base font-black text-[#371D45] tracking-tight block">
                              Date
                            </label>
                            <Popover open={isDiscountedDatePickerOpen} onOpenChange={setIsDiscountedDatePickerOpen}>
                              <PopoverTrigger asChild>
                                <div className="relative cursor-pointer group">
                                  <Input 
                                    value={discountedDate}
                                    onChange={(e) => setDiscountedDate(e.target.value)}
                                    placeholder="19/06/2025" 
                                    className="h-14 rounded-2xl border-gray-200 focus:ring-[#371D45] bg-white px-5 font-bold text-sm text-[#371D45] placeholder:text-gray-400 group-hover:border-purple-200 transition-all cursor-pointer"
                                  />
                                  <CalendarIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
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
                            <label className="text-base font-black text-[#371D45] tracking-tight block">
                              Discounted Rate
                            </label>
                            <Input 
                              value={discountedRate}
                              onChange={(e) => setDiscountedRate(e.target.value)}
                              placeholder="₹75 LPA, 5% Discount" 
                              className="h-14 rounded-2xl border-gray-200 focus:ring-[#371D45] bg-white px-5 font-bold text-sm text-[#371D45] placeholder:text-gray-400 hover:border-purple-200 transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-8 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-3">
                           <div className="bg-[#FFF6D8] border border-[#FFE7A5] px-6 py-2.5 rounded-xl text-[11px] font-black text-[#371D45] shadow-sm flex items-center gap-4">
                              {selectedStatus}
                           </div>
                           <button 
                             onClick={() => { setSelectedStatus(null); setSelectedSubStatus(null); }}
                             className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                           >
                             <X className="w-4 h-4 text-gray-400" />
                           </button>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {subStatuses[selectedStatus]?.map(sub => (
                            <button 
                              key={sub} 
                              onClick={() => setSelectedSubStatus(sub)}
                              className={cn(
                                "px-5 py-2.5 rounded-xl text-[11px] font-black border-2 transition-all active:scale-95 cursor-pointer",
                                selectedSubStatus === sub 
                                  ? "bg-[#371D45] border-[#371D45] text-white shadow-lg" 
                                  : "bg-white border-gray-100 text-gray-400 hover:border-purple-200"
                              )}
                            >
                              {sub}
                            </button>
                          ))}
                        </div>

                        {needsDate && (
                          <div className="space-y-3">
                             <p className="text-base font-black text-[#371D45] tracking-tight">Schedule Date</p>
                             <Popover open={isPickerOpen} onOpenChange={setIsPickerOpen}>
                                <PopoverTrigger asChild>
                                   <div className="relative cursor-pointer group">
                                      <Input 
                                        readOnly
                                        value={scheduledDate}
                                        placeholder="ex. 19/06/2025, 12:00 pm" 
                                        className="h-14 rounded-2xl border-gray-200 focus:ring-[#371D45] bg-white px-6 font-bold text-gray-500 cursor-pointer group-hover:border-purple-200 transition-all"
                                      />
                                      <CalendarIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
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

                    <div className="space-y-3">
                      <p className="text-sm font-black text-[#371D45] tracking-tight">Assigned To</p>
                      <div className="bg-[#FBF2FF] rounded-[24px] p-4 flex items-center gap-4 border border-purple-100">
                        <Avatar className="w-12 h-12 border-2 border-white">
                            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjana" />
                            <AvatarFallback>SM</AvatarFallback>
                        </Avatar>
                        <p className="text-sm font-black text-[#371D45]">Sanjana Maurya</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-black text-[#371D45] tracking-tight">Notes</p>
                      <Textarea 
                        placeholder="ex. I want to say" 
                        className="min-h-[120px] rounded-2xl border-gray-200 focus:ring-[#371D45] bg-white p-4 font-bold text-sm"
                      />
                    </div>
                  </div>
                ) : activeMiniTab === 'History' ? (
                  <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                    <div className="flex items-center justify-between bg-white/50 p-2 rounded-2xl border border-gray-100">
                        {['All', 'Status', 'Assignment', 'Notes'].map(filter => (
                          <button 
                            key={filter}
                            onClick={() => setHistoryFilter(filter)}
                            className="flex items-center gap-3 px-4 py-2 transition-all group"
                          >
                            <div className={cn(
                              "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                              historyFilter === filter ? "border-[#371D45] bg-[#371D45]" : "border-gray-300 group-hover:border-purple-200"
                            )}>
                                {historyFilter === filter && <div className="w-2 h-2 rounded-full bg-white"></div>}
                            </div>
                            <span className={cn(
                              "text-sm font-bold transition-all",
                              historyFilter === filter ? "text-[#371D45]" : "text-gray-400 group-hover:text-gray-600"
                            )}>{filter}</span>
                          </button>
                        ))}
                    </div>

                    <div className="space-y-8 relative">
                        <div className="absolute left-[95px] top-6 bottom-0 w-[1px] border-l-2 border-dashed border-gray-200"></div>
                        <div className="space-y-8">
                          <div className="flex gap-10">
                              <div className="w-16 shrink-0 pt-1">
                                <p className="text-sm font-black text-[#371D45] text-right">Today</p>
                              </div>
                              <div className="relative flex-1">
                                <div className="absolute -left-[14.5px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#FFF6D8] border-2 border-white shadow-sm z-20"></div>
                                <div className="space-y-8 pt-1">
                                    <TimelineItem user="Anjali Pokharkar" time="05:03 pm">
                                      <div className="space-y-2">
                                          <p className="text-[11px] font-bold text-gray-500 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                                            Reason updated <span className="font-black text-[#371D45]/60 ml-2">Not Answered → Different Requirements</span>
                                          </p>
                                          <div className="rounded-xl p-3 text-xs font-bold bg-[#FFF8E7] border border-[#FFE7A5]/50 text-amber-950">
                                            <span className="font-black">Notes:</span> booked with competitor
                                          </div>
                                          <p className="text-[11px] font-bold text-gray-500 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                                            Lead Status updated <span className="font-black text-[#371D45]/60 ml-2">Callback → Not Interested</span>
                                          </p>
                                      </div>
                                    </TimelineItem>
                                    <TimelineItem user="Anjali Pokharkar" time="05:03 pm" isContact />
                                </div>
                              </div>
                          </div>
                        </div>
                    </div>
                  </div>
                ) : activeMiniTab === 'Notes' ? (
                  <div className="space-y-10 animate-in slide-in-from-right-4 duration-300 pb-20">
                    <div className="space-y-8">
                        <div className="flex gap-6">
                          <p className="text-sm font-black text-[#371D45] w-24 pt-4">16-12-2024</p>
                          <div className="flex-1">
                            <NoteCard author="Sanjana Maurya" content="Not interested" time="01:24 PM" />
                          </div>
                        </div>
                    </div>
                  </div>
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
             <Button className="flex-1 h-12 rounded-xl bg-[#4A1D59] hover:bg-[#351C43] text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-100">
                Save and Next
             </Button>
             <Button className="flex-1 h-12 rounded-xl bg-[#371D45] hover:bg-[#25132F] text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-100">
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
                        "p-2 text-[#371D45] hover:bg-purple-50 rounded-xl transition-all cursor-pointer",
                        isListening && "text-red-500 bg-red-50 animate-pulse"
                      )}
                      title={isListening ? "Listening..." : "Voice Note"}
                    >
                       <Mic className="w-5 h-5" />
                    </button>
                    <button className="w-11 h-11 rounded-2xl bg-[#371D45] flex items-center justify-center text-white hover:bg-[#25132F] transition-all shadow-md active:scale-95 shrink-0">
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
