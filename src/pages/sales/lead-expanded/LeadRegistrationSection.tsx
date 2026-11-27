/**
 * @file LeadRegistrationSection.tsx
 * @description Registration pipeline section covering overview, KYC, stages 1–4,
 * final registration, timeline, readiness, and stage-lock confirmation modal.
 */
import React from 'react';
import {
  Landmark,
  FileText,
  ChevronUp,
  ChevronDown,
  Check,
  Clock,
  X,
  Lock,
  CheckCircle2,
  Upload,
  AlertCircle,
  RotateCcw,
  Calendar,
  MapPin,
  Download,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FieldGroup } from './LeadExpandedPrimitives';

export interface LeadRegistrationSectionProps {
  regOpenSections: Record<string, boolean>;
  onToggleSection: (key: string) => void;
  stage1Completed: boolean;
  onStage1CompletedChange: (val: boolean) => void;
  stage1Locked: boolean;
  stage2Completed: boolean;
  onStage2CompletedChange: (val: boolean) => void;
  stage2Locked: boolean;
  stage3Completed: boolean;
  onStage3CompletedChange: (val: boolean) => void;
  stage3Locked: boolean;
  stage4Completed: boolean;
  onStage4CompletedChange: (val: boolean) => void;
  stage4Locked: boolean;
  lockingStageKey: string | null;
  onRequestLockStage: (stageKey: string | null) => void;
  onConfirmLockStage: () => void;
  readingMode: 'Physical' | 'Online Meeting' | 'Video Call';
  onReadingModeChange: (mode: 'Physical' | 'Online Meeting' | 'Video Call') => void;
  customerSigningMode: 'Physical' | 'Digital';
  onCustomerSigningModeChange: (mode: 'Physical' | 'Digital') => void;
  showReschedule: boolean;
  onToggleReschedule: () => void;
}

const KYC_DOCUMENTS = [
  { name: 'PAN Card', uploaded: true, status: 'Verified', date: '05-Oct-2024' },
  { name: 'Aadhaar Card', uploaded: true, status: 'Verified', date: '05-Oct-2024' },
  { name: 'Passport Photo', uploaded: true, status: 'Verified', date: '06-Oct-2024' },
  { name: 'Address Proof', uploaded: false, status: 'Pending', date: '—' },
  { name: 'Income Proof', uploaded: true, status: 'Verified', date: '07-Oct-2024' },
  { name: 'Bank Statement', uploaded: true, status: 'Rejected', date: '07-Oct-2024' },
  { name: 'Additional Documents', uploaded: false, status: 'Pending', date: '—' },
] as const;

const STAGE1_CHECKLIST = [
  { label: 'Agreement Draft Generated', checked: true },
  { label: 'Customer Documents Collected', checked: true },
  { label: 'KYC Verified', checked: false },
  { label: 'Legal Verification Completed', checked: false },
  { label: 'Payment Verification Completed', checked: true },
  { label: 'Stamp Duty Assessment Completed', checked: false },
] as const;

const STAGE2_LEFT_CHECKLIST = [
  { label: 'Agreement Explained', checked: true },
  { label: 'Possession Terms Explained', checked: false },
  { label: 'Customer Queries Addressed', checked: false },
] as const;

const STAGE2_RIGHT_CHECKLIST = [
  { label: 'Payment Terms Explained', checked: true },
  { label: 'Legal Clauses Reviewed', checked: false },
  { label: 'Customer Approval Received', checked: false },
] as const;

const TIMELINE_EVENTS = [
  { title: 'KYC Submitted', date: '15-Sep-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'KYC Approved', date: '18-Sep-2024', status: 'Completed', icon: ShieldCheck, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Documents Collected', date: '22-Sep-2024', status: 'Completed', icon: FileCheck, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Reading Completed', date: '25-Sep-2024', status: 'Completed', icon: FileText, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Customer Signed', date: '28-Sep-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Developer Signed', date: '01-Oct-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Registration Scheduled', date: '05-Oct-2024', status: 'In Progress', icon: Clock, iconColor: 'text-blue-600 bg-blue-50' },
  { title: 'Registration Completed', date: 'Pending', status: 'Pending', icon: Clock, iconColor: 'text-gray-400 bg-gray-50' },
] as const;

/** Shared read-only view displayed when a registration stage is locked. */
const LockedStageView: React.FC = () => (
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
          <p className="text-xs font-black text-[#371D45]">
            Stage locked by <span className="text-[#4A1D59]">@rajesh.kumar</span>
          </p>
          <p className="text-[11px] font-bold text-gray-500">Rajesh Kumar · Sales Manager</p>
          <p className="text-[10px] text-gray-400 font-bold">10 Jul 2026, 01:16 pm</p>
        </div>
      </div>
      <span className="self-start sm:self-center px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-emerald-200">
        Authorized
      </span>
    </div>
  </div>
);

/** Full Registration workflow section with collapsible stage accordions and lock modal. */
export const LeadRegistrationSection: React.FC<LeadRegistrationSectionProps> = ({
  regOpenSections,
  onToggleSection,
  stage1Completed,
  onStage1CompletedChange,
  stage1Locked,
  stage2Completed,
  onStage2CompletedChange,
  stage2Locked,
  stage3Completed,
  onStage3CompletedChange,
  stage3Locked,
  stage4Completed,
  onStage4CompletedChange,
  stage4Locked,
  lockingStageKey,
  onRequestLockStage,
  onConfirmLockStage,
  readingMode,
  onReadingModeChange,
  customerSigningMode,
  onCustomerSigningModeChange,
  showReschedule,
  onToggleReschedule,
}) => (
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
        <Button
          variant="outline"
          size="sm"
          className="border-[#4A1D59] text-[#4A1D59] font-bold text-xs rounded-xl hover:bg-purple-50"
        >
          <FileText className="w-3.5 h-3.5 mr-1.5" />
          Update Registration
        </Button>
        <button
          type="button"
          onClick={() => onToggleSection('all')}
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
        onClick={() => onToggleSection('overview')}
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
        onClick={() => onToggleSection('kyc')}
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
                {KYC_DOCUMENTS.map((row) => (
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
              <span className="px-3 py-0.5 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">Pending</span>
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
        onClick={() => onToggleSection('stage1')}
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
            <LockedStageView />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Checklist */}
                <div className="space-y-2.5">
                  {STAGE1_CHECKLIST.map((item, i) => (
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
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-4 flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" /> Upload Files
                    </Button>
                  </div>
                </div>
              </div>
              {/* Remarks */}
              <div className="space-y-1">
                <label className="text-xs font-black text-[#371D45]">Remarks</label>
                <textarea
                  rows={3}
                  className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                  placeholder="Enter stage remarks..."
                />
              </div>
              {/* Controls */}
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={stage1Completed}
                    onChange={(e) => onStage1CompletedChange(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer"
                  />
                  <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                </label>
                <Button
                  size="sm"
                  disabled={!stage1Completed}
                  onClick={() => onRequestLockStage('stage1')}
                  className={cn(
                    'h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all',
                    stage1Completed ? 'bg-[#4A1D59] hover:bg-[#371D45]' : 'bg-[#4A1D59]/40 cursor-not-allowed'
                  )}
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
        onClick={() => onToggleSection('stage2')}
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
            <LockedStageView />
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
                  {(['Physical', 'Online Meeting', 'Video Call'] as const).map((m) => (
                    <label key={m} className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#371D45]">
                      <input
                        type="radio"
                        name="readingMode"
                        checked={readingMode === m}
                        onChange={() => onReadingModeChange(m)}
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
                  {STAGE2_LEFT_CHECKLIST.map((item, i) => (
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
                  {STAGE2_RIGHT_CHECKLIST.map((item, i) => (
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
                  <input
                    type="checkbox"
                    checked={stage2Completed}
                    onChange={(e) => onStage2CompletedChange(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer"
                  />
                  <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                </label>
                <Button
                  size="sm"
                  disabled={!stage2Completed}
                  onClick={() => onRequestLockStage('stage2')}
                  className={cn(
                    'h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all',
                    stage2Completed ? 'bg-[#4A1D59] hover:bg-[#371D45]' : 'bg-[#4A1D59]/40 cursor-not-allowed'
                  )}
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
        onClick={() => onToggleSection('stage3')}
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
            <LockedStageView />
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
                      {(['Physical', 'Digital'] as const).map((sm) => (
                        <label key={sm} className="flex items-center gap-1.5 cursor-pointer text-xs font-bold text-[#371D45]">
                          <input
                            type="radio"
                            name="customerSigningMode"
                            checked={customerSigningMode === sm}
                            onChange={() => onCustomerSigningModeChange(sm)}
                            className="accent-[#4A1D59] cursor-pointer"
                          />
                          <span>{sm}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">
                      Upload Signed Agreement
                    </label>
                    <div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
                      >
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
                    <label className="text-[10px] font-black text-[#371D45]/60 uppercase tracking-widest">
                      Upload Executed Agreement
                    </label>
                    <div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
                      >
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
                  <input
                    type="checkbox"
                    checked={stage3Completed}
                    onChange={(e) => onStage3CompletedChange(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer"
                  />
                  <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                </label>
                <Button
                  size="sm"
                  disabled={!stage3Completed}
                  onClick={() => onRequestLockStage('stage3')}
                  className={cn(
                    'h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all',
                    stage3Completed ? 'bg-[#4A1D59] hover:bg-[#371D45]' : 'bg-[#4A1D59]/40 cursor-not-allowed'
                  )}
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
        onClick={() => onToggleSection('stage4')}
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
            <LockedStageView />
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
                  <span className="inline-block px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
                    Confirmed
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-50 pt-3">
                <div className="space-y-1">
                  <label className="text-xs font-black text-[#371D45]">Date</label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="15-Dec-2024"
                      className="w-full h-10 bg-[#F9FAFB] border border-gray-200 rounded-xl pl-9 pr-3 text-xs font-bold text-[#371D45] focus:outline-none focus:ring-2 focus:ring-purple-200"
                    />
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-[#371D45]">Location</label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="Sub-Registrar Office, Whitefield"
                      className="w-full h-10 bg-[#F9FAFB] border border-gray-200 rounded-xl pl-9 pr-3 text-xs font-bold text-[#371D45] focus:outline-none focus:ring-2 focus:ring-purple-200"
                    />
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-[#371D45]">Meeting Notes</label>
                <textarea
                  rows={3}
                  className="w-full bg-[#F9FAFB] border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-bold text-[#371D45] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
                  placeholder="Enter meeting notes..."
                />
              </div>

              <div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onToggleReschedule}
                  className="h-8 text-xs font-bold border-gray-200 text-gray-700 rounded-xl px-4 flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reschedule Appointment
                </Button>
              </div>

              {showReschedule && (
                <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-4 space-y-3 animate-in fade-in duration-150">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-[#371D45]">Reason for Rescheduling</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-400 resize-none"
                      placeholder="Enter reason..."
                    />
                  </div>
                  <FieldGroup label="New Date" value="—" />
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={stage4Completed}
                    onChange={(e) => onStage4CompletedChange(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 accent-[#4A1D59] cursor-pointer"
                  />
                  <span className="text-xs font-bold text-[#4A1D59]">Mark Stage Complete</span>
                </label>
                <Button
                  size="sm"
                  disabled={!stage4Completed}
                  onClick={() => onRequestLockStage('stage4')}
                  className={cn(
                    'h-9 text-xs font-bold text-white rounded-xl px-5 flex items-center gap-2 transition-all',
                    stage4Completed ? 'bg-[#4A1D59] hover:bg-[#371D45]' : 'bg-[#4A1D59]/40 cursor-not-allowed'
                  )}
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
        onClick={() => onToggleSection('final')}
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
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload Agreement
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 rounded-xl px-3 flex items-center gap-1.5"
                >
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
                {['KYC Complete', 'Reading Complete', 'Developer Signed', 'Registration Number Generated'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-bold text-[#371D45]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5">
                {['Document Collection Complete', 'Customer Signed', 'Registration Meeting Completed'].map((item, idx) => (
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
        onClick={() => onToggleSection('timeline')}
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
            {TIMELINE_EVENTS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="relative flex items-start gap-4">
                  <div className={cn('absolute -left-6 top-0.5 p-1 rounded-full border border-purple-100 z-10', item.iconColor)}>
                    <IconComp className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <div>
                      <p className="font-extrabold text-[#371D45]">{item.title}</p>
                      <p className="text-[10px] text-gray-400 font-bold">{item.date}</p>
                    </div>
                    <span
                      className={cn(
                        'self-start sm:self-center px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 sm:mt-0',
                        item.status === 'Completed' && 'bg-emerald-100 text-emerald-800',
                        item.status === 'In Progress' && 'bg-blue-100 text-blue-800',
                        item.status === 'Pending' && 'bg-gray-100 text-gray-600'
                      )}
                    >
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
        onClick={() => onToggleSection('readiness')}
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
              onClick={() => onRequestLockStage(null)}
              className="flex-1 h-11 border-gray-200 text-[#371D45] font-bold text-sm rounded-2xl hover:bg-gray-50"
            >
              No, Go Back
            </Button>
            <Button
              onClick={onConfirmLockStage}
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
);
