/**
 * @file LeadRegistrationSection.tsx
 * @description Registration pipeline section covering overview, KYC, stages 1–4,
 * final registration, timeline, readiness, and stage-lock confirmation modal.
 */
import React from 'react';
import { Landmark, FileText, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FieldGroup } from './LeadExpandedPrimitives';
import { LockStageModal } from '@/features/sales/lead-expanded/registration/RegistrationShared';
import { RegistrationOverviewCard } from '@/features/sales/lead-expanded/registration/RegistrationOverviewCard';
import { RegistrationKycCard } from '@/features/sales/lead-expanded/registration/RegistrationKycCard';
import { RegistrationStage1Card } from '@/features/sales/lead-expanded/registration/RegistrationStage1Card';
import { RegistrationStage2Card } from '@/features/sales/lead-expanded/registration/RegistrationStage2Card';
import { RegistrationStage3Card } from '@/features/sales/lead-expanded/registration/RegistrationStage3Card';
import { RegistrationStage4Card } from '@/features/sales/lead-expanded/registration/RegistrationStage4Card';
import { RegistrationFinalCard } from '@/features/sales/lead-expanded/registration/RegistrationFinalCard';
import { RegistrationTimelineCard } from '@/features/sales/lead-expanded/registration/RegistrationTimelineCard';
import { RegistrationReadinessCard } from '@/features/sales/lead-expanded/registration/RegistrationReadinessCard';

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
        <Landmark className="w-5 h-5 text-[#60337C]" />
        <h3 className="text-base font-black text-[#60337C]">Registration</h3>
      </div>
      <div className="flex items-center gap-3">
        <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 font-extrabold text-xs rounded-full">
          Registration In Progress
        </span>
        <Button
          variant="outline"
          size="sm"
          className="border-[#60337C] text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50"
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
        <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">Registration Status</p>
        <span className="inline-block px-2.5 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs font-bold border border-amber-200">
          Registration In Progress
        </span>
      </div>
    </div>

    {/* Section 1: Registration Overview */}
    <RegistrationOverviewCard
      isOpen={Boolean(regOpenSections.overview)}
      onToggle={() => onToggleSection('overview')}
    />

    {/* Section 2: KYC Collection Status */}
    <RegistrationKycCard
      isOpen={Boolean(regOpenSections.kyc)}
      onToggle={() => onToggleSection('kyc')}
    />

    {/* Section 3: Stage 1 — Document Collection */}
    <RegistrationStage1Card
      isOpen={Boolean(regOpenSections.stage1)}
      isLocked={stage1Locked}
      isCompleted={stage1Completed}
      onToggle={() => onToggleSection('stage1')}
      onCompletedChange={onStage1CompletedChange}
      onRequestLock={() => onRequestLockStage('stage1')}
    />

    {/* Section 4: Stage 2 — Document Reading */}
    <RegistrationStage2Card
      isOpen={Boolean(regOpenSections.stage2)}
      isLocked={stage2Locked}
      isCompleted={stage2Completed}
      readingMode={readingMode}
      onToggle={() => onToggleSection('stage2')}
      onReadingModeChange={onReadingModeChange}
      onCompletedChange={onStage2CompletedChange}
      onRequestLock={() => onRequestLockStage('stage2')}
    />

    {/* Section 5: Stage 3 — Document Signing */}
    <RegistrationStage3Card
      isOpen={Boolean(regOpenSections.stage3)}
      isLocked={stage3Locked}
      isCompleted={stage3Completed}
      customerSigningMode={customerSigningMode}
      onToggle={() => onToggleSection('stage3')}
      onCustomerSigningModeChange={onCustomerSigningModeChange}
      onCompletedChange={onStage3CompletedChange}
      onRequestLock={() => onRequestLockStage('stage3')}
    />

    {/* Section 6: Stage 4 — Registration Meeting */}
    <RegistrationStage4Card
      isOpen={Boolean(regOpenSections.stage4)}
      isLocked={stage4Locked}
      isCompleted={stage4Completed}
      showReschedule={showReschedule}
      onToggle={() => onToggleSection('stage4')}
      onToggleReschedule={onToggleReschedule}
      onCompletedChange={onStage4CompletedChange}
      onRequestLock={() => onRequestLockStage('stage4')}
    />

    {/* Section 7: Final Registration */}
    <RegistrationFinalCard
      isOpen={Boolean(regOpenSections.final)}
      onToggle={() => onToggleSection('final')}
    />

    {/* Section 8: Registration Timeline */}
    <RegistrationTimelineCard
      isOpen={Boolean(regOpenSections.timeline)}
      onToggle={() => onToggleSection('timeline')}
    />

    {/* Section 9: Registration Readiness */}
    <RegistrationReadinessCard
      isOpen={Boolean(regOpenSections.readiness)}
      onToggle={() => onToggleSection('readiness')}
    />

    {/* Lock Stage Confirmation Modal */}
    {lockingStageKey && (
      <LockStageModal
        onCancel={() => onRequestLockStage(null)}
        onConfirm={onConfirmLockStage}
      />
    )}

    {/* Sticky Footer Bar */}
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-purple-100 p-3.5 z-40 flex flex-wrap items-center justify-between gap-3 shadow-lg px-6 md:px-12">
      <Button variant="ghost" size="sm" className="text-xs font-bold text-gray-600 hover:bg-gray-100">
        Cancel
      </Button>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" className="border-purple-200 text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50">
          Generate Registration Pack
        </Button>
        <Button variant="outline" size="sm" className="border-purple-200 text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50">
          Download Documents
        </Button>
        <Button variant="outline" size="sm" className="border-purple-200 text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50">
          Schedule Registration
        </Button>
        <Button variant="outline" size="sm" className="border-purple-200 text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50">
          Move To Next Stage
        </Button>
        <Button size="sm" className="bg-[#60337C] hover:bg-[#60337C] text-white font-black text-xs rounded-xl px-5">
          Save Changes
        </Button>
      </div>
    </div>
  </div>
);
