import { Users, Phone, Briefcase, MapPin } from 'lucide-react';
import { Label } from '@/components/ui/label';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import DetailItem from './DetailItem';

export interface LeadDetails {
    friendlyId?: string;
    customerName?: string;
    createdBy?: {
        name?: string;
        email?: string;
    } | null;
    createdByEmail?: string | null;
    phone?: string;
    email?: string;
    nationality?: string;
    age?: string | number;
    maritalStatus?: string;
    spouseName?: string;
    spousePhone?: string;
    aadhar?: string;
    workType?: string;
    jobTitle?: string;
    orgName?: string;
    companyType?: string;
    residenceType?: string;
    location?: string;
    city?: string;
    subLocation?: string;
    pinCode?: string;
    address?: string;
    purpose?: string;
    config?: string;
    budget?: string;
    possession?: string;
    floor?: string;
    view?: string;
    source?: string;
    sourcesList?: string;
    cpFirm?: string;
    cpPhone?: string;
    signature?: string;
    createdAt: string;
}

interface LeadDetailsSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    isLoading: boolean;
    leadDetails: LeadDetails | null;
}

const LeadDetailsSheet = ({
    open,
    onOpenChange,
    isLoading,
    leadDetails,
}: LeadDetailsSheetProps) => {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="sm:max-w-xl overflow-y-auto">
                <SheetHeader className="pb-6 border-b">
                    <SheetTitle className="text-2xl font-bold flex items-center gap-2">
                        {isLoading ? 'Loading Details...' : leadDetails?.customerName}
                    </SheetTitle>
                    <SheetDescription>
                        Full lead profile and inquiry details
                    </SheetDescription>
                </SheetHeader>

                {isLoading ? (
                    <div className="space-y-4 py-8">
                        <div className="h-8 bg-slate-100 animate-pulse rounded w-3/4"></div>
                        <div className="h-32 bg-slate-100 animate-pulse rounded"></div>
                        <div className="h-32 bg-slate-100 animate-pulse rounded"></div>
                    </div>
                ) : (
                    <div className="py-6 space-y-8">
                        {/* Personal Info */}
                        <section className="space-y-4">
                            <h3 className="font-semibold text-lg flex items-center gap-2 border-l-4 border-primary pl-3">
                                Personal Information
                            </h3>
                            <div className="grid grid-cols-2 gap-y-4 text-sm">
                                <DetailItem label="Full Name" value={leadDetails?.customerName} />
                                <DetailItem label="Lead ID" value={leadDetails?.friendlyId} />
                                <DetailItem
                                    label="Captured By"
                                    value={
                                        leadDetails?.createdBy?.name
                                            ? `${leadDetails.createdBy.name} (${leadDetails.createdBy.email || leadDetails.createdByEmail})`
                                            : leadDetails?.createdByEmail || 'Direct / Walk-in'
                                    }
                                    icon={<Users className="h-3 w-3" />}
                                />
                                <DetailItem label="Phone" value={leadDetails?.phone} icon={<Phone className="h-3 w-3" />} />
                                <DetailItem label="Email" value={leadDetails?.email} />
                                <DetailItem label="Nationality" value={leadDetails?.nationality} />
                                <DetailItem label="Age" value={leadDetails?.age} />
                                <DetailItem label="Marital Status" value={leadDetails?.maritalStatus} />
                                {leadDetails?.maritalStatus?.toLowerCase() === 'married' && (
                                    <>
                                        <DetailItem label="Spouse Name" value={leadDetails?.spouseName} />
                                        <DetailItem label="Spouse Phone" value={leadDetails?.spousePhone} />
                                    </>
                                )}
                                <DetailItem label="Aadhar" value={leadDetails?.aadhar} />
                            </div>
                        </section>

                        {/* Professional Info */}
                        <section className="space-y-4">
                            <h3 className="font-semibold text-lg flex items-center gap-2 border-l-4 border-primary pl-3">
                                Work & Contact
                            </h3>
                            <div className="grid grid-cols-2 gap-y-4 text-sm">
                                <DetailItem label="Occupation" value={leadDetails?.workType} icon={<Briefcase className="h-3 w-3" />} />
                                <DetailItem label="Job Title" value={leadDetails?.jobTitle} />
                                <DetailItem label="Organization" value={leadDetails?.orgName} />
                                <DetailItem label="Company Type" value={leadDetails?.companyType} />
                                <DetailItem label="Residence Type" value={leadDetails?.residenceType} />
                                <DetailItem label="Location" value={leadDetails?.location} icon={<MapPin className="h-3 w-3" />} />
                                <DetailItem label="City" value={leadDetails?.city} />
                                <DetailItem label="Sub Location" value={leadDetails?.subLocation} />
                                <DetailItem label="Pin Code" value={leadDetails?.pinCode} />
                            </div>
                            <div className="text-sm mt-2">
                                <Label className="text-muted-foreground">Full Address</Label>
                                <p className="mt-1 bg-slate-50 p-3 rounded-lg border">{leadDetails?.address || 'No address provided'}</p>
                            </div>
                        </section>

                        {/* Property Interest */}
                        <section className="space-y-4">
                            <h3 className="font-semibold text-lg flex items-center gap-2 border-l-4 border-primary pl-3">
                                Property Preferences
                            </h3>
                            <div className="grid grid-cols-2 gap-y-4 text-sm">
                                <DetailItem label="Purpose" value={leadDetails?.purpose} />
                                <DetailItem label="Configuration" value={leadDetails?.config} />
                                <DetailItem label="Budget" value={leadDetails?.budget} />
                                <DetailItem label="Possession" value={leadDetails?.possession} />
                                <DetailItem label="Floor Preference" value={leadDetails?.floor} />
                                <DetailItem label="View Preference" value={leadDetails?.view} />
                            </div>
                        </section>

                        {/* Source Details */}
                        <section className="space-y-4">
                            <h3 className="font-semibold text-lg flex items-center gap-2 border-l-4 border-primary pl-3">
                                Acquisition
                            </h3>
                            <div className="grid grid-cols-2 gap-y-4 text-sm">
                                <DetailItem label="Primary Source" value={leadDetails?.source} />
                                <DetailItem label="Specific Sub-source" value={leadDetails?.sourcesList} />
                                {leadDetails?.source === 'CHANNEL_PARTNER' && (
                                    <>
                                        <DetailItem label="CP Firm" value={leadDetails?.cpFirm} />
                                        <DetailItem label="CP Contact" value={leadDetails?.cpPhone} />
                                    </>
                                )}
                            </div>
                        </section>

                        {/* Signature */}
                        {leadDetails?.signature && (
                            <section className="space-y-4 pb-12">
                                <h3 className="font-semibold text-lg flex items-center gap-2 border-l-4 border-primary pl-3">
                                    Consent & Signature
                                </h3>
                                <div className="bg-slate-50 p-4 rounded-lg border flex flex-col items-center">
                                    <img src={leadDetails.signature} alt="Lead Signature" className="max-h-40 bg-white border rounded" />
                                    <p className="text-xs text-muted-foreground mt-2 italic text-center">
                                        Digitally signed on {new Date(leadDetails.createdAt).toLocaleString()}
                                    </p>
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
};

export default LeadDetailsSheet;
