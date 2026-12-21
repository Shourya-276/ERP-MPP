import React from 'react';
import { UploadBox } from '@/features/sales/lead-expanded/LeadExpandedPrimitives';
import { inputCls, labelCls } from '@/features/sales/lead-expanded/leadExpandedConfig';

interface InstallmentPaymentModeFieldsProps {
  paymentMode: string;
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
}

/** Conditional payment-mode fields for Cheque, RTGS/NEFT, and Cash. */
export const InstallmentPaymentModeFields: React.FC<InstallmentPaymentModeFieldsProps> = ({
  paymentMode,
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
}) => (
  <>
    {/* Cheque: Row 2 */}
    {paymentMode === 'Cheque' && (
      <>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[160px]">
            <label className={labelCls}>Cheque Date</label>
            <input
              type="date"
              className={inputCls}
              value={chequeDate}
              onChange={(e) => onChequeDateChange(e.target.value)}
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className={labelCls}>Bank Name</label>
            <input
              className={inputCls}
              placeholder="e.g. HDFC Bank"
              value={chequeBankName}
              onChange={(e) => onChequeBankNameChange(e.target.value)}
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className={labelCls}>Deposit Date</label>
            <input
              type="date"
              className={inputCls}
              value={depositDate}
              onChange={(e) => onDepositDateChange(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <UploadBox label="Upload Cheque Image" file={chequeImageFile} onChange={onChequeImageFileChange} />
          <UploadBox label="Upload Deposit Slip" file={depositSlipFile} onChange={onDepositSlipFileChange} />
        </div>
      </>
    )}

    {/* RTGS / NEFT: Row 2 */}
    {(paymentMode === 'RTGS' || paymentMode === 'NEFT') && (
      <>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[160px]">
            <label className={labelCls}>Transfer Date</label>
            <input
              type="date"
              className={inputCls}
              value={transferDate}
              onChange={(e) => onTransferDateChange(e.target.value)}
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className={labelCls}>Bank Name</label>
            <input
              className={inputCls}
              placeholder="e.g. SBI"
              value={rtgsBankName}
              onChange={(e) => onRtgsBankNameChange(e.target.value)}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <UploadBox label="Upload Receipt" file={receiptFile} onChange={onReceiptFileChange} />
        </div>
      </>
    )}

    {/* Cash: extra fields */}
    {paymentMode === 'Cash' && (
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[160px]">
          <label className={labelCls}>Payment Date</label>
          <input
            type="date"
            className={inputCls}
            value={paymentDate}
            onChange={(e) => onPaymentDateChange(e.target.value)}
          />
        </div>
        <div className="flex-1 min-w-[280px]">
          <label className={labelCls}>Remarks</label>
          <textarea
            className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#60337C] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
            rows={2}
            placeholder="Add remarks..."
            value={cashRemarks}
            onChange={(e) => onCashRemarksChange(e.target.value)}
          />
        </div>
      </div>
    )}
  </>
);
