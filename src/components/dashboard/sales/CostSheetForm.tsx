import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  ChevronDown,
  Check,
  Save,
  Eye,
  EyeOff,
  Tag,
  Calendar,
  ArrowLeft,
  Share2,
  Printer,
  Mail
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog';
import { 
  Sheet, 
  SheetContent 
} from "@/components/ui/sheet";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface CostSheetLead {
  id?: string;
  name?: string;
  client?: string;
  customer?: string;
  [key: string]: unknown;
}

interface CostSheetFormProps {
  isOpen: boolean;
  onClose: () => void;
  lead?: CostSheetLead | null;
}

interface PaymentMilestone {
  sr: number;
  milestone: string;
  percentage: string;
}

const CostSheetForm: React.FC<CostSheetFormProps> = ({ isOpen, onClose, lead }) => {
  // Main states
  const [selectedGst, setSelectedGst] = useState('5%');
  const [selectedStamp, setSelectedStamp] = useState('2%');
  const [selectedMetroCess, setSelectedMetroCess] = useState('1%');
  const [carParkingCount, setCarParkingCount] = useState(2);
  const [isDiscountVisible, setIsDiscountVisible] = useState(true);
  const [paymentPlan, setPaymentPlan] = useState('20-80 Scheme');

  // Share menu state
  const [isShareMenuOpen, setIsShareMenuOpen] = useState(false);

  // Custom Payment Plan state
  const [customRows, setCustomRows] = useState([{ milestone: '', percentage: '' }]);

  // Occasion Offer states
  const [occasionOffer, setOccasionOffer] = useState('None');
  const [discountRate, setDiscountRate] = useState('3.5');
  const [discountAmount, setDiscountAmount] = useState('4,70,750');
  const [originalRate, setOriginalRate] = useState('1,39,90,000');

  // Navigation state (Form view vs Report view)
  const [isGenerated, setIsGenerated] = useState(false);

  // History sidebar state
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Parking Form states (Modal 2)
  const [isAgreementOpen, setIsAgreementOpen] = useState(false);
  const [baseAgValue, setBaseAgValue] = useState('');
  const [agWithCar, setAgWithCar] = useState('');
  const [parkingType, setParkingType] = useState('Regular');
  const [showParkingCostSheet, setShowParkingCostSheet] = useState('1,45,50,000');

  // Input states
  const [clientName, setClientName] = useState(lead?.name || 'Shruti Patil');
  const [projectName, setProjectName] = useState('Swastik Legacy');
  const [configuration, setConfiguration] = useState('1 BHK');
  const [floor, setFloor] = useState('8 th');
  const [unitNumber, setUnitNumber] = useState('A-1201');
  const [reraCarpetArea, setReraCarpetArea] = useState('396');
  const [ratePsf, setRatePsf] = useState('23500');

  // Occasion offer changes
  const handleOccasionOfferChange = (value: string) => {
    setOccasionOffer(value);
    if (value === 'Monsoon Offer') {
      setDiscountRate('24');
      setDiscountAmount('22,33,440');
      setOriginalRate('93,06,000');
    } else {
      setDiscountRate('3.5');
      setDiscountAmount('4,70,750');
      setOriginalRate('1,39,90,000');
    }
  };

  // Helpers for dynamic tax amount display
  const getGstAmount = (gst: string) => {
    switch (gst) {
      case '1%': return '₹37,520';
      case '5%': return '₹1,87,600';
      case '12%': return '₹4,50,240';
      case '18%': return '₹6,75,360';
      default: return '₹0';
    }
  };

  const getStampDutyAmount = (stamp: string) => {
    switch (stamp) {
      case '1%': return '₹1,01,250';
      case '2%': return '₹2,02,500';
      case '3%': return '₹3,03,750';
      default: return '₹0';
    }
  };

  const getMetroCessAmount = (cess: string) => {
    switch (cess) {
      case '1%': return '₹1,34,500';
      case '2%': return '₹2,69,000';
      default: return '₹0';
    }
  };

  // Helper for predefined payment plans
  const getPaymentPlanMilestones = (plan: string): PaymentMilestone[] => {
    switch (plan) {
      case '20-80 Scheme':
        return [
          { sr: 1, milestone: 'On Booking', percentage: '20%' },
          { sr: 2, milestone: 'On Possession', percentage: '80%' },
        ];
      case '25-25-25-25':
        return [
          { sr: 1, milestone: 'On Booking', percentage: '25%' },
          { sr: 2, milestone: 'Within 90 days of Booking', percentage: '25%' },
          { sr: 3, milestone: 'On Possession', percentage: '25%' },
          { sr: 4, milestone: 'On Registration', percentage: '25%' },
        ];
      case '10-90 Scheme':
        return [
          { sr: 1, milestone: 'On Booking', percentage: '10%' },
          { sr: 2, milestone: 'On Possession', percentage: '90%' },
        ];
      case 'Construction Linked Plan (CLP)':
        return [
          { sr: 1, milestone: 'On Booking', percentage: '10%' },
          { sr: 2, milestone: 'On Completion of Plinth', percentage: '10%' },
          { sr: 3, milestone: 'On Completion of 5th Floor Slab', percentage: '10%' },
          { sr: 4, milestone: 'On Completion of 10th Floor Slab', percentage: '10%' },
          { sr: 5, milestone: 'On Completion of Top Floor Slab', percentage: '10%' },
          { sr: 6, milestone: 'On Brickwork Completion', percentage: '10%' },
          { sr: 7, milestone: 'On Plastering Completion', percentage: '10%' },
          { sr: 8, milestone: 'On Fitout Completion', percentage: '10%' },
          { sr: 9, milestone: 'On OC Receipt', percentage: '10%' },
          { sr: 10, milestone: 'On Possession', percentage: '10%' },
        ];
      default:
        return [];
    }
  };

  const updateCustomRow = (index: number, field: 'milestone' | 'percentage', value: string) => {
    setCustomRows(prev => prev.map((row, i) => i === index ? { ...row, [field]: value } : row));
  };

  const totalCustomPercentage = customRows.reduce((sum, row) => sum + (parseFloat(row.percentage) || 0), 0);

  const handleCloseDialog = () => {
    setIsGenerated(false);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-[1050px] p-0 border-none bg-white shadow-2xl rounded-[32px] overflow-hidden max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200 [&>button.absolute]:hidden">
          
          {/* Header (Shared style for both views) */}
          <DialogHeader className="bg-[#412B63] px-8 py-5 flex flex-row items-center justify-between space-y-0 shrink-0 relative">
            <div className="flex items-center gap-4">
              <div className="bg-white rounded-2xl px-4 py-2 flex items-center justify-center gap-2 shadow-sm">
                <svg className="w-8 h-8 text-[#1E75BB]" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 20C8 13.3726 13.3726 8 20 8C26.6274 8 32 13.3726 32 20C32 26.6274 26.6274 32 20 32C13.3726 32 8 26.6274 8 20Z" stroke="#1E75BB" strokeWidth="2.5" strokeDasharray="3 3"/>
                  <path d="M12 22C14.5 18.5 18 16.5 21.5 17.5C25 18.5 26.5 22.5 25 25.5C23.5 28.5 19 29.5 15.5 28.5" stroke="#1D9825" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M28 18C25.5 15.5 22.5 14.5 19.5 15.5" stroke="#2B7FFF" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <div className="flex flex-col text-[#0f2a4a] leading-none">
                  <span className="text-xs font-black tracking-tighter">SWASTIK</span>
                  <span className="text-[8px] font-black text-slate-400 tracking-widest uppercase">Group</span>
                  <span className="text-[5px] font-bold text-slate-300">A legacy of trust</span>
                </div>
              </div>
            </div>
            
            <DialogTitle className="absolute left-1/2 -translate-x-1/2 text-2xl font-black text-white tracking-[0.25em] uppercase">
              Cost Sheet
            </DialogTitle>

            <div className="flex items-center gap-2">
              {isGenerated && (
                <button 
                  onClick={() => setIsGenerated(false)}
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Edit
                </button>
              )}
              <button 
                onClick={handleCloseDialog}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <DialogDescription className="sr-only">Generate and print client cost sheets</DialogDescription>
          </DialogHeader>

          {/* VIEW 1: Interactive Cost Sheet Form */}
          {!isGenerated ? (
            <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-white">
              {/* Sub-header Bar */}
              <div className="flex items-center justify-between">
                <div 
                  onClick={() => setIsHistoryOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#F6EEFD] border border-[#E9D9F8] rounded-full text-xs font-black text-[#4A1D59] cursor-pointer shadow-sm hover:bg-[#ebd9fc] transition-colors"
                >
                  <span>Cost Sheet 3 — Current</span>
                  <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                    Pending
                  </span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>

                <div className="text-sm font-black text-[#4A1D59]">
                  Date: <span className="text-gray-500 font-bold">12-01-2026</span>
                </div>
              </div>

              {/* Row 1: Client & Project Info */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Client Name <span className="text-red-500">*</span></Label>
                  <Input 
                    value={clientName} 
                    onChange={(e) => setClientName(e.target.value)}
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Project Name <span className="text-red-500">*</span></Label>
                  <Input 
                    value={projectName} 
                    onChange={(e) => setProjectName(e.target.value)}
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Configuration <span className="text-red-500">*</span></Label>
                  <Input 
                    value={configuration} 
                    onChange={(e) => setConfiguration(e.target.value)}
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Floor <span className="text-red-500">*</span></Label>
                  <Input 
                    value={floor} 
                    onChange={(e) => setFloor(e.target.value)}
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
              </div>

              {/* Row 2: Carpet Area & Rate */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Unit Number <span className="text-red-500">*</span></Label>
                  <Input 
                    value={unitNumber} 
                    onChange={(e) => setUnitNumber(e.target.value)}
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Rera Carpet Area <span className="text-red-500">*</span></Label>
                  <Input 
                    value={reraCarpetArea} 
                    onChange={(e) => setReraCarpetArea(e.target.value)}
                    placeholder="eg. 396" 
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Rate per square foot (psf) <span className="text-red-500">*</span></Label>
                  <Input 
                    value={ratePsf} 
                    onChange={(e) => setRatePsf(e.target.value)}
                    placeholder="eg. 23500rs" 
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                />
                </div>
              </div>

              {/* Row 3: GST & Stamp Duty */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">GST % <span className="text-red-500">*</span></Label>
                  <Select value={selectedGst} onValueChange={setSelectedGst}>
                    <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
                      <SelectValue placeholder="Select %" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-gray-150">
                      <SelectItem value="select-gst">Select GST</SelectItem>
                      <SelectItem value="1%">1%</SelectItem>
                      <SelectItem value="5%">5%</SelectItem>
                      <SelectItem value="12%">12%</SelectItem>
                      <SelectItem value="18%">18%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">GST Amount (₹) <span className="text-red-500">*</span></Label>
                  <Input 
                    value={getGstAmount(selectedGst)} 
                    readOnly 
                    className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Stamp Duty % <span className="text-red-500">*</span></Label>
                  <Select value={selectedStamp} onValueChange={setSelectedStamp}>
                    <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
                      <SelectValue placeholder="Select %" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-gray-150">
                      <SelectItem value="select-stamp">Select Stamp Duty</SelectItem>
                      <SelectItem value="1%">1%</SelectItem>
                      <SelectItem value="2%">2%</SelectItem>
                      <SelectItem value="3%">3%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Stamp Duty Amount (₹) <span className="text-red-500">*</span></Label>
                  <Input 
                    value={getStampDutyAmount(selectedStamp)} 
                    readOnly 
                    className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed" 
                  />
                </div>
              </div>

              {/* Row 4: Metro Cess & Registration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Metro Cess % <span className="text-red-500">*</span></Label>
                  <Select value={selectedMetroCess} onValueChange={setSelectedMetroCess}>
                    <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
                      <SelectValue placeholder="Select %" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-gray-150">
                      <SelectItem value="select-cess">Select Metro Cess</SelectItem>
                      <SelectItem value="1%">1%</SelectItem>
                      <SelectItem value="2%">2%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Metro Cess Amount (₹) <span className="text-red-500">*</span></Label>
                  <Input 
                    value={getMetroCessAmount(selectedMetroCess)} 
                    readOnly 
                    className="h-11 rounded-xl bg-gray-100 border border-gray-200 font-bold text-gray-500 cursor-not-allowed" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Registration Charges <span className="text-red-500">*</span></Label>
                  <Input 
                    defaultValue="30,000" 
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
              </div>

              {/* Row 5: Parking, Count, Other & Possession Charges */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Parking <span className="text-red-500">*</span></Label>
                  <Button 
                    onClick={() => setIsAgreementOpen(true)}
                    className="w-full h-11 rounded-xl bg-[#613C74] hover:bg-[#4A2C59] text-white font-black text-xs transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Parking
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Car Parking</Label>
                  <div className="flex gap-1.5 h-11 items-center">
                    {[0, 1, 2, 3].map(num => (
                      <button 
                        key={num}
                        type="button"
                        onClick={() => setCarParkingCount(num)}
                        className={cn(
                          "flex-1 h-9 rounded-lg flex items-center justify-center font-black text-xs transition-all border",
                          carParkingCount === num 
                            ? "bg-[#EE2F2F] border-[#EE2F2F] text-white shadow-md shadow-red-100" 
                            : "bg-slate-100/80 border-transparent text-gray-500 hover:bg-slate-200/80"
                        )}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Other Charges <span className="text-red-500">*</span></Label>
                  <Input 
                    defaultValue="0" 
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-[#4A1D59]">Possession Charges <span className="text-red-500">*</span></Label>
                  <Input 
                    defaultValue="2,20,000"
                    placeholder="eg. 396" 
                    className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                  />
                </div>
              </div>

              {/* Discount Rate Accordion Block */}
              <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm transition-all duration-300">
                <div className="bg-[#F8F5FB] px-5 py-3.5 flex items-center justify-between border-b border-[#E9DDF4]">
                  <div className="flex items-center gap-2.5 text-[#4A1D59]">
                    <Tag className="w-4 h-4 text-[#4A1D59]" />
                    <span className="text-xs font-black uppercase tracking-wider">Discount Rate</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsDiscountVisible(!isDiscountVisible)}
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {isDiscountVisible ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show</span>
                      </>
                    )}
                  </button>
                </div>

                {isDiscountVisible && (
                  <div className="p-5 space-y-5 animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-[#4A1D59]">Occasion Offer</Label>
                      <Select value={occasionOffer} onValueChange={handleOccasionOfferChange}>
                        <SelectTrigger className="h-11 rounded-xl bg-white border-gray-200 font-bold text-xs focus:ring-purple-200">
                          <SelectValue placeholder="Select offer" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl border-gray-150">
                          <SelectItem value="None">None</SelectItem>
                          <SelectItem value="Monsoon Offer">Monsoon Offer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Monsoon Offer Applied Success Badge (Image 1 style) */}
                    {occasionOffer === 'Monsoon Offer' && (
                      <div className="bg-[#E8F7F0] border border-[#C3F2D9] rounded-xl px-4 py-3 flex items-center gap-2 text-[#0A6C3F] font-bold text-xs shadow-xs animate-in zoom-in-95 duration-150">
                        <div className="w-4 h-4 rounded-full bg-[#0A6C3F] flex items-center justify-center text-white text-[9px] font-black">✓</div>
                        <span>🎉 Monsoon Offer Applied — <span className="font-black">₹50,000 off</span></span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-[#4A1D59]">Discount Rate (%)</Label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-gray-400">%</span>
                          <Input 
                            value={discountRate} 
                            onChange={(e) => setDiscountRate(e.target.value)}
                            className="h-11 pl-8 rounded-xl bg-white border-gray-200 font-bold focus-visible:ring-purple-200" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-[#4A1D59]">Discount Amount (₹)</Label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-gray-400">₹</span>
                          <Input 
                            value={discountAmount} 
                            onChange={(e) => setDiscountAmount(e.target.value)}
                            className="h-11 pl-8 rounded-xl bg-white border-gray-200 font-bold focus-visible:ring-purple-200" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-[#4A1D59]">Original Rate (₹)</Label>
                        <Input 
                          value={originalRate} 
                          onChange={(e) => setOriginalRate(e.target.value)}
                          className="h-11 rounded-xl bg-white border-gray-200 font-bold focus-visible:ring-purple-200" 
                        />
                      </div>
                    </div>

                    <div className="bg-[#E8F7F0] border border-[#C3F2D9] rounded-xl px-4 py-3 flex items-center justify-between text-[#0A6C3F] font-bold text-xs shadow-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#0A6C3F] flex items-center justify-center text-white text-[9px] font-black">✓</div>
                        <span>Discount Applied: <span className="font-black">{discountRate}% — ₹ {discountAmount} off</span></span>
                      </div>
                      <span className="text-[10px] font-black uppercase">MRP ₹ {originalRate}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Schedule Block */}
              <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm">
                <div className="bg-[#F8F5FB] px-5 py-3.5 border-b border-[#E9DDF4] flex items-center gap-2.5 text-[#4A1D59]">
                  <Calendar className="w-4 h-4 text-[#4A1D59]" />
                  <span className="text-xs font-black uppercase tracking-wider">Payment Schedule</span>
                </div>

                <div className="p-5 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-[#4A1D59]">Select Payment Plan</Label>
                    <Select value={paymentPlan} onValueChange={setPaymentPlan}>
                      <SelectTrigger className="h-11 rounded-xl bg-white border-gray-200 font-bold text-xs focus:ring-purple-200 text-gray-500">
                        <SelectValue placeholder="Select Payment Plan" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-gray-150">
                        <SelectItem value="select-plan">Select Payment Plan</SelectItem>
                        <SelectItem value="20-80 Scheme">20-80 Scheme</SelectItem>
                        <SelectItem value="25-25-25-25">25-25-25-25</SelectItem>
                        <SelectItem value="10-90 Scheme">10-90 Scheme</SelectItem>
                        <SelectItem value="Construction Linked Plan (CLP)">Construction Linked Plan (CLP)</SelectItem>
                        <SelectItem value="Custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Predefined plans tables */}
                  {paymentPlan && paymentPlan !== 'Custom' && paymentPlan !== 'select-plan' && (
                    <div className="border border-[#E9DDF4] rounded-2xl overflow-hidden mt-4 animate-in fade-in duration-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                            <th className="p-4 w-24">SR. NO.</th>
                            <th className="p-4">MILESTONE / STAGE</th>
                            <th className="p-4 w-32 text-right">% OF TOTAL</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E9DDF4] bg-white">
                          {getPaymentPlanMilestones(paymentPlan).map((milestone) => (
                            <tr key={milestone.sr}>
                              <td className="p-4 text-xs font-bold text-gray-400">{milestone.sr}</td>
                              <td className="p-4 text-xs font-bold text-gray-700">{milestone.milestone}</td>
                              <td className="p-4 text-xs font-bold text-gray-700 text-right">{milestone.percentage}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Custom scheme table */}
                  {paymentPlan === 'Custom' && (
                    <div className="border border-[#E9DDF4] rounded-2xl overflow-hidden mt-4 animate-in fade-in duration-200">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                            <th className="p-4 w-24">SR. NO.</th>
                            <th className="p-4">MILESTONE / STAGE</th>
                            <th className="p-4 w-32 text-right">% OF TOTAL</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E9DDF4] bg-white">
                          {customRows.map((row, idx) => (
                            <tr key={idx}>
                              <td className="p-4 text-xs font-bold text-gray-400">{idx + 1}</td>
                              <td className="p-4">
                                <Input
                                  value={row.milestone}
                                  onChange={e => updateCustomRow(idx, 'milestone', e.target.value)}
                                  placeholder="Enter milestone"
                                  className="h-9 bg-slate-50/50 border-none font-bold text-xs focus-visible:ring-purple-100"
                                />
                              </td>
                              <td className="p-4">
                                <div className="relative w-24 ml-auto">
                                  <Input
                                    value={row.percentage}
                                    onChange={e => updateCustomRow(idx, 'percentage', e.target.value)}
                                    placeholder="%"
                                    type="number"
                                    className="h-9 pr-6 bg-slate-50/50 border-none font-bold text-xs text-right focus-visible:ring-purple-100"
                                  />
                                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-black text-gray-400">%</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="bg-[#F8F5FB] px-5 py-3 flex items-center justify-between border-t border-[#E9DDF4]">
                        <button
                          type="button"
                          onClick={() => setCustomRows(prev => [...prev, { milestone: '', percentage: '' }])}
                          className="text-[#1E75BB] hover:text-blue-700 text-xs font-black flex items-center gap-1 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Row
                        </button>
                        <span className="text-xs font-black text-[#4A1D59]">
                          Total: <span className={cn(totalCustomPercentage === 100 ? "text-green-600" : "text-orange-600")}>{totalCustomPercentage}%</span>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Plan success status alert banner */}
                  {paymentPlan && paymentPlan !== 'select-plan' && (
                    <div className="bg-[#E8F7F0] border border-[#C3F2D9] rounded-xl px-4 py-3 flex items-center gap-2 text-[#0A6C3F] font-bold text-xs mt-4 animate-in fade-in duration-200">
                      <div className="w-4 h-4 rounded-full bg-[#0A6C3F] flex items-center justify-center text-white text-[9px] font-black">✓</div>
                      <span>Payment Plan Selected: <span className="font-black">{paymentPlan}</span></span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Generate Button (Switches to Report/Preview View) */}
              <div className="pt-4 flex justify-center">
                <Button 
                  onClick={() => setIsGenerated(true)}
                  className="w-full h-14 rounded-2xl bg-[#593470] hover:bg-[#432356] text-white font-black text-sm uppercase tracking-widest transition-all active:scale-98 shadow-lg shadow-purple-100"
                >
                  Generate Cost Sheet
                </Button>
              </div>
            </div>
          ) : (
            /* VIEW 2: Premium Generated Cost Sheet Report (Image 2 style) */
            <>
              <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-white">
                
                {/* Cost Sheet Subtitle Bar */}
                <div className="flex items-center justify-between">
                  <div 
                    onClick={() => setIsHistoryOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#F6EEFD] border border-[#E9DDF4] rounded-full text-xs font-black text-[#4A1D59] cursor-pointer hover:bg-[#F2EAF7] transition-all"
                  >
                    <span>Cost Sheet 3 — Current</span>
                    <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                      Pending
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#4A1D59] ml-1" />
                  </div>
                  <div className="text-sm font-black text-[#4A1D59]">
                    Date: <span className="text-gray-500 font-bold">12-01-2026</span>
                  </div>
                </div>

              {/* Client & Project Specs Row */}
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Client Name *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{clientName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Project Name *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{projectName}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Configuration *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{configuration}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Floor *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{floor}</p>
                </div>
              </div>

              {/* Unit Specs Row */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Unit Number *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{unitNumber}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Rera Carpet Area *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{reraCarpetArea}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Rate per square foot (psf) *</p>
                  <p className="text-xs font-bold text-gray-700 bg-slate-50/50 p-2.5 rounded-xl border border-gray-50 mt-1">{ratePsf}</p>
                </div>
              </div>

              {/* SECTION: Sale Value */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-black text-[#4A1D59] uppercase tracking-wider">Sale Value *</h4>
                <div className="overflow-hidden rounded-2xl border border-gray-150">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                        <th className="p-4">DESCRIPTION</th>
                        <th className="p-4 text-right">AMOUNT (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9DDF4] bg-white text-xs font-bold text-gray-700">
                      <tr>
                        <td className="p-4">Agreement Value</td>
                        <td className="p-4 text-right">89,30,290</td>
                      </tr>
                      <tr>
                        <td className="p-4">GST Charges (1%)</td>
                        <td className="p-4 text-right">89,303</td>
                      </tr>
                      <tr>
                        <td className="p-4">Stamp Duty Charges (1%)</td>
                        <td className="p-4 text-right">89,303</td>
                      </tr>
                      <tr>
                        <td className="p-4">Metro Cess Charges (1%)</td>
                        <td className="p-4 text-right">89,303</td>
                      </tr>
                      <tr>
                        <td className="p-4">Registration Charges</td>
                        <td className="p-4 text-right">30,000</td>
                      </tr>
                      <tr className="bg-[#FFF9E7] font-black text-gray-900">
                        <td className="p-4 text-[#4A1D59]">TOTAL (A)</td>
                        <td className="p-4 text-right text-gray-900">92,28,199</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECTION: Other Charges */}
              <div className="overflow-hidden rounded-2xl border border-gray-150">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                      <th className="p-4 w-24">SR. NO.</th>
                      <th className="p-4">OTHER CHARGES</th>
                      <th className="p-4 text-right">AMOUNT (IN RS.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9DDF4] bg-white text-xs font-bold text-gray-700">
                    <tr>
                      <td className="p-4 text-gray-400">1</td>
                      <td className="p-4 leading-relaxed">
                        Possession Charges<br/>
                        <span className="text-gray-400">Maintenance Charges</span>
                      </td>
                      <td className="p-4 text-right">2,20,000</td>
                    </tr>
                    <tr className="bg-[#FFF9E7] font-black text-gray-900">
                      <td className="p-4"></td>
                      <td className="p-4 text-[#4A1D59]">TOTAL (B)</td>
                      <td className="p-4 text-right">2,20,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Yellow Banner: Grand Total */}
              <div className="bg-[#FFF9E7] border border-yellow-200 rounded-2xl px-5 py-4 flex items-center justify-between">
                <span className="text-xs font-black text-[#4A1D59] uppercase tracking-wider">GRAND TOTAL (A+B)</span>
                <span className="text-lg font-black text-gray-900">94,48,199/-</span>
              </div>

              {/* SECTION: Payment Structure */}
              <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm">
                <div className="bg-[#F8F5FB] px-5 py-3.5 border-b border-[#E9DDF4] text-center">
                  <span className="text-xs font-black text-[#4A1D59] uppercase tracking-widest">PAYMENT STRUCTURE</span>
                </div>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FBF2FF] text-[#4A1D59] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
                      <th className="p-4 w-24">SR. NO.</th>
                      <th className="p-4">MILESTONE / STAGE</th>
                      <th className="p-4 text-center">% OF TOTAL</th>
                      <th className="p-4 text-right">AMOUNT (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9DDF4] bg-white text-xs font-bold text-gray-700">
                    <tr>
                      <td className="p-4 text-gray-400">1</td>
                      <td className="p-4">On Booking</td>
                      <td className="p-4 text-center">20%</td>
                      <td className="p-4 text-right">₹18,89,640</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-gray-400">2</td>
                      <td className="p-4">On Possession</td>
                      <td className="p-4 text-center">80%</td>
                      <td className="p-4 text-right">₹75,58,559</td>
                    </tr>
                    <tr className="bg-[#FFF9E7] font-black text-gray-900">
                      <td className="p-4"></td>
                      <td className="p-4 text-[#4A1D59]">TOTAL</td>
                      <td className="p-4 text-center">100%</td>
                      <td className="p-4 text-right">₹94,48,199</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Red Expiry Note */}
              <p className="text-[10px] font-bold text-red-500 italic text-center">
                Note: This cost sheet will be valid for 7 days from the date of generation.
              </p>

                {/* Signature Blocks */}
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-[#4A1D59] uppercase tracking-wider text-center">Client Signature</p>
                    <div className="h-20 bg-slate-50/50 border border-dashed border-gray-300 rounded-2xl"></div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-[#4A1D59] uppercase tracking-wider text-center">SR. Manager Signature</p>
                    <div className="h-20 bg-slate-50/50 border border-dashed border-gray-300 rounded-2xl"></div>
                  </div>
                </div>
              </div>

              {/* Report Action Buttons (Sticky Footer) */}
              <div className="grid grid-cols-3 gap-4 px-8 py-5 border-t border-gray-100 bg-[#FAF9FC] shrink-0">
                <Button 
                  onClick={handleCloseDialog}
                  className="h-12 rounded-xl bg-[#2A1637] hover:bg-[#1D0F26] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
                >
                  <Check className="w-4 h-4" /> Send for Approval
                </Button>
                <Button 
                  onClick={handleCloseDialog}
                  className="h-12 rounded-xl bg-[#5C3471] hover:bg-[#4A295C] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
                >
                  <Printer className="w-4 h-4" /> Save and Print Cost Sheet
                </Button>
                
                <div className="relative">
                  <Button 
                    variant="outline"
                    onClick={() => setIsShareMenuOpen(!isShareMenuOpen)}
                    className="h-12 w-full rounded-xl border-[#5C3471] text-[#5C3471] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all bg-white"
                  >
                    <Share2 className="w-4 h-4" /> Share Cost Sheet
                  </Button>

                  {isShareMenuOpen && (
                    <div className="absolute bottom-full mb-3.5 right-0 w-[270px] bg-[#F7EDFF] border-2 border-[#5A2968] rounded-2xl p-1.5 shadow-xl z-50 animate-in fade-in-50 zoom-in-95">
                      {/* Option 1: Share with Receptionist */}
                      <button
                        type="button"
                        onClick={() => setIsShareMenuOpen(false)}
                        className="w-full flex items-center gap-3 py-3 px-3.5 hover:bg-[#EADBFF] rounded-xl transition-colors border-b border-[#E3D4EE] text-left"
                      >
                        <Share2 className="w-4 h-4 text-[#5A2968] shrink-0" />
                        <span className="font-extrabold text-[#5A2968] text-xs">Share with Receptionist</span>
                      </button>

                      {/* Option 2: Share on Email */}
                      <button
                        type="button"
                        onClick={() => setIsShareMenuOpen(false)}
                        className="w-full flex items-center gap-3 py-3 px-3.5 hover:bg-[#EADBFF] rounded-xl transition-colors border-b border-[#E3D4EE] text-left"
                      >
                        <Mail className="w-4 h-4 text-[#5A2968] shrink-0" />
                        <span className="font-extrabold text-[#5A2968] text-xs">Share on Email</span>
                      </button>

                      {/* Option 3: Share on WhatsApp */}
                      <button
                        type="button"
                        onClick={() => setIsShareMenuOpen(false)}
                        className="w-full flex items-center gap-3 py-3 px-3.5 hover:bg-[#EADBFF] rounded-xl transition-colors text-left"
                      >
                        <svg className="w-4 h-4 text-[#25D366] shrink-0 fill-current" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.205 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.301-1.141z"/>
                        </svg>
                        <span className="font-extrabold text-[#5A2968] text-xs">Share on WhatsApp</span>
                      </button>

                      {/* Bottom pointer arrow */}
                      <div className="absolute -bottom-2.5 right-12 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-[#5A2968]" />
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* VIEW 3: Sliding Cost Sheet History Sidebar (Sheet) */}
      <Sheet open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <SheetContent className="sm:max-w-[450px] w-full p-0 border-none bg-white overflow-hidden flex flex-col h-full shadow-2xl animate-in slide-in-from-right-5 duration-300">
          {/* Sidebar Header */}
          <div className="bg-[#412B63] px-6 py-5 flex items-center justify-between text-white shrink-0 relative">
            <span className="text-base font-black uppercase tracking-wider">Cost Sheet History</span>
            <button 
              onClick={() => setIsHistoryOpen(false)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Subheader info card */}
          <div className="bg-[#FAF3FB] px-6 py-4 border-b border-[#E9DDF4] shrink-0">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Cost Sheet For</p>
            <p className="text-base font-black text-[#371D45] mt-0.5">{clientName}</p>
            <p className="text-[11px] font-semibold text-gray-400 mt-0.5">
              {projectName} · Unit {unitNumber} · {configuration} · {floor} Floor
            </p>
          </div>

          {/* History Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-white">
            {/* Version 1 (Approved) */}
            <div className="border border-gray-100 rounded-2xl p-4 space-y-3 relative hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#371D45]">Cost Sheet - v.1</span>
                <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
                  Approved
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-gray-500 font-semibold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>28-12-2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-gray-400" />
                  <span>Discount: <span className="font-bold text-gray-700">0%</span></span>
                </div>
                <p className="text-[11px] font-medium text-gray-400">
                  Sale Value: <span className="font-bold text-gray-700">₹ 1,39,90,000</span>
                </p>
                <p className="text-[11px] font-bold text-purple-400/90 italic mt-1">
                  Offer Applied: Monsoon Offer
                </p>
              </div>
            </div>

            {/* Version 2 (Approved) */}
            <div className="border border-gray-100 rounded-2xl p-4 space-y-3 relative hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#371D45]">Cost Sheet - v.2</span>
                <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
                  Approved
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-gray-500 font-semibold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>05-01-2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-gray-400" />
                  <span>Discount: <span className="font-bold text-gray-700">2% (₹ 2,69,000)</span></span>
                </div>
                <p className="text-[11px] font-medium text-gray-400">
                  Sale Value: <span className="font-bold text-gray-700">₹ 1,37,21,000</span>
                </p>
                <p className="text-[11px] font-bold text-purple-400/90 italic mt-1">
                  Offer Applied: Monsoon Offer
                </p>
              </div>
            </div>

            {/* Version 3 (Pending - Highlighted) */}
            <div className="border-l-4 border-[#5C3471] bg-[#FAF3FB] border-t border-r border-b border-purple-100/60 rounded-r-2xl p-4 space-y-3 relative shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-[#371D45]">Cost Sheet v.3 — Current</span>
                <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] px-3 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
                  Pending
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-gray-500 font-semibold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>12-01-2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-gray-400" />
                  <span>Discount: <span className="font-bold text-gray-700">3.5% (₹ 4,70,750)</span></span>
                </div>
                <p className="text-[11px] font-medium text-gray-400">
                  Sale Value: <span className="font-bold text-gray-700">₹ 1,34,50,000</span>
                </p>
                <p className="text-[11px] font-bold text-purple-400/90 italic mt-1">
                  Offer Applied: Monsoon Offer
                </p>
              </div>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="p-4 border-t border-gray-100 bg-[#FAF9FC] shrink-0">
            <Button 
              onClick={() => {
                setIsHistoryOpen(false);
                setIsGenerated(false);
              }}
              className="w-full h-12 rounded-xl bg-[#5C3471] hover:bg-[#4A295C] text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all duration-150 active:scale-98"
            >
              <Plus className="w-4 h-4" /> Create New Version
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Modal 2: Agreement Value Dialog */}
      <Dialog open={isAgreementOpen} onOpenChange={setIsAgreementOpen}>
        <DialogContent className="max-w-[480px] p-8 border-none bg-white shadow-2xl rounded-[32px] overflow-hidden">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsAgreementOpen(false)} 
                className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-[#4A1D59] hover:bg-slate-100 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <DialogTitle className="text-xl font-black text-[#371D45] tracking-tight">
                Agreement Value
              </DialogTitle>
            </div>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#4A1D59]">Base Ag. Value <span className="text-red-500">*</span></Label>
                <Input 
                  value={baseAgValue}
                  onChange={(e) => setBaseAgValue(e.target.value)}
                  placeholder="eg.15956500" 
                  className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold placeholder:text-gray-300 focus-visible:ring-purple-200" 
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#4A1D59]">Ag. with Car <span className="text-red-500">*</span></Label>
                <Input 
                  value={agWithCar}
                  onChange={(e) => setAgWithCar(e.target.value)}
                  placeholder="eg.15956500" 
                  className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold placeholder:text-gray-300 focus-visible:ring-purple-200" 
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#4A1D59]">Parking Type <span className="text-red-500">*</span></Label>
                <Select value={parkingType} onValueChange={setParkingType}>
                  <SelectTrigger className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold text-xs focus:ring-purple-200 text-gray-500">
                    <SelectValue placeholder="Select Parking" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-gray-150">
                    <SelectItem value="select-parking">Select Parking</SelectItem>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="Regular">Regular</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#4A1D59]">Show Parking With Cost Sheet <span className="text-red-500">*</span></Label>
                <Input 
                  value={showParkingCostSheet}
                  onChange={(e) => setShowParkingCostSheet(e.target.value)}
                  className="h-11 rounded-xl bg-slate-50/50 border-gray-100 font-bold focus-visible:ring-purple-200" 
                />
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <Button 
                onClick={() => setIsAgreementOpen(false)}
                className="w-full h-12 rounded-2xl bg-[#593470] hover:bg-[#432356] text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-purple-100 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> Save and Close
              </Button>
            </div>
          </div>
          <DialogDescription className="sr-only">Set agreement value and choose parking options</DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CostSheetForm;
