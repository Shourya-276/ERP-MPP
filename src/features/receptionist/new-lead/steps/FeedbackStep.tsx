import React, { useState, useRef, useEffect } from 'react';
import { Trash2, X, Check } from 'lucide-react';
import { translations, Language } from '@/features/receptionist/new-lead/translations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import SignatureCanvas from 'react-signature-canvas';
import { cn } from '@/lib/utils';
import api from '@/lib/api';
import { AddChannelPartnerModal } from '@/features/receptionist/components/AddChannelPartnerModal';
import { LeadFormData } from '@/features/receptionist/new-lead/types';

interface FeedbackStepProps {
    onNext: (data: Partial<LeadFormData>) => void;
    onBack: () => void;
    language: Language;
    initialData: LeadFormData;
    isSubmitting?: boolean;
    isReadOnly?: boolean;
}

const FeedbackStep: React.FC<FeedbackStepProps> = ({ onNext, onBack, language, initialData, isSubmitting, isReadOnly = false }) => {
    const [selectedSources, setSelectedSources] = useState<string[]>(initialData.selectedSources || []);
    const [showChannelPartner, setShowChannelPartner] = useState(initialData.showChannelPartner || false);
    const [consent, setConsent] = useState(initialData.consent ?? true);

    const [formData, setFormData] = useState({
        refName: initialData.refName || '',
        refContact: initialData.refContact || '',
        cpFirm: initialData.cpFirm || '',
        cpExec: initialData.cpExec || '',
        cpPhone: initialData.cpPhone || ''
    });

    const [isAddCPModalOpen, setIsAddCPModalOpen] = useState(false);
    const [cpsList, setCpsList] = useState<Array<{ id?: number; cpName: string; firmName: string; phone: string }>>([]);

    useEffect(() => {
        if (showChannelPartner) {
            api.get('/cps')
                .then(res => {
                    if (Array.isArray(res.data)) {
                        setCpsList(res.data);
                    }
                })
                .catch(err => console.error("Failed to fetch Channel Partners:", err));
        }
    }, [showChannelPartner]);

    const handleCPSuccess = (newCp: { cpName: string; firmName: string; phone: string }) => {
        setFormData(prev => ({
            ...prev,
            cpFirm: newCp.firmName,
            cpExec: newCp.cpName,
            cpPhone: newCp.phone
        }));
        setCpsList(prev => [newCp, ...prev]);
    };

    const [isSignatureOpen, setIsSignatureOpen] = useState(false);
    const [signature, setSignature] = useState<string | null>(initialData.signature || null);
    const sigCanvas = useRef<SignatureCanvas>(null);

    const t = translations[language].feedback;
    const tc = translations[language].common;

    const toggleSource = (source: string) => {
        // Business Rule: Only one source can be selected across online/offline/reference
        if (selectedSources.includes(source)) {
            setSelectedSources([]);
        } else {
            setSelectedSources([source]);
        }
    };

    /* Method to clear the canvas */
    const clearSignature = () => {
        sigCanvas.current?.clear();
    };

    /* Save the signature to state and close modal */
    const saveSignature = (e?: React.MouseEvent) => {
        e?.preventDefault();
        try {
            if (sigCanvas.current) {
                // Use getCanvas() instead of getTrimmedCanvas() to ensure capturing
                const dataUrl = sigCanvas.current.getCanvas().toDataURL('image/png');
                setSignature(dataUrl);
            }
        } catch (error) {
            console.error("Error saving signature:", error);
        }
        setIsSignatureOpen(false);
    };

    const handleNumericChange = (field: string, value: string, max: number = 10) => {
        const digitsOnly = value.replace(/\D/g, '').slice(0, max);
        setFormData(prev => ({ ...prev, [field]: digitsOnly }));
    };

    const isStepValid = () => {
        const hasSource = selectedSources.length > 0 || showChannelPartner;
        const hasSignature = !!signature;
        const hasConsent = consent;

        let refValid = true;
        if (selectedSources.includes('Reference')) {
            refValid = !!(formData.refName && formData.refContact.length >= 10);
        }

        let cpValid = true;
        if (showChannelPartner) {
            cpValid = !!(formData.cpFirm && formData.cpExec && formData.cpPhone.length === 10);
        }

        return hasSource && hasSignature && refValid && cpValid && hasConsent;
    };

    /**
     * @component CheckboxOption
     * @description Helper to render source selection buttons
     */
    const CheckboxOption = ({ label }: { label: string }) => {
        const isSelected = selectedSources.includes(label);
        return (
            <button
                type="button"
                onClick={() => !isReadOnly && toggleSource(label)}
                disabled={isReadOnly}
                className={cn(
                    "flex items-center gap-3 text-sm text-gray-500 transition-all",
                    !isReadOnly && "hover:text-[#60337C] group"
                )}
            >
                <div className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                    isSelected
                        ? "bg-[#60337C] border-[#60337C] scale-110 shadow-md shadow-purple-200"
                        : cn("bg-white border-gray-200", !isReadOnly && "group-hover:border-[#60337C]")
                )}>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white animate-in zoom-in-50 duration-300" />}
                </div>
                <span className={cn("font-medium transition-colors", isSelected ? "text-[#60337C]" : "text-gray-500")}>{label}</span>
            </button>
        );
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center mb-6">
                <h2 className="text-lg font-bold text-foreground">{tc.shareRequirements}</h2>
                <p className="text-muted-foreground text-sm">{tc.followSteps}</p>
            </div>

            <div className="space-y-8">
                <h3 className="text-[#60337C] font-bold text-xs uppercase tracking-wider">{t.whereDidYouFind}<span className="text-red-500">*</span></h3>

                <div className="space-y-4 ml-1">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-tight">{t.online}:</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <CheckboxOption label="Facebook" />
                        <CheckboxOption label="Instagram" />
                        <CheckboxOption label="Youtube" />
                        <CheckboxOption label="Reels" />
                        <CheckboxOption label="Property portal" />
                        <CheckboxOption label="Google/Website" />
                    </div>
                </div>

                <div className="space-y-4 ml-1">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-tight">{t.offline}:</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <CheckboxOption label="Newspaper Ads" />
                        <CheckboxOption label="Billboards" />
                        <CheckboxOption label="Station Hoarding" />
                        <CheckboxOption label="Site Branding" />
                        <CheckboxOption label="Pole Branding" />
                        <button
                            type="button"
                            onClick={() => !isReadOnly && toggleSource('Reference')}
                            disabled={isReadOnly}
                            className={cn(
                                "flex items-center gap-3 text-sm text-gray-500 transition-all",
                                !isReadOnly && "hover:text-[#60337C] group"
                            )}
                        >
                            <div className={cn(
                                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                                selectedSources.includes('Reference')
                                    ? "bg-[#60337C] border-[#60337C] scale-110 shadow-md shadow-purple-200"
                                    : cn("bg-white border-gray-200", !isReadOnly && "group-hover:border-[#60337C]")
                            )}>
                                {selectedSources.includes('Reference') && <div className="w-2 h-2 rounded-full bg-white animate-in zoom-in-50" />}
                            </div>
                            <span className={cn("font-medium transition-colors", selectedSources.includes('Reference') ? "text-[#60337C]" : "text-gray-500")}>{t.reference}</span>
                        </button>
                    </div>
                </div>

                {selectedSources.includes('Reference') && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 animate-in slide-in-from-top-2 duration-300">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-[#60337C] uppercase tracking-wider">{t.nameOfReference}</label>
                            <Input
                                className="bg-[#FDFCFD] border-gray-200 h-11 rounded-xl focus:ring-[#60337C]/20"
                                placeholder={t.nameOfReference}
                                value={formData.refName}
                                onChange={(e) => setFormData(prev => ({ ...prev, refName: e.target.value.replace(/[^a-zA-Z\s]/g, '') }))}
                                disabled={isReadOnly}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-[#60337C] uppercase tracking-wider">{t.contact}</label>
                            <Input
                                className="bg-[#FDFCFD] border-gray-200 h-11 rounded-xl focus:ring-[#60337C]/20"
                                placeholder={t.contact}
                                value={formData.refContact}
                                onChange={(e) => handleNumericChange('refContact', e.target.value)}
                                disabled={isReadOnly}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Broker Channel Partner */}
            <div>
                <button
                    type="button"
                    onClick={() => {
                        if (isReadOnly) return;
                        setShowChannelPartner(!showChannelPartner);
                        // If CP is selected, clear other sources to maintain "mostly single source" logic
                        if (!showChannelPartner) setSelectedSources([]);
                    }}
                    disabled={isReadOnly}
                    className="flex items-center gap-3 text-sm font-bold text-[#60337C] uppercase tracking-wider"
                >
                    <div className={cn(
                        "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-300",
                        showChannelPartner ? "bg-[#60337C] border-[#60337C] scale-105 shadow-md shadow-purple-200" : cn("bg-white border-gray-200", !isReadOnly && "hover:border-[#60337C]")
                    )}>
                        {showChannelPartner && <Check className="text-white w-3 h-3 animate-in fade-in" />}
                    </div>
                    {t.broker}
                </button>

                {showChannelPartner && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FAF8FD] p-6 rounded-2xl border border-purple-100/50 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-[#60337C] uppercase tracking-tight">CP Firm Name</label>
                            {cpsList.length > 0 ? (
                                <Select
                                    value={formData.cpFirm}
                                    onValueChange={(val) => {
                                        const selectedCP = cpsList.find(cp => cp.firmName === val);
                                        if (selectedCP) {
                                            setFormData(prev => ({
                                                ...prev,
                                                cpFirm: selectedCP.firmName,
                                                cpExec: selectedCP.cpName,
                                                cpPhone: selectedCP.phone
                                            }));
                                        } else {
                                            setFormData(prev => ({ ...prev, cpFirm: val }));
                                        }
                                    }}
                                    disabled={isReadOnly}
                                >
                                    <SelectTrigger className="bg-white border-gray-200 h-11 rounded-xl focus:ring-[#60337C]/20 text-gray-800 font-medium">
                                        <SelectValue placeholder={t.cpFirm || "CP Firm"} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {formData.cpFirm && !cpsList.some(cp => cp.firmName === formData.cpFirm) && (
                                            <SelectItem value={formData.cpFirm}>{formData.cpFirm}</SelectItem>
                                        )}
                                        {cpsList.map((cp, idx) => (
                                            <SelectItem key={cp.id || idx} value={cp.firmName}>
                                                {cp.firmName} ({cp.cpName})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            ) : (
                                <Input
                                    placeholder={t.cpFirm}
                                    className="bg-white border-gray-200 h-11 rounded-xl focus:ring-[#60337C]/20"
                                    value={formData.cpFirm}
                                    onChange={(e) => setFormData(prev => ({ ...prev, cpFirm: e.target.value }))}
                                    disabled={isReadOnly}
                                />
                            )}
                            {!isReadOnly && (
                                <button
                                    type="button"
                                    onClick={() => setIsAddCPModalOpen(true)}
                                    className="text-[#60337C] text-xs font-semibold hover:underline flex items-center gap-1 cursor-pointer pt-0.5"
                                >
                                    + Add CP Firm
                                </button>
                            )}
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-[#60337C] uppercase tracking-tight">Executive Name</label>
                            <Input
                                placeholder={t.execName}
                                className="bg-white border-gray-200 h-11 rounded-xl focus:ring-[#60337C]/20"
                                value={formData.cpExec}
                                onChange={(e) => setFormData(prev => ({ ...prev, cpExec: e.target.value.replace(/[^a-zA-Z\s]/g, '') }))}
                                disabled={isReadOnly}
                            />
                        </div>

                        <div className="md:col-span-2 space-y-1.5">
                            <label className="text-[10px] font-bold text-[#60337C] uppercase tracking-tight">CP Phone Number</label>
                            <div className="flex gap-4">
                                <div className="w-24 bg-white border border-gray-200 rounded-xl flex items-center justify-center gap-2 text-xs font-bold">
                                    <span>🇮🇳</span> +91
                                </div>
                                <Input
                                    placeholder={translations[language].personalInfo.phone}
                                    className="flex-1 bg-white border-gray-200 h-11 rounded-xl focus:ring-[#60337C]/20"
                                    value={formData.cpPhone}
                                    onChange={(e) => handleNumericChange('cpPhone', e.target.value)}
                                    disabled={isReadOnly}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-4 select-none bg-purple-50/20 p-4 rounded-2xl border border-purple-100/30">
                <button
                    type="button"
                    onClick={() => !isReadOnly && setConsent(!consent)}
                    disabled={isReadOnly}
                    className={cn(
                        "w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300",
                        consent ? "bg-[#60337C] border-[#60337C] scale-110 shadow-sm" : cn("bg-white border-gray-300", !isReadOnly && "hover:border-[#60337C]")
                    )}
                >
                    {consent && <Check className="text-white w-3 h-3 animate-in zoom-in-50" />}
                </button>
                <p
                    className={cn("text-xs text-gray-500 font-medium leading-relaxed", !isReadOnly && "cursor-pointer")}
                    onClick={() => !isReadOnly && setConsent(!consent)}
                >
                    {t.consent}<span className="text-red-500 ml-1">*</span>
                </p>
            </div>

            {/* Signature */}
            <div className="flex justify-end">
                <div className="w-64 space-y-2">
                    <label className="text-xs font-bold text-[#60337C]">{t.signature}<span className="text-red-500">*</span></label>

                    {!signature ? (
                        <div
                            onClick={() => !isReadOnly && setIsSignatureOpen(true)}
                            className={cn(
                                "h-24 bg-[#FAFAFA] border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-xs transition-all",
                                isReadOnly ? "cursor-default opacity-60" : "cursor-pointer hover:bg-gray-100 hover:border-[#60337C]"
                            )}
                        >
                            {isReadOnly ? 'No signature captured' : t.tapToSign}
                        </div>
                    ) : (
                        <div className="relative h-24 bg-white border border-gray-200 rounded-lg overflow-hidden group shadow-sm">
                            <img
                                src={signature}
                                alt="Signature"
                                className="w-full h-full object-contain cursor-default"
                            />
                            {!isReadOnly && (
                                <button
                                    onClick={() => setSignature(null)}
                                    className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                                    title="Remove Signature"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Signature Modal */}
            <Dialog open={isSignatureOpen} onOpenChange={setIsSignatureOpen}>
                <DialogContent className="sm:max-w-md rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-[#60337C] font-bold">{t.signature}</DialogTitle>
                    </DialogHeader>
                    <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 p-1 shadow-inner">
                        <SignatureCanvas
                            ref={sigCanvas}
                            penColor="black"
                            canvasProps={{
                                width: 440,
                                height: 200,
                                className: 'cursor-crosshair'
                            }}
                            backgroundColor="white"
                        />
                    </div>
                    <DialogFooter className="flex justify-between sm:justify-between items-center w-full gap-4 pt-4">
                        <Button type="button" variant="ghost" size="sm" onClick={clearSignature} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                            <Trash2 className="w-4 h-4 mr-2" />
                            {tc.clear}
                        </Button>
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsSignatureOpen(false)} className="rounded-lg">{tc.cancel}</Button>
                            <Button type="button" onClick={saveSignature} className="bg-[#60337C] hover:bg-[#3d184a] text-white rounded-lg px-6">{t.saveSignature}</Button>
                        </div>
                    </DialogFooter>
                </DialogContent>
            </Dialog>


            {/* Footer Actions */}
            <div className="flex justify-between items-center mt-12 pt-6 border-t border-gray-100">
                <Button onClick={onBack} variant="ghost" className="text-muted-foreground hover:text-[#60337C]">{tc.back}</Button>
                <div className="flex flex-col items-end gap-2">
                    {!isReadOnly && !isStepValid() && (
                        <p className="text-[10px] text-red-500 font-bold animate-pulse">Required: Select Source, Consent & Sign</p>
                    )}
                    <Button
                        onClick={() => onNext({ ...formData, selectedSources, showChannelPartner, signature, consent })}
                        disabled={isReadOnly ? false : (!isStepValid() || !!isSubmitting)}
                        className={cn(
                            "bg-[#60337C] hover:bg-[#3d184a] text-white rounded-xl px-10 py-6 text-sm font-bold transition-all shadow-lg active:scale-95",
                            (!isReadOnly && (!isStepValid() || isSubmitting)) && "opacity-50 cursor-not-allowed bg-gray-400 grayscale shadow-none"
                        )}
                    >
                        {isReadOnly ? 'Close' : (isSubmitting ? 'Submitting...' : tc.continue)}
                    </Button>
                </div>
            </div>
            {/* Add Channel Partner Modal */}
            <AddChannelPartnerModal
                open={isAddCPModalOpen}
                onOpenChange={setIsAddCPModalOpen}
                onSuccess={handleCPSuccess}
            />
        </div>
    );
};

export default FeedbackStep;
