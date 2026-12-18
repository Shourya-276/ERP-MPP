import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { QrCode, Loader2, AlertTriangle, AlertCircle } from 'lucide-react';
import api from '@/lib/api';
import { getApiErrorMessage } from '@/lib/utils';
import { toast } from 'sonner';
import { PreTagSuccessModal } from './PreTagSuccessModal';

interface PreTagCustomerModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

interface ChannelPartner {
    id: number;
    cpName: string;
    firmName: string;
    phone: string;
    email?: string | null;
    location?: string | null;
}

interface FoundLead {
    friendlyId: string;
    customerName: string;
    phone: string;
    cpFirm: string | null;
    cpExec: string | null;
    cpPhone: string | null;
    lastContactDate: string;
    assignedTo: { name: string; phone: string | null; email: string | null } | null;
}

interface CreatedLeadState {
    customerName: string;
    partnerName: string;
    partnerPhone?: string | null;
    partnerEmail?: string | null;
    friendlyId: string;
    leadData: Record<string, unknown>;
    preSalesExec: { name: string; phone: string | null; email: string | null } | null;
    isExistingLead: boolean;
    customerPhone: string | null;
    customerEmail: string | null;
}

export const PreTagCustomerModal: React.FC<PreTagCustomerModalProps> = ({ open, onOpenChange }) => {
    const [channelPartners, setChannelPartners] = useState<ChannelPartner[]>([]);
    const [selectedPartner, setSelectedPartner] = useState<number | null>(null);
    const [name, setName] = useState('');
    const [phone4, setPhone4] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isLookingUp, setIsLookingUp] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Existing lead lookup
    const [foundLead, setFoundLead] = useState<FoundLead | null>(null);
    const lookupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Success Screen State
    const [isSuccess, setIsSuccess] = useState(false);
    const [createdLead, setCreatedLead] = useState<CreatedLeadState | null>(null);

    // ── Fetch Channel Partners when modal opens ──────────────────────────────
    useEffect(() => {
        if (open) {
            const fetchCPs = async () => {
                setIsLoading(true);
                setError(null);
                try {
                    const response = await api.get('/cps');
                    setChannelPartners(response.data);
                } catch (err: unknown) {
                    console.error('Error fetching channel partners:', err);
                    setError('Failed to load channel partners. Please try again.');
                } finally {
                    setIsLoading(false);
                }
            };
            fetchCPs();
        } else {
            // Reset everything when modal closes
            setName('');
            setPhone4('');
            setSelectedPartner(null);
            setIsSuccess(false);
            setCreatedLead(null);
            setError(null);
            setFoundLead(null);
        }
    }, [open]);

    // ── Debounced lead lookup when name + phone4 are both filled ─────────────
    useEffect(() => {
        if (lookupTimer.current) clearTimeout(lookupTimer.current);

        if (name.trim().length >= 2 && phone4.length === 4) {
            setIsLookingUp(true);
            lookupTimer.current = setTimeout(async () => {
                try {
                    const response = await api.get('/leads/lookup', {
                        params: { name: name.trim(), phone4 }
                    });
                    if (response.data.found) {
                        setFoundLead(response.data.lead);
                        // Pre-fill CP selection if lead has a CP
                        if (response.data.lead.cpExec) {
                            const matchedCP = channelPartners.find(
                                cp => cp.cpName === response.data.lead.cpExec
                            );
                            if (matchedCP) setSelectedPartner(matchedCP.id);
                        }
                    } else {
                        setFoundLead(null);
                    }
                } catch {
                    setFoundLead(null);
                } finally {
                    setIsLookingUp(false);
                }
            }, 600);
        } else {
            setFoundLead(null);
            setIsLookingUp(false);
        }

        return () => {
            if (lookupTimer.current) clearTimeout(lookupTimer.current);
        };
    }, [name, phone4, channelPartners]);

    // ── Generate Code ────────────────────────────────────────────────────────
    const handleGenerateCode = async () => {
        if (!name || phone4.length !== 4 || !selectedPartner) {
            toast.error('Please fill in all required fields.');
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const partner = channelPartners.find(cp => cp.id === selectedPartner);
            if (!partner) throw new Error('Selected channel partner not found.');

            const nameParts = name.trim().split(/\s+/);
            const firstName = nameParts[0] || '';
            const lastName = nameParts.slice(1).join(' ') || 'Customer';

            let responseData: { friendlyId: string; [key: string]: unknown };

            if (foundLead) {
                // ── Existing lead: PATCH to attach the CP ────────────────────
                const patchPayload = {
                    showChannelPartner: true,
                    cpFirm: partner.firmName,
                    cpExec: partner.cpName,
                    cpPhone: partner.phone
                };
                const patchResponse = await api.patch(
                    `/leads/${foundLead.friendlyId}`,
                    patchPayload
                );
                responseData = patchResponse.data.lead;
            } else {
                // ── New lead: POST ───────────────────────────────────────────
                const generatedPhone = `000000${phone4}`;
                const payload = {
                    firstName,
                    lastName,
                    phone: generatedPhone,
                    showChannelPartner: true,
                    cpFirm: partner.firmName,
                    cpExec: partner.cpName,
                    cpPhone: partner.phone
                };
                const postResponse = await api.post('/leads', payload);
                responseData = postResponse.data.lead;
            }

            setCreatedLead({
                customerName: foundLead?.customerName ?? `${firstName} ${lastName}`.trim(),
                partnerName: partner.cpName,
                partnerPhone: partner.phone,
                partnerEmail: partner.email,
                friendlyId: responseData.friendlyId,
                leadData: responseData,
                preSalesExec: foundLead?.assignedTo ?? null,
                isExistingLead: !!foundLead,
                customerPhone: foundLead?.phone ?? null,
                customerEmail: null,
            });

            setIsSuccess(true);
            toast.success('Customer pre-tagged successfully!');
        } catch (err: unknown) {
            console.error('Pre-tagging submission error:', err);
            const errMsg = getApiErrorMessage(err, 'Failed to pre-tag customer.');
            setError(errMsg);
            toast.error(errMsg);
        } finally {
            setIsLoading(false);
        }
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '—';
        return new Date(dateStr).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric'
        });
    };

    return (
        <>
            {/* Main form dialog */}
            <Dialog open={open && !isSuccess} onOpenChange={onOpenChange}>
                <DialogContent className="sm:max-w-[380px] w-[92vw] p-0 gap-0 overflow-hidden flex flex-col max-h-[98vh] bg-white rounded-3xl border border-gray-100 shadow-2xl">

                    {/* ── Header ── */}
                    <DialogHeader className="px-4 py-3 bg-[#F0FFFA] border-b border-gray-100 flex flex-row items-center justify-between space-y-0 shrink-0 rounded-t-3xl">
                        <DialogTitle className="text-base font-semibold text-gray-900">Pre-tag Customer</DialogTitle>
                    </DialogHeader>

                    {/* ── Body (no scroll, flows naturally) ── */}
                    <div className="flex flex-col px-4 pt-1 pb-1 gap-3">

                        {/* Customer Full Name */}
                        <div className="space-y-1">
                            <Label htmlFor="name" className="text-xs font-medium text-gray-700">
                                Customer Full Name<span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="name"
                                placeholder="Enter customer name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="bg-gray-50 border-gray-200 h-8 text-sm"
                            />
                        </div>

                        {/* Customer Phone */}
                        <div className="space-y-1">
                            <Label htmlFor="phone" className="text-xs font-medium text-gray-700">
                                Customer Phone (last 4 digits)<span className="text-red-500">*</span>
                            </Label>
                            <div className="relative">
                                <Input
                                    id="phone"
                                    placeholder="Last 4 digits"
                                    maxLength={4}
                                    value={phone4}
                                    onChange={(e) => setPhone4(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                    className="bg-gray-50 border-gray-200 h-8 text-sm pr-10"
                                />
                                {isLookingUp && (
                                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-gray-400" />
                                )}
                            </div>
                        </div>

                        {/* ── Client Found Banner ── orange/amber style */}
                        {foundLead && (
                            <div className="rounded-2xl border border-[#F59E0B]/30 bg-[#FFFBEB] p-3 space-y-1.5">
                                <div className="flex items-center gap-1.5">
                                    <AlertTriangle className="w-3.5 h-3 text-[#D97706] shrink-0" />
                                    <span className="text-xs font-semibold text-[#D97706]">
                                        Client found in Pre-Sales Pipeline
                                    </span>
                                </div>
                                <div className="text-xs text-[#92400E] pl-5 space-y-0.5">
                                    <div>Pre-Sales Executive: <span className="font-semibold">{foundLead.assignedTo?.name ?? '—'}</span></div>
                                    <div>Last contact: <span className="font-semibold">{formatDate(foundLead.lastContactDate)}</span></div>
                                    {foundLead.cpExec && (
                                        <div>Existing CP: <span className="font-semibold">{foundLead.cpExec}</span></div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ── Channel Partner Selection ── */}
                        <div className="space-y-1">
                            <Label className="text-xs font-medium text-gray-700">
                                Select Channel Partner<span className="text-red-500">*</span>
                            </Label>
                            <ScrollArea className="h-[180px] w-full pr-4 -mr-4">
                                <div className="space-y-3 pr-4">
                                {isLoading && channelPartners.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center py-6 text-gray-500">
                                        <Loader2 className="w-5 h-5 animate-spin mb-1.5 text-[#10A37F]" />
                                        <span className="text-xs">Loading channel partners...</span>
                                    </div>
                                ) : error && channelPartners.length === 0 ? (
                                    <div className="text-center py-4 text-red-500 text-xs">{error}</div>
                                ) : channelPartners.length === 0 ? (
                                    <div className="text-center py-4 text-gray-500 text-xs">
                                        No channel partners found. Please register one first.
                                    </div>
                                ) : (
                                    channelPartners.map((partner) => (
                                        <div
                                            key={partner.id}
                                            onClick={() => setSelectedPartner(partner.id)}
                                            className={`px-3 py-2.5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                                                selectedPartner === partner.id
                                                    ? 'border-[#10A37F] bg-[#F0FFF9]'
                                                    : 'border-gray-200 bg-white hover:border-gray-300'
                                            }`}
                                        >
                                            <div className="text-sm font-semibold text-gray-900">{partner.cpName}</div>
                                            <div className="text-xs text-gray-500">{partner.firmName}</div>
                                        </div>
                                    ))
                                )}
                            </div>
                            </ScrollArea>
                        </div>

                        {/* Error message */}
                        {error && (
                            <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 px-3 py-2 rounded-xl border border-red-100">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                {error}
                            </div>
                        )}
                    </div>

                    {/* ── Sticky Generate Button ── */}
                    <div className="px-5 pb-4 pt-2 shrink-0">
                        <Button
                            className="w-full h-11 bg-[#00B050] hover:bg-[#009040] text-white text-sm font-medium rounded-2xl gap-2 transition-all"
                            disabled={!name || phone4.length !== 4 || !selectedPartner || isLoading}
                            onClick={handleGenerateCode}
                        >
                            {isLoading ? (
                                <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                            ) : (
                                <>
                                    <QrCode className="w-4 h-4" />
                                    Generate Code
                                </>
                            )}
                        </Button>
                    </div>

                </DialogContent>
            </Dialog>

            {/* Success screen */}
            {isSuccess && createdLead && (
                <PreTagSuccessModal
                    open={isSuccess}
                    onClose={() => onOpenChange(false)}
                    customerName={createdLead.customerName}
                    partnerName={createdLead.partnerName}
                    partnerPhone={createdLead.partnerPhone}
                    partnerEmail={createdLead.partnerEmail}
                    friendlyId={createdLead.friendlyId}
                    leadData={createdLead.leadData}
                    preSalesExec={createdLead.preSalesExec}
                    isExistingLead={createdLead.isExistingLead}
                    customerPhone={createdLead.customerPhone}
                    customerEmail={createdLead.customerEmail}
                />
            )}
        </>
    );
};
