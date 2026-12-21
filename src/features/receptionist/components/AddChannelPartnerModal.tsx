import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Handshake, Check, Loader2, UploadCloud, X } from 'lucide-react';
import api from '@/lib/api';
import { getApiErrorMessage } from '@/lib/utils';
import { toast } from 'sonner';

interface AddChannelPartnerModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: (cpData: { cpName: string; firmName: string; phone: string; reraNumber?: string }) => void;
}

export const AddChannelPartnerModal: React.FC<AddChannelPartnerModalProps> = ({ open, onOpenChange, onSuccess }) => {
    const [cpName, setCpName] = useState('');
    const [firmName, setFirmName] = useState('');
    const [reraNumber, setReraNumber] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [visitingCard, setVisitingCard] = useState<string | null>(null);
    const [visitingCardName, setVisitingCardName] = useState<string | null>(null);
    const [location, setLocation] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setVisitingCardName(file.name);
        const reader = new FileReader();
        reader.onloadend = () => {
            setVisitingCard(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const removeVisitingCard = () => {
        setVisitingCard(null);
        setVisitingCardName(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const resetForm = () => {
        setCpName('');
        setFirmName('');
        setReraNumber('');
        setPhone('');
        setEmail('');
        setVisitingCard(null);
        setVisitingCardName(null);
        setLocation('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async () => {
        if (!cpName || !firmName || !phone || !email) {
            toast.error('Please fill in all required fields.');
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await api.post('/cps', {
                cpName,
                firmName,
                reraNumber,
                phone,
                email,
                visitingCard,
                location
            });

            toast.success('Channel Partner registered successfully!');
            const createdCp = response.data?.cp || { cpName, firmName, phone, reraNumber };
            if (onSuccess) {
                onSuccess(createdCp);
            }
            resetForm();
            onOpenChange(false);
        } catch (error: unknown) {
            console.error('Registration error:', error);
            toast.error(getApiErrorMessage(error, 'Failed to register Channel Partner'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(val) => { if (!val) resetForm(); onOpenChange(val); }}>
            <DialogContent className="sm:max-w-[440px] p-0 gap-0 overflow-hidden bg-white rounded-2xl shadow-2xl">
                {/* Header */}
                <DialogHeader className="px-6 py-5 bg-[#FFF9F2] border-b border-[#FFE8D5] flex flex-row items-center gap-3 space-y-0">
                    <Handshake className="w-6 h-6 text-[#FF5500]" />
                    <DialogTitle className="text-xl font-bold text-gray-900">Add Channel Partner</DialogTitle>
                </DialogHeader>

                <div className="px-6 py-5 space-y-4 max-h-[80vh] overflow-y-auto">

                    {/* CP Executive Name */}
                    <div className="space-y-1.5">
                        <Label htmlFor="cpName" className="text-sm font-semibold text-gray-800">
                            CP Executive Name<span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="cpName"
                            placeholder="Enter CP executive name"
                            value={cpName}
                            onChange={(e) => setCpName(e.target.value)}
                            className="bg-gray-50 border-gray-200 h-11 rounded-xl focus:ring-[#FF5500]/20 focus:border-[#FF5500]"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* CP Firm Name */}
                    <div className="space-y-1.5">
                        <Label htmlFor="firmName" className="text-sm font-semibold text-gray-800">
                            CP Firm Name<span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="firmName"
                            placeholder="Enter firm name"
                            value={firmName}
                            onChange={(e) => setFirmName(e.target.value)}
                            className="bg-gray-50 border-gray-200 h-11 rounded-xl focus:ring-[#FF5500]/20 focus:border-[#FF5500]"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* RERA Number */}
                    <div className="space-y-1.5">
                        <Label htmlFor="reraNumber" className="text-sm font-semibold text-gray-800">
                            RERA Number<span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="reraNumber"
                            placeholder="Enter RERA number"
                            value={reraNumber}
                            onChange={(e) => setReraNumber(e.target.value)}
                            className="bg-gray-50 border-gray-200 h-11 rounded-xl focus:ring-[#FF5500]/20 focus:border-[#FF5500]"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Phone Number with country code */}
                    <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-sm font-semibold text-gray-800">
                            Phone Number<span className="text-red-500">*</span>
                        </Label>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-1.5 px-3 h-11 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 shrink-0">
                                <span className="text-base">🇮🇳</span>
                                <span>+91</span>
                            </div>
                            <Input
                                id="phone"
                                placeholder="Enter phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                className="flex-1 bg-gray-50 border-gray-200 h-11 rounded-xl focus:ring-[#FF5500]/20 focus:border-[#FF5500]"
                                disabled={isSubmitting}
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-sm font-semibold text-gray-800">
                            Email<span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-gray-50 border-gray-200 h-11 rounded-xl focus:ring-[#FF5500]/20 focus:border-[#FF5500]"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Visiting Card Upload */}
                    <div className="space-y-1.5">
                        <Label className="text-sm font-semibold text-gray-800">Visiting Card</Label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*,.pdf"
                            className="hidden"
                            onChange={handleFileChange}
                            disabled={isSubmitting}
                        />
                        {!visitingCard ? (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isSubmitting}
                                className="w-full h-11 flex items-center gap-2.5 px-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-[#FF5500]/40 hover:bg-orange-50/30 transition-all cursor-pointer"
                            >
                                <UploadCloud className="w-4 h-4 text-gray-400 shrink-0" />
                                Upload visiting card
                            </button>
                        ) : (
                            <div className="w-full h-11 flex items-center justify-between gap-2 px-4 bg-orange-50 border border-[#FF5500]/20 rounded-xl">
                                <div className="flex items-center gap-2 min-w-0">
                                    <UploadCloud className="w-4 h-4 text-[#FF5500] shrink-0" />
                                    <span className="text-sm text-gray-700 font-medium truncate">{visitingCardName}</span>
                                </div>
                                <button
                                    onClick={removeVisitingCard}
                                    className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                                    type="button"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Location (unchanged, kept as-is) */}
                    <div className="space-y-1.5">
                        <Label htmlFor="location" className="text-sm font-semibold text-gray-800">
                            Location
                        </Label>
                        <Input
                            id="location"
                            placeholder="Enter location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="bg-gray-50 border-gray-200 h-11 rounded-xl focus:ring-[#FF5500]/20 focus:border-[#FF5500]"
                            disabled={isSubmitting}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2 pb-1">
                        <Button
                            variant="secondary"
                            className="flex-1 h-12 text-base font-semibold rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all"
                            onClick={() => { resetForm(); onOpenChange(false); }}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button
                            className="flex-1 h-12 bg-[#FF5500] hover:bg-[#E04B00] text-white text-base font-semibold rounded-xl gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
                            onClick={handleSubmit}
                            disabled={!cpName || !firmName || !phone || !email || isSubmitting}
                        >
                            {isSubmitting ? (
                                <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                            ) : (
                                <>
                                    <Check className="w-5 h-5" strokeWidth={2.5} />
                                    Register CP
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};
