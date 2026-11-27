/**
 * @file LeadPaymentSection.tsx
 * @description Payment overview section including installment schedule, inline update drawer,
 * GST tracking, statutory payments, summary metrics, and registration eligibility.
 */
import React from 'react';
import { CreditCard, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FieldGroup, UploadBox } from './LeadExpandedPrimitives';
import {
  type InstallmentItem,
  DELAY_TYPE_OPTIONS,
  GST_ROWS,
  STATUTORY_PAYMENT_ROWS,
  REGISTRATION_ELIGIBILITY_ITEMS,
  MISSING_REGISTRATION_REQUIREMENTS,
  inputCls,
  labelCls,
  selectCls,
} from './leadExpandedConfig';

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
        <span className="px-2.5 py-0.5 bg-purple-100 text-purple-800 rounded-full text-[10px] font-bold">
          Auto-synced from Booking
        </span>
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
                        className="h-7 text-xs border-[#4A1D59] text-[#4A1D59]"
                        onClick={() => onOpenInstallment(inst.num)}
                      >
                        Close
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="h-7 text-xs bg-[#4A1D59] text-white hover:bg-[#371D45]"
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
                      <div className="bg-[#F5F0FA] border-t border-purple-100 px-6 py-5 space-y-5 animate-in fade-in slide-in-from-top-1 duration-200">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-black text-[#371D45]">
                            Update Installment {inst.num} — Due {inst.dueDate}
                          </h4>
                          <button
                            type="button"
                            onClick={onCloseInstallment}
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
                                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-bold text-[#371D45] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                                rows={2}
                                placeholder="Add remarks..."
                                value={cashRemarks}
                                onChange={(e) => onCashRemarksChange(e.target.value)}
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
                              onChange={(e) => {
                                onPaymentDelayedChange(e.target.checked);
                                if (!e.target.checked) {
                                  onDelayTypeChange('');
                                  onDelayDurationChange('');
                                  onCustomDelayDateChange('');
                                  onDelayRemarksChange('');
                                }
                              }}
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
                                  {DELAY_TYPE_OPTIONS.map((opt) => (
                                    <label key={opt} className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type="radio"
                                        name="delayType"
                                        value={opt}
                                        checked={delayType === opt}
                                        onChange={() => onDelayTypeChange(opt)}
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
                                      onChange={(e) => {
                                        onDelayDurationChange(e.target.value);
                                        if (e.target.value !== 'Custom') onCustomDelayDateChange('');
                                      }}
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
                                    <input
                                      type="date"
                                      className={inputCls}
                                      value={customDelayDate}
                                      onChange={(e) => onCustomDelayDateChange(e.target.value)}
                                    />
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
                                  onChange={(e) => onDelayRemarksChange(e.target.value)}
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
                            onClick={onCloseInstallment}
                          >
                            Cancel
                          </Button>
                          <Button
                            size="sm"
                            className="px-5 text-xs font-black bg-[#4A1D59] hover:bg-[#371D45] text-white"
                            onClick={() => onSaveChanges(inst)}
                          >
                            Save Changes
                          </Button>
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
            {GST_ROWS.map((row) => (
              <tr key={row.stage}>
                <td className="p-3">{row.stage}</td>
                <td className="p-3">{row.amount}</td>
                <td className="p-3">{row.dueDate}</td>
                <td className="p-3">{row.paidDate}</td>
                <td className="p-3">
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px]',
                      row.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    )}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-8 text-xs font-bold pt-1">
        <div>
          <span className="text-gray-500">Total GST</span> <span className="text-[#371D45] ml-2">₹6,00,000</span>
        </div>
        <div>
          <span className="text-gray-500">GST Paid</span> <span className="text-emerald-600 ml-2">₹1,20,000</span>
        </div>
        <div>
          <span className="text-gray-500">GST Outstanding</span> <span className="text-red-500 ml-2">₹4,80,000</span>
        </div>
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
            {STATUTORY_PAYMENT_ROWS.map((row) => (
              <tr key={row.type}>
                <td className="p-3">{row.type}</td>
                <td className="p-3">{row.amount}</td>
                <td className="p-3">
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px]',
                      row.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    )}
                  >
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
        <div>
          <span className="text-gray-500">Total Statutory Charges</span>{' '}
          <span className="text-[#371D45] ml-2">₹4,35,000</span>
        </div>
        <div>
          <span className="text-gray-500">Paid</span> <span className="text-emerald-600 ml-2">₹2,65,000</span>
        </div>
        <div>
          <span className="text-gray-500">Outstanding</span> <span className="text-red-500 ml-2">₹1,70,000</span>
        </div>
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
          {REGISTRATION_ELIGIBILITY_ITEMS.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span
                className={cn(
                  'w-3.5 h-3.5 rounded-full flex-shrink-0 border-2',
                  item.done ? 'border-emerald-500 bg-emerald-100' : 'border-gray-300 bg-white'
                )}
              />
              <span className={cn('text-xs font-bold', item.done ? 'text-emerald-700' : 'text-gray-500')}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div>
          <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider mb-2">Missing Requirements:</p>
          <ul className="space-y-1">
            {MISSING_REGISTRATION_REQUIREMENTS.map((item) => (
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
);
