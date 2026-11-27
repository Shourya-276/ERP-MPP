import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Check, Mail, X, User, Building2, Phone } from 'lucide-react';

// ── WhatsApp SVG icon ────────────────────────────────────────────────────────
const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.114.551 4.099 1.515 5.828L.057 23.569a.5.5 0 0 0 .614.614l5.741-1.458A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.812 9.812 0 0 1-5.003-1.368l-.358-.214-3.716.944.961-3.608-.234-.372A9.817 9.817 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182c5.431 0 9.818 4.388 9.818 9.818 0 5.43-4.387 9.818-9.818 9.818z" />
    </svg>
);

// ── Share row ────────────────────────────────────────────────────────────────
interface ShareRowProps {
    icon: React.ReactNode;
    label: string;
    phone?: string | null;
    email?: string | null;
    message: string;
    emailSubject: string;
    emailBody: string;
}

const ShareRow: React.FC<ShareRowProps> = ({ icon, label, phone, email, message, emailSubject, emailBody }) => {
    const handleWhatsApp = () => {
        const encoded = encodeURIComponent(message);
        const url = phone
            ? `https://wa.me/${phone.replace(/\D/g, '')}?text=${encoded}`
            : `https://wa.me/?text=${encoded}`;
        window.open(url, '_blank');
    };

    const handleEmail = () => {
        const to = email ?? '';
        window.open(
            `mailto:${to}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`,
            '_blank'
        );
    };

    return (
        <div className="w-full flex items-center justify-between px-3 py-2.5 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center gap-2">
                <span className="text-gray-400">{icon}</span>
                <span className="text-sm font-medium text-gray-700">{label}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <button
                    onClick={handleWhatsApp}
                    className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center hover:bg-[#1ebe5b] transition-colors shadow-sm active:scale-95"
                    title="Send via WhatsApp"
                >
                    <WhatsAppIcon className="w-4 h-4" />
                </button>
                <button
                    onClick={handleEmail}
                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center hover:bg-gray-800 transition-colors shadow-sm active:scale-95"
                    title="Send via Email"
                >
                    <Mail className="w-3.5 h-3.5 text-white" />
                </button>
            </div>
        </div>
    );
};

// ── Main component ───────────────────────────────────────────────────────────
interface PreTagSuccessModalProps {
    open: boolean;
    onClose: () => void;
    customerName: string;
    partnerName: string;
    partnerPhone?: string | null;
    partnerEmail?: string | null;
    friendlyId: string;
    leadData?: Record<string, unknown> | null;
    preSalesExec?: { name: string; phone: string | null; email: string | null } | null;
    isExistingLead?: boolean;
    customerPhone?: string | null;
    customerEmail?: string | null;
}

export const PreTagSuccessModal: React.FC<PreTagSuccessModalProps> = ({
    open,
    onClose,
    customerName,
    partnerName,
    partnerPhone,
    partnerEmail,
    friendlyId,
    preSalesExec,
    isExistingLead,
    customerPhone,
    customerEmail,
}) => {
    const cpMessage = `Hi ${partnerName},\n\nYour customer *${customerName}* has been successfully pre-tagged.\n\n📋 Unique Customer ID: *${friendlyId}*\n\nPlease bring this ID when visiting our site.\n\nThank you!`;
    const cpEmailSubject = `Customer Pre-tagged: ${customerName}`;
    const cpEmailBody = `Dear ${partnerName},\n\nYour customer ${customerName} has been successfully pre-tagged.\n\nUnique Customer ID: ${friendlyId}\n\nThank you!`;

    const execName = preSalesExec?.name ?? '—';
    const execMessage = preSalesExec
        ? `Hi ${execName},\n\nA customer *${customerName}* has been pre-tagged to CP *${partnerName}*.\n\n📋 Unique Customer ID: *${friendlyId}*\n\nPlease follow up accordingly.\n\nThank you!`
        : '';
    const execEmailSubject = `Pre-tag Notification: ${customerName}`;
    const execEmailBody = preSalesExec
        ? `Dear ${execName},\n\nCustomer ${customerName} has been pre-tagged to Channel Partner ${partnerName}.\n\nUnique Customer ID: ${friendlyId}\n\nKindly follow up as required.\n\nThank you!`
        : '';

    const customerMessage = `Hi ${customerName},\n\nYou have been successfully pre-tagged.\n\n📋 Your Unique Customer ID: *${friendlyId}*\n\nPlease carry this ID when visiting our site.\n\nThank you!`;
    const customerEmailSubject = `Your Pre-tag ID: ${friendlyId}`;
    const customerEmailBody = `Dear ${customerName},\n\nYou have been successfully pre-tagged.\n\nYour Unique Customer ID: ${friendlyId}\n\nThank you!`;

    return (
        <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
            <DialogContent className="sm:max-w-[380px] w-[92vw] p-0 gap-0 flex flex-col max-h-[92vh] bg-white rounded-3xl border border-gray-100 shadow-2xl [&>button]:hidden">

                {/* ── Header ── */}
                <div className="px-5 py-4 bg-[#F0FFFA] border-b border-gray-100 flex items-center justify-between shrink-0 rounded-t-3xl">
                    <span className="text-base font-semibold text-gray-900">Pre-tag Customer</span>
                    <button
                        onClick={onClose}
                        className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors text-gray-500"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* ── Scrollable body ── */}
                <div className="flex flex-col overflow-y-auto flex-1 min-h-0 px-5 pt-5 pb-4 gap-3">

                    {/* Check icon + titles */}
                    <div className="flex flex-col items-center gap-1">
                        <div className="w-14 h-14 rounded-full bg-[#ECFDF5] border-2 border-[#BBF7D0] flex items-center justify-center">
                            <div className="w-9 h-9 rounded-full bg-[#22C55E] flex items-center justify-center shadow shadow-green-200">
                                <Check className="w-4.5 h-4.5 text-white" strokeWidth={3} />
                            </div>
                        </div>
                        <h2 className="text-lg font-bold text-gray-900 mt-1 text-center tracking-tight">
                            Pre-tagging Successful!
                        </h2>
                        <p className="text-xs text-gray-400 text-center leading-relaxed">
                            {isExistingLead ? (
                                <>Customer tagged to <span className="font-semibold text-gray-600">{partnerName}</span> and linked to pre-sales.</>
                            ) : (
                                <>Customer successfully tagged to <span className="font-semibold text-gray-600">{partnerName}</span>.</>
                            )}
                        </p>
                    </div>

                    {/* Details table */}
                    <div className="w-full border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                        {/* Customer Name */}
                        <div className="flex justify-between items-center px-4 py-2.5 border-b border-gray-100 bg-white">
                            <span className="text-xs text-gray-400 font-medium">Customer Name</span>
                            <span className="text-xs font-bold text-gray-900">{customerName}</span>
                        </div>
                        {/* Channel Partner */}
                        <div className="flex justify-between items-center px-4 py-2.5 border-b border-gray-100 bg-white">
                            <span className="text-xs text-gray-400 font-medium">Channel Partner</span>
                            <span className="text-xs font-bold text-gray-900">{partnerName}</span>
                        </div>
                        {/* Pre-Sales Executive — amber when existing lead */}
                        {isExistingLead && (
                            <div className="flex justify-between items-center px-4 py-2.5 border-b border-gray-100 bg-[#FFFBEB]">
                                <span className="text-xs font-medium text-[#D97706]">Pre-Sales Executive</span>
                                <span className="text-xs font-bold text-[#D97706]">{execName}</span>
                            </div>
                        )}
                        {!isExistingLead && preSalesExec && (
                            <div className="flex justify-between items-center px-4 py-2.5 border-b border-gray-100 bg-white">
                                <span className="text-xs font-medium text-gray-400">Pre-Sales Executive</span>
                                <span className="text-xs font-bold text-gray-900">{preSalesExec.name}</span>
                            </div>
                        )}
                        {/* Unique Customer ID */}
                        <div className="flex justify-between items-center px-4 py-2.5 bg-[#F0FDF9]">
                            <span className="text-xs font-semibold text-[#16A34A]">Unique Customer ID</span>
                            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#16A34A]/20 bg-[#DCFCE7] text-[#16A34A] font-bold text-xs">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h1v12H4zM7 6h1v12H7zM10 6h2v12h-2zM14 6h1v12h-1zM17 6h1v12h-1zM20 6h1v12h-1z" />
                                </svg>
                                {friendlyId}
                            </div>
                        </div>
                    </div>

                    {/* Send Details Via */}
                    <div className="w-full">
                        <p className="text-[10px] font-semibold text-gray-300 tracking-[0.12em] uppercase mb-2">
                            Send Details Via
                        </p>
                        <div className="space-y-1.5">
                            {/* Pre-Sales row — existing leads only */}
                            {isExistingLead && (
                                <ShareRow
                                    icon={<User className="w-3.5 h-3.5" />}
                                    label={`Pre-Sales: ${execName}`}
                                    phone={preSalesExec?.phone}
                                    email={preSalesExec?.email}
                                    message={execMessage}
                                    emailSubject={execEmailSubject}
                                    emailBody={execEmailBody}
                                />
                            )}
                            {!isExistingLead && preSalesExec && (
                                <ShareRow
                                    icon={<User className="w-3.5 h-3.5" />}
                                    label={`Pre-Sales: ${preSalesExec.name}`}
                                    phone={preSalesExec.phone}
                                    email={preSalesExec.email}
                                    message={execMessage}
                                    emailSubject={execEmailSubject}
                                    emailBody={execEmailBody}
                                />
                            )}
                            {/* CP row */}
                            <ShareRow
                                icon={<Building2 className="w-3.5 h-3.5" />}
                                label={`CP: ${partnerName}`}
                                phone={partnerPhone}
                                email={partnerEmail}
                                message={cpMessage}
                                emailSubject={cpEmailSubject}
                                emailBody={cpEmailBody}
                            />
                            {/* Customer row */}
                            <ShareRow
                                icon={<Phone className="w-3.5 h-3.5" />}
                                label="Customer"
                                phone={customerPhone}
                                email={customerEmail}
                                message={customerMessage}
                                emailSubject={customerEmailSubject}
                                emailBody={customerEmailBody}
                            />
                        </div>
                    </div>
                </div>

                {/* ── Sticky Close button ── */}
                <div className="px-5 pb-4 pt-2 shrink-0">
                    <button
                        onClick={onClose}
                        className="w-full h-11 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-semibold rounded-2xl text-sm transition-all active:scale-[0.98]"
                    >
                         Close
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
