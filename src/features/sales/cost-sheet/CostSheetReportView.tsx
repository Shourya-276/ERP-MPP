import React from 'react';
import {
  ChevronDown,
  Check,
  Share2,
  Printer,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CostSheetReportViewProps {
  onOpenHistory: () => void;
  clientName: string;
  projectName: string;
  configuration: string;
  floor: string;
  unitNumber: string;
  reraCarpetArea: string;
  ratePsf: string;
  onCloseDialog: () => void;
  isShareMenuOpen: boolean;
  onToggleShareMenu: () => void;
  onCloseShareMenu: () => void;
}

/** Generated Cost Sheet report view (View 2) with sticky action footer. */
export const CostSheetReportView: React.FC<CostSheetReportViewProps> = ({
  onOpenHistory,
  clientName,
  projectName,
  configuration,
  floor,
  unitNumber,
  reraCarpetArea,
  ratePsf,
  onCloseDialog,
  isShareMenuOpen,
  onToggleShareMenu,
  onCloseShareMenu,
}) => (
  <>
    <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-white">
      {/* Cost Sheet Subtitle Bar */}
      <div className="flex items-center justify-between">
        <div
          onClick={onOpenHistory}
          className="flex items-center gap-2 px-4 py-2 bg-[#F6EEFD] border border-[#E9DDF4] rounded-full text-xs font-black text-[#60337C] cursor-pointer hover:bg-[#F2EAF7] transition-all"
        >
          <span>Cost Sheet 3 — Current</span>
          <span className="bg-[#FFF6D8] border border-[#FFE7A5] text-[#C45E12] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
            Pending
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#60337C] ml-1" />
        </div>
        <div className="text-sm font-black text-[#60337C]">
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
        <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">Sale Value *</h4>
        <div className="overflow-hidden rounded-2xl border border-gray-150">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBF2FF] text-[#60337C] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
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
                <td className="p-4 text-[#60337C]">TOTAL (A)</td>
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
            <tr className="bg-[#FBF2FF] text-[#60337C] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
              <th className="p-4 w-24">SR. NO.</th>
              <th className="p-4">OTHER CHARGES</th>
              <th className="p-4 text-right">AMOUNT (IN RS.)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9DDF4] bg-white text-xs font-bold text-gray-700">
            <tr>
              <td className="p-4 text-gray-400">1</td>
              <td className="p-4 leading-relaxed">
                Possession Charges<br />
                <span className="text-gray-400">Maintenance Charges</span>
              </td>
              <td className="p-4 text-right">2,20,000</td>
            </tr>
            <tr className="bg-[#FFF9E7] font-black text-gray-900">
              <td className="p-4"></td>
              <td className="p-4 text-[#60337C]">TOTAL (B)</td>
              <td className="p-4 text-right">2,20,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Yellow Banner: Grand Total */}
      <div className="bg-[#FFF9E7] border border-yellow-200 rounded-2xl px-5 py-4 flex items-center justify-between">
        <span className="text-xs font-black text-[#60337C] uppercase tracking-wider">GRAND TOTAL (A+B)</span>
        <span className="text-lg font-black text-gray-900">94,48,199/-</span>
      </div>

      {/* SECTION: Payment Structure */}
      <div className="border border-[#E9DDF4] rounded-[20px] overflow-hidden bg-white shadow-sm">
        <div className="bg-[#F8F5FB] px-5 py-3.5 border-b border-[#E9DDF4] text-center">
          <span className="text-xs font-black text-[#60337C] uppercase tracking-widest">PAYMENT STRUCTURE</span>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FBF2FF] text-[#60337C] text-[10px] font-black uppercase tracking-wider border-b border-[#E9DDF4]">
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
              <td className="p-4 text-[#60337C]">TOTAL</td>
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
          <p className="text-[10px] font-black text-[#60337C] uppercase tracking-wider text-center">Client Signature</p>
          <div className="h-20 bg-slate-50/50 border border-dashed border-gray-300 rounded-2xl"></div>
        </div>
        <div className="space-y-2">
          <p className="text-[10px] font-black text-[#60337C] uppercase tracking-wider text-center">SR. Manager Signature</p>
          <div className="h-20 bg-slate-50/50 border border-dashed border-gray-300 rounded-2xl"></div>
        </div>
      </div>
    </div>

    {/* Report Action Buttons (Sticky Footer) */}
    <div className="grid grid-cols-3 gap-4 px-8 py-5 border-t border-gray-100 bg-[#FAF9FC] shrink-0">
      <Button
        onClick={onCloseDialog}
        className="h-12 rounded-xl bg-[#2A1637] hover:bg-[#1D0F26] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
      >
        <Check className="w-4 h-4" /> Send for Approval
      </Button>
      <Button
        onClick={onCloseDialog}
        className="h-12 rounded-xl bg-[#5C3471] hover:bg-[#4A295C] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
      >
        <Printer className="w-4 h-4" /> Save and Print Cost Sheet
      </Button>

      <div className="relative">
        <Button
          variant="outline"
          onClick={onToggleShareMenu}
          className="h-12 w-full rounded-xl border-[#5C3471] text-[#5C3471] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all bg-white"
        >
          <Share2 className="w-4 h-4" /> Share Cost Sheet
        </Button>

        {isShareMenuOpen && (
          <div className="absolute bottom-full mb-3.5 right-0 w-[270px] bg-[#F7EDFF] border-2 border-[#5A2968] rounded-2xl p-1.5 shadow-xl z-50 animate-in fade-in-50 zoom-in-95">
            {/* Option 1: Share with Receptionist */}
            <button
              type="button"
              onClick={onCloseShareMenu}
              className="w-full flex items-center gap-3 py-3 px-3.5 hover:bg-[#EADBFF] rounded-xl transition-colors border-b border-[#E3D4EE] text-left"
            >
              <Share2 className="w-4 h-4 text-[#5A2968] shrink-0" />
              <span className="font-extrabold text-[#5A2968] text-xs">Share with Receptionist</span>
            </button>

            {/* Option 2: Share on Email */}
            <button
              type="button"
              onClick={onCloseShareMenu}
              className="w-full flex items-center gap-3 py-3 px-3.5 hover:bg-[#EADBFF] rounded-xl transition-colors border-b border-[#E3D4EE] text-left"
            >
              <Mail className="w-4 h-4 text-[#5A2968] shrink-0" />
              <span className="font-extrabold text-[#5A2968] text-xs">Share on Email</span>
            </button>

            {/* Option 3: Share on WhatsApp */}
            <button
              type="button"
              onClick={onCloseShareMenu}
              className="w-full flex items-center gap-3 py-3 px-3.5 hover:bg-[#EADBFF] rounded-xl transition-colors text-left"
            >
              <svg className="w-4 h-4 text-[#25D366] shrink-0 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.205 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.301-1.141z" />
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
);
