import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type InstallmentItem, inputCls, labelCls, selectCls } from '@/features/sales/lead-expanded/leadExpandedConfig';
import { InstallmentPaymentModeFields } from './InstallmentPaymentModeFields';
import { InstallmentDelayFields } from './InstallmentDelayFields';

interface InstallmentUpdateDrawerProps {
  installment: InstallmentItem;
  onClose: () => void;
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

/** Inline expanded drawer for updating an installment's payment and delay details. */
export const InstallmentUpdateDrawer: React.FC<InstallmentUpdateDrawerProps> = ({
  installment,
  onClose,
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
  <div className="bg-[#F5F0FA] border-t border-purple-100 px-6 py-5 space-y-5 animate-in fade-in slide-in-from-top-1 duration-200">
    {/* Header */}
    <div className="flex items-center justify-between">
      <h4 className="text-sm font-black text-[#60337C]">
        Update Installment {installment.num} — Due {installment.dueDate}
      </h4>
      <button
        type="button"
        onClick={onClose}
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
            onChange={(e) => onPaymentModeChange(e.target.value)}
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
          onChange={(e) => onAmountReceivedChange(e.target.value)}
        />
      </div>
      {paymentMode === 'Cheque' && (
        <div className="flex-1 min-w-[160px]">
          <label className={labelCls}>Cheque Number</label>
          <input
            className={inputCls}
            placeholder="e.g. 123456"
            value={chequeNumber}
            onChange={(e) => onChequeNumberChange(e.target.value)}
          />
        </div>
      )}
      {(paymentMode === 'RTGS' || paymentMode === 'NEFT') && (
        <div className="flex-1 min-w-[160px]">
          <label className={labelCls}>UTR Number</label>
          <input
            className={inputCls}
            placeholder="e.g. HDFC12345678"
            value={utrNumber}
            onChange={(e) => onUtrNumberChange(e.target.value)}
          />
        </div>
      )}
    </div>

    <InstallmentPaymentModeFields
      paymentMode={paymentMode}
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
    />

    {/* Divider */}
    <div className="border-t border-purple-100" />

    {/* Payment Delay */}
    <InstallmentDelayFields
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

    {/* Footer Buttons */}
    <div className="flex justify-end gap-3 pt-2">
      <Button
        variant="outline"
        size="sm"
        className="px-5 text-xs font-bold border-gray-300 text-gray-600 hover:bg-gray-50"
        onClick={onClose}
      >
        Cancel
      </Button>
      <Button
        size="sm"
        className="px-5 text-xs font-black bg-[#60337C] hover:bg-[#60337C] text-white"
        onClick={() => onSaveChanges(installment)}
      >
        Save Changes
      </Button>
    </div>
  </div>
);
