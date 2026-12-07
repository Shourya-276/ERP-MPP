import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import PersonalInfoStep from './steps/PersonalInfoStep';
import ContactWorkInfoStep from './steps/ContactWorkInfoStep';
import PropertyDetailsStep from './steps/PropertyDetailsStep';
import FeedbackStep from './steps/FeedbackStep';
import ThankYouStep from './steps/ThankYouStep';
import { translations, Language } from './translations';
import api from '@/lib/api';
import axios from 'axios';
import { toast } from 'sonner';
import { addToQueue } from '@/lib/offlineLeadQueue';
import { useNetworkStatus } from '@/contexts/NetworkStatusContext';
import OfflineStatusBanner from '@/components/OfflineStatusBanner';
import { LeadFormData } from './types';

const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
};

const NewLeadForm: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const { refreshPendingCount } = useNetworkStatus();

    const [currentStep, setCurrentStep] = useState(1);
    const [language, setLanguage] = useState<Language>('en');

    const preFilledData = location.state?.preFilledData;
    const isReadOnly = location.state?.isReadOnly || false;

    // Centralized form data — maps all DB fields so every step pre-fills correctly
    const [formData, setFormData] = useState<LeadFormData>({
        // ── Step 1: Personal Info ──────────────────────────────────────────────
        title:          preFilledData?.title        || '',
        firstName:      preFilledData?.firstName    || '',
        middleName:     preFilledData?.middleName   || '',
        lastName:       preFilledData?.lastName     || '',
        email:          preFilledData?.email        || '',
        phone:          preFilledData?.phone        || '',
        gender:         preFilledData?.gender       || '',
        age:            preFilledData?.age          || '',
        nationality:    preFilledData?.nationality  || '',
        aadhar:         preFilledData?.aadhar       || '',
        maritalStatus:  preFilledData?.maritalStatus || '',
        dob:            preFilledData?.dob          || getTodayDateString(),
        spouseName:     preFilledData?.spouseName   || '',
        spousePhone:    preFilledData?.spousePhone  || '',

        // ── Step 2: Contact & Work Info ────────────────────────────────────────
        residenceType:       preFilledData?.residenceType       || 'Owned',
        address:             preFilledData?.address             || '',
        location:            preFilledData?.location            || '',
        city:                preFilledData?.city                || '',
        subLocation:         preFilledData?.subLocation         || '',
        pinCode:             preFilledData?.pinCode             || '',
        workType:            preFilledData?.workType            || 'Salaried',
        jobTitle:            preFilledData?.jobTitle            || '',
        orgName:             preFilledData?.orgName             || '',
        companyType:         preFilledData?.companyType         || '',
        businessType:        preFilledData?.businessType        || '',
        yearsInBusiness:     preFilledData?.yearsInBusiness     || '',
        fieldOfWork:         preFilledData?.fieldOfWork         || '',
        yearsOfExperience:   preFilledData?.yearsOfExperience   || '',
        prevOccupation:      preFilledData?.prevOccupation      || '',
        yearsSinceRetirement: preFilledData?.yearsSinceRetirement || '',
        department:          preFilledData?.department          || '',
        designation:         preFilledData?.designation         || '',
        yearsOfService:      preFilledData?.yearsOfService      || '',

        // ── Step 3: Property Details ───────────────────────────────────────────
        purpose:    preFilledData?.purpose    || '',
        config:     preFilledData?.config     || '',
        budget:     preFilledData?.budget     || '',
        possession: preFilledData?.possession || '',
        floor:      preFilledData?.floor      || '',
        view:       preFilledData?.view       || '',

        // ── Step 4: Feedback & Sources ─────────────────────────────────────────
        source:             preFilledData?.source             || 'WALK_IN',
        // selectedSources is reconstructed by IpadSearch from sourcesList before navigation
        selectedSources:    preFilledData?.selectedSources   || [],
        showChannelPartner: preFilledData?.showChannelPartner || false,
        refName:            preFilledData?.refName            || '',
        refContact:         preFilledData?.refContact         || '',
        cpFirm:             preFilledData?.cpFirm             || '',
        cpExec:             preFilledData?.cpExec             || '',
        cpPhone:            preFilledData?.cpPhone            || '',
        signature:          preFilledData?.signature          || null,
        consent:            preFilledData?.consent            ?? true,

        // ── Internal ───────────────────────────────────────────────────────────
        friendlyId: preFilledData?.friendlyId || ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isOfflineSave, setIsOfflineSave] = useState(false);

    const t = translations[language];

    const steps = [
        { number: 1, label: t.common.personalInfo },
        { number: 2, label: t.common.contactWorkInfo },
        { number: 3, label: t.common.propertyDetails },
        { number: 4, label: t.common.feedback },
    ];

    const updateData = (newData: Partial<LeadFormData>) => {
        setFormData((prev) => ({ ...prev, ...newData }));
    };

    const handleNext = (stepData?: Partial<LeadFormData>) => {
        if (stepData) {
            updateData(stepData);
        }

        if (currentStep === 4) {
            if (isReadOnly) {
                if (user?.role === 'RECEPTIONIST_2') {
                    navigate('/receptionist/ipad-view');
                } else {
                    navigate('/receptionist');
                }
            } else {
                submitForm(stepData);
            }
        } else {
            setCurrentStep((prev) => Math.min(prev + 1, 5));
        }
    };

    const handleBack = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 1));
    };

    /** Reset form completely so the receptionist can start a new enquiry */
    const resetForm = () => {
        setFormData({
            firstName: '',
            lastName: '',
            middleName: '',
            email: '',
            phone: '',
            gender: '',
            age: '',
            nationality: '',
            aadhar: '',
            maritalStatus: '',
            dob: getTodayDateString(),
            occupation: '',
            city: '',
            source: 'WALK_IN',
            purpose: 'Site Visit',
            friendlyId: '',
        });
        setIsOfflineSave(false);
        setIsSubmitting(false);
        setCurrentStep(1);
    };

    const submitForm = async (finalData?: Partial<LeadFormData>) => {
        setIsSubmitting(true);
        try {
            // Use finalData to avoid stale state issues in the final step
            const dataToSubmit: LeadFormData = finalData ? { ...formData, ...finalData } : { ...formData };
            if (user?.email && !dataToSubmit.createdByEmail) {
                dataToSubmit.createdByEmail = user.email;
            }
            const isUpdate = !!dataToSubmit.friendlyId;

            let response;
            if (isUpdate) {
                try {
                    response = await api.patch(`/leads/${dataToSubmit.friendlyId}`, dataToSubmit);
                    toast.success('Lead updated successfully!');
                } catch (patchError: unknown) {
                    if (axios.isAxiosError(patchError) && patchError.response?.status === 404) {
                        // If friendlyId was not found in DB, fallback to creating a new lead
                        response = await api.post('/leads', dataToSubmit);
                        toast.success('Lead created successfully!');
                    } else {
                        throw patchError;
                    }
                }
            } else {
                response = await api.post('/leads', dataToSubmit);
                toast.success('Lead created successfully!');
            }

            updateData({ friendlyId: response.data.lead.friendlyId });
            setIsOfflineSave(false);
            setCurrentStep(5); // Show Thank You
        } catch (error: unknown) {
            console.error('Submission error:', error);

            // Network error (no response) or server/database down (5xx)
            const isOfflineError = !axios.isAxiosError(error) || !error.response || error.response.status >= 500;

            if (isOfflineError) {
                try {
                    const dataToSubmit = finalData ? { ...formData, ...finalData } : formData;
                    const offlineId = await addToQueue(dataToSubmit);
                    updateData({ friendlyId: `OFFLINE-${offlineId.slice(0, 6).toUpperCase()}` });
                    setIsOfflineSave(true);
                    setCurrentStep(5);
                    await refreshPendingCount();
                    toast.success('Lead saved offline. It will sync automatically when connected.', {
                        duration: 6000,
                    });
                } catch (offlineErr) {
                    console.error('Failed to save offline:', offlineErr);
                    toast.error('Failed to save lead. Please try again.');
                }
            } else {
                // Server responded with a validation error (e.g. duplicate phone) — do NOT save offline
                toast.error(error.response?.data?.error || 'Failed to save lead');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const isThankYouStep = currentStep === 5;

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <OfflineStatusBanner />
            <header className="bg-gradient-to-r from-[#2D1B4E] to-[#4A3066] py-6 px-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]"></div>
                <div className="w-full flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20">
                             <div className="w-5 h-5 border-2 border-white rounded-sm rotate-45"></div>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold tracking-tight">{t.common.customerEnquiryForm}</h1>
                            <p className="text-[10px] text-purple-200 uppercase tracking-widest font-bold">Megaplex Prime ERP</p>
                        </div>
                    </div>
                    
                    <button
                        onClick={() => {
                            if (user?.role === 'RECEPTIONIST_2') {
                                navigate('/receptionist/ipad-view');
                            } else {
                                navigate('/receptionist');
                            }
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-all backdrop-blur-md border border-white/10 active:scale-90"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="flex-1 w-full px-6 py-6 flex flex-col mx-auto xl:container">
                {!isThankYouStep && (
                    <>
                        {/* Top Bar with Back Button and Language Toggle */}
                        <div className="flex justify-between items-center mb-6 w-full max-w-4xl mx-auto px-4">
                            <button
                                onClick={handleBack}
                                disabled={currentStep === 1}
                                className={cn(
                                    "flex items-center gap-1.5 text-sm font-semibold transition-all px-3 py-1.5 rounded-xl border border-transparent",
                                    currentStep > 1
                                        ? "text-[#4A1D59] hover:bg-purple-50 hover:border-purple-200 active:scale-95 cursor-pointer"
                                        : "text-gray-300 cursor-not-allowed opacity-40"
                                )}
                            >
                                {t.common.back}
                            </button>

                            <div className="bg-gray-100/50 p-1 rounded-2xl flex relative z-30 border border-gray-100">
                                <button
                                    onClick={() => setLanguage('en')}
                                    className={cn(
                                        "px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all relative z-40",
                                        language === 'en'
                                            ? "bg-white text-[#4A1D59] shadow-sm"
                                            : "text-gray-400 hover:text-gray-600"
                                    )}
                                >
                                    English
                                </button>
                                <button
                                    onClick={() => setLanguage('mr')}
                                    className={cn(
                                        "px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all relative z-40",
                                        language === 'mr'
                                            ? "bg-white text-[#4A1D59] shadow-sm"
                                            : "text-gray-400 hover:text-gray-600"
                                    )}
                                >
                                    मराठी
                                </button>
                            </div>
                        </div>

                        <div className="mb-12 relative select-none w-full max-w-4xl mx-auto px-4">
                            <div className="absolute top-[20px] left-0 right-0 h-[3px] mx-8 z-0">
                                <div className="w-full h-full bg-gray-100 rounded-full"></div>
                                <div
                                    className="absolute top-0 left-0 h-full bg-[#4A1D59] transition-all duration-700 ease-in-out rounded-full shadow-[0_0_10px_rgba(74,29,89,0.3)]"
                                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                                ></div>
                            </div>

                            <div className="relative z-10 flex justify-between">
                                {steps.map((step) => (
                                    <div key={step.number} className="flex flex-col items-center gap-3">
                                        <div
                                            className={cn(
                                                "w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-500 border-2",
                                                currentStep >= step.number
                                                    ? "bg-[#4A1D59] border-[#4A1D59] text-white shadow-lg shadow-purple-200 scale-110"
                                                    : "bg-white border-gray-100 text-gray-300"
                                            )}
                                        >
                                            {step.number}
                                        </div>
                                        <span className={cn(
                                            "text-[10px] font-bold uppercase tracking-wider transition-colors duration-500",
                                            currentStep >= step.number ? "text-[#4A1D59] scale-105" : "text-gray-300"
                                        )}>
                                            {step.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                <div className="flex-1 bg-white">
                    {currentStep === 1 && (
                        <PersonalInfoStep
                            onNext={handleNext}
                            language={language}
                            initialData={formData}
                            isReadOnly={isReadOnly}
                        />
                    )}
                    {currentStep === 2 && (
                        <ContactWorkInfoStep
                            onNext={handleNext}
                            onBack={handleBack}
                            language={language}
                            initialData={formData}
                            isReadOnly={isReadOnly}
                        />
                    )}
                    {currentStep === 3 && (
                        <PropertyDetailsStep
                            onNext={handleNext}
                            onBack={handleBack}
                            language={language}
                            initialData={formData}
                            isReadOnly={isReadOnly}
                        />
                    )}
                    {currentStep === 4 && (
                        <FeedbackStep
                            onNext={handleNext}
                            onBack={handleBack}
                            language={language}
                            initialData={formData}
                            isSubmitting={isSubmitting}
                            isReadOnly={isReadOnly}
                        />
                    )}
                    {currentStep === 5 && (
                        <ThankYouStep
                            language={language}
                            leadId={formData.friendlyId}
                            isOffline={isOfflineSave}
                            onNewForm={resetForm}
                            firstName={formData.firstName}
                            lastName={formData.lastName}
                            title={formData.title}
                            onBackToDashboard={() => {
                                if (user?.role === 'RECEPTIONIST_2') {
                                    navigate('/receptionist/ipad-view');
                                } else {
                                    navigate('/receptionist');
                                }
                            }}
                        />
                    )}
                </div>
            </main>
        </div>
    );
};

export default NewLeadForm;
