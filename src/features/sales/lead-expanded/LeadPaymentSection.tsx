/**
 * @file LeadPaymentSection.tsx
 * @description Payment overview section including installment schedule, inline update drawer,
 * GST tracking, statutory payments, summary metrics, and registration eligibility.
 */
import React from 'react';
import { CreditCard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FieldGroup } from './LeadExpandedPrimitives';
import { type InstallmentItem } from './leadExpandedConfig';
import { PaymentPlanCard } from '@/features/sales/lead-expanded/payment/PaymentPlanCard';
import { InstallmentScheduleSection } from '@/features/sales/lead-expanded/payment/InstallmentScheduleSection';
import { GstTrackingSection } from '@/features/sales/lead-expanded/payment/GstTrackingSection';
import { StatutoryPaymentsSection } from '@/features/sales/lead-expanded/payment/StatutoryPaymentsSection';
import { PaymentSummaryCard } from '@/features/sales/lead-expanded/payment/PaymentSummaryCard';
import { RegistrationEligibilityCard } from '@/features/sales/lead-expanded/payment/RegistrationEligibilityCard';

export interface LeadPaymentSectionProps {
  installments: InstallmentItem[];
  expandedInstallment: number | null;
  onOpenInstallment: (num: number) => void;
  onCloseInstallment: () => void;
  onSaveChanges: (installment: InstallmentItem) => void;
  paymentMode: string;
  onPaymentModeChange: (value: string) => void;
  amountReceived: string;
  onAmountReceivedChange: (value: string) => void;
  chequeNumber: string;
  onChequeNumberChange: (value: string) => void;
  chequeDate: string;
  onChequeDateChange: (value: string) => void;
  chequeBankName: string;
  onChequeBankNameChange: (value: string) => void;
  depositDate: string;
  onDepositDateChange: (value: string) => void;
  chequeImageFile: File | null;
  onChequeImageFileChange: (file: File | null) => void;
  depositSlipFile: File | null;
  onDepositSlipFileChange: (file: File | null) => void;
  utrNumber: string;
  onUtrNumberChange: (value: string) => void;
  transferDate: string;
  onTransferDateChange: (value: string) => void;
  rtgsBankName: string;
  onRtgsBankNameChange: (value: string) => void;
  receiptFile: File | null;
  onReceiptFileChange: (file: File | null) => void;
  paymentDate: string;
  onPaymentDateChange: (value: string) => void;
  cashRemarks: string;
  onCashRemarksChange: (value: string) => void;
  paymentDelayed: boolean;
  onPaymentDelayedChange: (delayed: boolean) => void;
  delayType: string;
  onDelayTypeChange: (value: string) => void;
  delayDuration: string;
  onDelayDurationChange: (value: string) => void;
  customDelayDate: string;
  onCustomDelayDateChange: (value: string) => void;
  delayRemarks: string;
  onDelayRemarksChange: (value: string) => void;
}

/** Payment pipeline tab section with inline installment update form and statutory breakdowns. */
export const LeadPaymentSection: React.FC<LeadPaymentSectionProps> = ({
  installments,
  expandedInstallment,
  onOpenInstallment,
  onCloseInstallment,
  onSaveChanges,
  paymentMode,
  onPaymentModeChange,
  amountReceived,
  onAmountReceivedChange,
  chequeNumber,
  onChequeNumberChange,
  chequeDate,
  onChequeDateChange,
  chequeBankName,
  onChequeBankNameChange,
  depositDate,
  onDepositDateChange,
  chequeImageFile,
  onChequeImageFileChange,
  depositSlipFile,
  onDepositSlipFileChange,
  utrNumber,
  onUtrNumberChange,
  transferDate,
  onTransferDateChange,
  rtgsBankName,
  onRtgsBankNameChange,
  receiptFile,
  onReceiptFileChange,
  paymentDate,
  onPaymentDateChange,
  cashRemarks,
  onCashRemarksChange,
  paymentDelayed,
  onPaymentDelayedChange,
  delayType,
  onDelayTypeChange,
  delayDuration,
  onDelayDurationChange,
  customDelayDate,
  onCustomDelayDateChange,
  delayRemarks,
  onDelayRemarksChange,
}) => (
  <div className="space-y-6 animate-in fade-in duration-200">
    {/* Header */}
    <div className="flex items-center justify-between border-b border-purple-50 pb-4">
      <div className="flex items-center gap-3">
        <CreditCard className="w-5 h-5 text-[#60337C]" />
        <h3 className="text-base font-black text-[#60337C]">Payment</h3>
      </div>
      <div className="flex items-center gap-3">
        <Badge className="bg-amber-100 text-amber-700 font-bold text-xs px-3 py-0.5 rounded-full border-none">
          Pending
        </Badge>
        <Button size="sm" className="bg-[#60337C] hover:bg-[#60337C] text-white font-bold text-xs rounded-xl px-4">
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
    <PaymentPlanCard />

    {/* Installment Schedule Table */}
    <InstallmentScheduleSection
      installments={installments}
      expandedInstallment={expandedInstallment}
      onOpenInstallment={onOpenInstallment}
      onCloseInstallment={onCloseInstallment}
      onSaveChanges={onSaveChanges}
      paymentMode={paymentMode}
      onPaymentModeChange={onPaymentModeChange}
      amountReceived={amountReceived}
      onAmountReceivedChange={onAmountReceivedChange}
      chequeNumber={chequeNumber}
      onChequeNumberChange={onChequeNumberChange}
      chequeDate={chequeDate}
      onChequeDateChange={onChequeDateChange}
      chequeBankName={chequeBankName}
      onChequeBankNameChange={onChequeBankNameChange}
      depositDate={depositDate}
      onDepositDateChange={onDepositDateChange}
      chequeImageFile={chequeImageFile}
      onChequeImageFileChange={onChequeImageFileChange}
      depositSlipFile={depositSlipFile}
      onDepositSlipFileChange={onDepositSlipFileChange}
      utrNumber={utrNumber}
      onUtrNumberChange={onUtrNumberChange}
      transferDate={transferDate}
      onTransferDateChange={onTransferDateChange}
      rtgsBankName={rtgsBankName}
      onRtgsBankNameChange={onRtgsBankNameChange}
      receiptFile={receiptFile}
      onReceiptFileChange={onReceiptFileChange}
      paymentDate={paymentDate}
      onPaymentDateChange={onPaymentDateChange}
      cashRemarks={cashRemarks}
      onCashRemarksChange={onCashRemarksChange}
      paymentDelayed={paymentDelayed}
      onPaymentDelayedChange={onPaymentDelayedChange}
      delayType={delayType}
      onDelayTypeChange={onDelayTypeChange}
      delayDuration={delayDuration}
      onDelayDurationChange={onDelayDurationChange}
      customDelayDate={customDelayDate}
      onCustomDelayDateChange={onCustomDelayDateChange}
      delayRemarks={delayRemarks}
      onDelayRemarksChange={onDelayRemarksChange}
    />

    {/* GST Tracking */}
    <GstTrackingSection />

    {/* Statutory Payments */}
    <StatutoryPaymentsSection />

    {/* Payment Summary */}
    <PaymentSummaryCard />

    {/* Registration Eligibility */}
    <RegistrationEligibilityCard />

    {/* Sticky Footer Bar */}
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-purple-100 p-3.5 z-40 flex flex-wrap items-center justify-between gap-3 shadow-lg px-6 md:px-12">
      <Button variant="ghost" size="sm" className="text-xs font-bold text-gray-600 hover:bg-gray-100">
        Cancel
      </Button>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" className="border-purple-200 text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50">
          Generate Receipt
        </Button>
        <Button variant="outline" size="sm" className="border-purple-200 text-[#60337C] font-bold text-xs rounded-xl hover:bg-purple-50">
          Download Statement
        </Button>
        <Button size="sm" className="bg-[#60337C] hover:bg-[#60337C] text-white font-black text-xs rounded-xl px-5">
          Save Changes
        </Button>
      </div>
    </div>
  </div>
);
