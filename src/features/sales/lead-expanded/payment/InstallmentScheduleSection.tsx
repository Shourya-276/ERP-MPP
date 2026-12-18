import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { type InstallmentItem } from '@/features/sales/lead-expanded/leadExpandedConfig';
import { InstallmentUpdateDrawer } from './InstallmentUpdateDrawer';

interface InstallmentScheduleSectionProps {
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

/** Displays the Installment Schedule table with inline update drawer. */
export const InstallmentScheduleSection: React.FC<InstallmentScheduleSectionProps> = ({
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
  <div className="space-y-3">
    <p className="text-xs font-black text-[#60337C]">Installment Schedule</p>
    <div className="overflow-x-auto rounded-2xl border border-gray-100">
      <table className="w-full text-left text-xs">
        <thead className="bg-purple-50/50 text-[#60337C] font-black border-b border-purple-100">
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
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px]',
                      inst.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    )}
                  >
                    {inst.status}
                  </span>
                </td>
                <td className="p-3">
                  {inst.status === 'Paid' ? (
                    <span>—</span>
                  ) : expandedInstallment === inst.num ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs border-[#60337C] text-[#60337C]"
                      onClick={() => onOpenInstallment(inst.num)}
                    >
                      Close
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="h-7 text-xs bg-[#60337C] text-white hover:bg-[#60337C]"
                      onClick={() => onOpenInstallment(inst.num)}
                    >
                      Update
                    </Button>
                  )}
                </td>
              </tr>

              {/* Expanded update panel */}
              {expandedInstallment === inst.num && (
                <tr>
                  <td colSpan={8} className="p-0">
                    <InstallmentUpdateDrawer
                      installment={inst}
                      onClose={onCloseInstallment}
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
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
