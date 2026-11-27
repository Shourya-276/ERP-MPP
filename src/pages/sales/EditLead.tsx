import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  ChevronDown, 
  ChevronUp, 
  Camera, 
  Check, 
  X, 
  Plus,
  Briefcase,
  AlertTriangle,
  Upload,
  User,
  Building2,
  Phone,
  Mail,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const SectionHeader = ({ title, isOpen, onToggle }: { title: string; isOpen: boolean; onToggle: () => void }) => (
  <button 
    type="button"
    onClick={onToggle}
    className="w-full flex items-center justify-between p-6 bg-white rounded-t-[24px] border-b border-gray-50 group transition-all cursor-pointer"
  >
    <div className="flex items-center gap-3">
      {isOpen ? <ChevronDown className="w-5 h-5 text-[#371D45]" /> : <ChevronUp className="w-5 h-5 text-[#371D45]" />}
      <span className="text-lg font-black text-[#371D45] tracking-tight">{title}</span>
    </div>
  </button>
);

interface FormInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

const FormInput = ({ label, placeholder, value, onChange, type = "text", required, disabled, prefix, suffix }: FormInputProps) => (
  <div className="space-y-1.5 flex-1 min-w-[200px]">
    {label && (
      <label className="text-[11px] font-black text-[#371D45] uppercase tracking-wider flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <div className="relative flex items-center">
      {prefix && (
        <div className="absolute left-3 flex items-center gap-2 pr-3 border-r border-gray-200 text-xs font-bold text-[#371D45] z-10 pointer-events-none">
          {prefix}
        </div>
      )}
      <input 
        type={type}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          "w-full h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl px-4 text-sm font-medium text-[#371D45] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all",
          prefix && "pl-24",
          suffix && "pr-24",
          disabled && "bg-gray-100/70 text-gray-400 border-gray-200 cursor-not-allowed opacity-60"
        )}
      />
      {suffix && (
        <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10">
          {suffix}
        </div>
      )}
    </div>
  </div>
);

interface FormSelectProps {
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
  options: string[];
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

const FormSelect = ({ label, value, onChange, options, required, disabled, placeholder = "Select" }: FormSelectProps) => (
  <div className="space-y-1.5 flex-1 min-w-[200px]">
    {label && (
      <label className="text-[11px] font-black text-[#371D45] uppercase tracking-wider flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        disabled={disabled}
        className={cn(
          "w-full h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl px-4 text-sm font-medium text-[#371D45] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all pr-10",
          disabled && "bg-gray-100/70 text-gray-400 border-gray-200 cursor-not-allowed opacity-60",
          (!value || value === "Select" || value === "Select Type" || value === "Select Status") && "text-gray-400"
        )}
      >
        <option value="" disabled hidden>{placeholder}</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt} className="text-gray-800">{opt}</option>
        ))}
      </select>
      <ChevronDown className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  </div>
);

interface CheckboxGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}

const CheckboxGroup = ({ label, options, selected, onChange }: CheckboxGroupProps) => (
  <div className="space-y-4">
    <p className="text-sm font-black text-[#371D45] tracking-tight">{label}</p>
    <div className="flex flex-wrap gap-3">
      {options.map((opt: string) => {
        const isSelected = selected.includes(opt);
        return (
          <button 
            key={opt} 
            type="button"
            onClick={() => {
              if (isSelected) {
                onChange(selected.filter((item: string) => item !== opt));
              } else {
                onChange([...selected, opt]);
              }
            }}
            className={cn(
              "flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-bold transition-all cursor-pointer",
              isSelected 
                ? "bg-[#FBF8FF] border-[#371D45] text-[#371D45]" 
                : "bg-white border-gray-200 text-gray-600 hover:border-purple-200"
            )}
          >
            <div className={cn(
              "w-4 h-4 rounded-md border flex items-center justify-center transition-all",
              isSelected ? "bg-[#371D45] border-[#371D45]" : "border-gray-300"
            )}>
              {isSelected && <Check className="w-3 h-3 text-white" />}
            </div>
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  </div>
);

const SourceOption = ({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-bold transition-all cursor-pointer",
      selected 
        ? "border-[#371D45] bg-[#FBF8FF] text-[#371D45]" 
        : "border-gray-200 bg-white text-gray-600 hover:border-purple-200 hover:bg-purple-50/30"
    )}
  >
    <div className={cn(
      "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
      selected ? "border-[#371D45] bg-[#371D45]" : "border-gray-300"
    )}>
      {selected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
    </div>
    <span>{label}</span>
  </button>
);

const EditLeadPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Lead Info');
  const [openSections, setOpenSections] = useState({
    leadInfo: true,
    contactWork: false,
    enquiryInfo: false
  });

  // Lead Info State
  const [date, setDate] = useState('22-06-2026');
  const [title, setTitle] = useState('Mr');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [nationality, setNationality] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showDuplicateCard, setShowDuplicateCard] = useState(true);
  const [showAlternateNumber, setShowAlternateNumber] = useState(false);
  const [alternatePhone, setAlternatePhone] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [spouseName, setSpouseName] = useState('');
  const [spousePhone, setSpousePhone] = useState('');

  const handleMaritalStatusChange = (status: string) => {
    setMaritalStatus(status);
    if (status !== 'Married') {
      setSpouseName('');
      setSpousePhone('');
    }
  };

  // Contact & Work Info State
  const [residenceType, setResidenceType] = useState<string[]>(['Owned House']);
  const [currentAddress, setCurrentAddress] = useState('');
  const [location, setLocation] = useState('');
  const [subLocation, setSubLocation] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [workType, setWorkType] = useState('Salaried');
  
  // Salaried
  const [salariedJobTitle, setSalariedJobTitle] = useState('');
  const [salariedOrgName, setSalariedOrgName] = useState('');
  const [salariedCompanyType, setSalariedCompanyType] = useState('');

  // Self-employed
  const [selfEmployedBusinessType, setSelfEmployedBusinessType] = useState('');
  const [selfEmployedYears, setSelfEmployedYears] = useState('');

  // Freelancer
  const [freelanceField, setFreelanceField] = useState('');
  const [freelanceYears, setFreelanceYears] = useState('');

  // Retired
  const [retiredOccupation, setRetiredOccupation] = useState('');
  const [retiredYears, setRetiredYears] = useState('');

  // Government
  const [govDepartment, setGovDepartment] = useState('');
  const [govDesignation, setGovDesignation] = useState('');
  const [govYears, setGovYears] = useState('');

  // Enquiry Info State
  const [purpose, setPurpose] = useState(['Personal Stay']);
  const [config, setConfig] = useState(['1 BHK']);
  const [investment, setInvestment] = useState(['71-80 Lacs']);
  const [floor, setFloor] = useState(['Lower Level']);
  const [view, setView] = useState(['City View']);
  const [possession, setPossession] = useState(['2027']);

  const [leadSource, setLeadSource] = useState('Website');

  // Channel Partner State
  const [cpExecutiveName, setCpExecutiveName] = useState('');
  const [cpFirm, setCpFirm] = useState('');
  const [cpRera, setCpRera] = useState('');
  const [cpPhone, setCpPhone] = useState('');
  const [cpEmail, setCpEmail] = useState('');

  // Reference State
  const [referrerName, setReferrerName] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');

  const handleTabClick = (tab: string) => {
    const sectionMap: Record<string, string> = {
      'Lead Info': 'leadInfo',
      'Contact & Work Info': 'contactWork',
      'Enquiry Info': 'enquiryInfo'
    };
    const section = sectionMap[tab];
    setActiveTab(tab);
    setOpenSections({
      leadInfo: tab === 'Lead Info',
      contactWork: tab === 'Contact & Work Info',
      enquiryInfo: tab === 'Enquiry Info'
    });
  };

  const toggleSection = (section: 'leadInfo' | 'contactWork' | 'enquiryInfo', tab: string) => {
    if (openSections[section]) {
      setOpenSections(prev => ({ ...prev, [section]: false }));
      setActiveTab('');
    } else {
      setOpenSections({
        leadInfo: section === 'leadInfo',
        contactWork: section === 'contactWork',
        enquiryInfo: section === 'enquiryInfo'
      });
      setActiveTab(tab);
    }
  };

  const handleNextOrSave = () => {
    if (activeTab === 'Lead Info') {
      handleTabClick('Contact & Work Info');
    } else if (activeTab === 'Contact & Work Info') {
      handleTabClick('Enquiry Info');
    } else {
      navigate('/sales/leads');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header Bar */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 px-8 py-4 flex items-center justify-between border-b border-gray-100 shadow-xs">
        <div className="flex items-center gap-6">
          <button 
            type="button"
            onClick={() => navigate('/sales/leads')}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all active:scale-90"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          
        
          <h1 className="text-xl font-black text-[#371D45] tracking-tight">Create New Lead</h1>

          <div className="flex items-center bg-[#F1F5F9] p-1 rounded-full ml-4">
            {['Lead Info', 'Contact & Work Info', 'Enquiry Info'].map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabClick(tab)}
                className={cn(
                  "px-6 py-2 rounded-full text-xs font-black transition-all cursor-pointer",
                  activeTab === tab ? "bg-[#FFF6D8] text-[#371D45] shadow-xs" : "text-gray-400 hover:text-gray-600"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Section 1: Lead Info */}
        <div className="bg-white rounded-[32px] shadow-xs border border-gray-100 overflow-hidden">
          <SectionHeader 
            title="Lead Information" 
            isOpen={openSections.leadInfo} 
            onToggle={() => toggleSection('leadInfo', 'Lead Info')} 
          />
          {openSections.leadInfo && (
            <div className="p-8 space-y-6">
              {/* Date */}
              <div className="w-full max-w-sm">
                <FormInput 
                  label="Date" 
                  value={date} 
                  onChange={setDate} 
                  required 
                />
              </div>

              {/* Title, First Name, Middle Name, Last Name */}
              <div className="flex flex-wrap gap-6">
                <FormSelect 
                  label="Title"
                  value={title}
                  onChange={setTitle}
                  options={['Mr', 'Mrs', 'Ms', 'Dr']}
                  required
                />
                <FormInput 
                  label="First Name" 
                  placeholder="Enter first name" 
                  value={firstName}
                  onChange={setFirstName}
                  required 
                />
                <FormInput 
                  label="Middle Name" 
                  placeholder="Enter middle name" 
                  value={middleName}
                  onChange={setMiddleName}
                />
                <FormInput 
                  label="Last Name" 
                  placeholder="Enter last name" 
                  value={lastName}
                  onChange={setLastName}
                  required 
                />
              </div>

              {/* Gender, Age, Nationality */}
              <div className="flex flex-wrap gap-6">
                <FormSelect 
                  label="Gender"
                  value={gender}
                  onChange={setGender}
                  options={['Male', 'Female', 'Other']}
                  required
                  placeholder="Select"
                />
                <FormInput 
                  label="Age" 
                  placeholder="Enter age" 
                  value={age}
                  onChange={setAge}
                  required 
                />
                <FormSelect 
                  label="Nationality"
                  value={nationality}
                  onChange={setNationality}
                  options={['Indian', 'American', 'British', 'Canadian', 'Other']}
                  required
                  placeholder="Select"
                />
              </div>

              {/* Email Address */}
              <FormInput 
                label="Email Address" 
                placeholder="example@email.com" 
                value={email}
                onChange={setEmail}
                required 
              />

              {/* Phone Number with Verify Button */}
              <div className="flex flex-wrap gap-6 items-end">
                <FormInput 
                  label="Phone Number" 
                  placeholder="0000000000" 
                  value={phone}
                  onChange={setPhone}
                  required 
                  prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                  suffix={
                    <button 
                      type="button"
                      className="h-9 px-5 bg-[#371D45] hover:bg-[#25132F] text-white font-bold text-xs rounded-lg transition-all shadow-xs cursor-pointer"
                    >
                      Verify
                    </button>
                  }
                />
              </div>

              {/* Duplicate Lead Card */}
              {showDuplicateCard && (
                <div className="bg-[#FFFDE6] border border-[#FDE047] rounded-2xl p-5 relative transition-all animate-in fade-in duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-[#92400E] font-bold text-sm">
                      <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                      <span>Possible Duplicate Lead Found</span>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setShowDuplicateCard(false)} 
                      className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-black/5 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="bg-white rounded-xl p-5 border border-gray-100/80 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-black text-[#371D45] text-base">Rahul Verma</h4>
                        <p className="text-xs font-bold text-gray-400">Lead ID: LD-10452</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-1.5 text-xs">
                      <div>
                        <span className="text-gray-400 font-bold">Phone: </span>
                        <span className="font-extrabold text-gray-800">934137483121</span>
                      </div>
                      <div>
                        <span className="text-gray-400 font-bold">Status: </span>
                        <span className="font-extrabold text-[#F97316]">Warm</span>
                      </div>
                      <div>
                        <span className="text-gray-400 font-bold">Source: </span>
                        <span className="font-extrabold text-gray-800">Website</span>
                      </div>
                    </div>

                    <button 
                      type="button"
                      className="w-full mt-2 py-3 bg-[#371D45] hover:bg-[#25132F] text-white font-black text-sm rounded-xl transition-all shadow-xs active:scale-[0.99] cursor-pointer"
                    >
                      View Existing Lead
                    </button>
                  </div>
                </div>
              )}

              {/* Add Alternate Number */}
              <div>
                {!showAlternateNumber ? (
                  <button
                    type="button"
                    onClick={() => setShowAlternateNumber(true)}
                    className="text-[11px] font-black text-[#371D45] uppercase tracking-wider hover:text-purple-600 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add alternate number
                  </button>
                ) : (
                  <FormInput 
                    label="Alternate Number" 
                    placeholder="0000000000" 
                    value={alternatePhone}
                    onChange={setAlternatePhone}
                    prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                  />
                )}
              </div>

              {/* Marital Status & Spouse Details */}
              <div className="flex flex-wrap gap-6 pt-2">
                <FormSelect 
                  label="Marital Status"
                  value={maritalStatus}
                  onChange={handleMaritalStatusChange}
                  options={['Single', 'Married', 'Divorced', 'Widowed']}
                  placeholder="Select Status"
                />
                <FormInput 
                  label="Spouse Name" 
                  placeholder="Enter spouse name"
                  value={spouseName}
                  onChange={setSpouseName}
                  disabled={maritalStatus !== 'Married'}
                />
                <FormInput 
                  label="Spouse Phone Number" 
                  placeholder="Enter phone number"
                  value={spousePhone}
                  onChange={setSpousePhone}
                  disabled={maritalStatus !== 'Married'}
                  prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                />
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Contact & Work Info */}
        <div className="bg-white rounded-[32px] shadow-xs border border-gray-100 overflow-hidden">
          <SectionHeader 
            title="Contact & Work Info" 
            isOpen={openSections.contactWork} 
            onToggle={() => toggleSection('contactWork', 'Contact & Work Info')} 
          />
          {openSections.contactWork && (
            <div className="p-8 space-y-8">

              {/* Contact & Work Information */}
              <div className="space-y-6">
                <h3 className="text-base font-black text-[#371D45] tracking-tight">Contact &amp; Work Information</h3>

                {/* Residence Type */}
                <div className="space-y-3">
                  <p className="text-sm font-black text-[#371D45]">What is your current residence type?</p>
                  <div className="flex flex-wrap gap-3">
                    {['Owned House', 'Rented House'].map(type => {
                      const isSelected = residenceType.includes(type);
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setResidenceType(residenceType.filter(t => t !== type));
                            } else {
                              setResidenceType([...residenceType, type]);
                            }
                          }}
                          className={cn(
                            "flex items-center gap-3 px-5 py-2.5 rounded-xl border text-sm font-bold transition-all cursor-pointer",
                            isSelected
                              ? "bg-[#371D45] text-white border-[#371D45]"
                              : "bg-white text-gray-600 border-gray-200 hover:border-purple-200"
                          )}
                        >
                          <div className={cn(
                            "w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-all",
                            isSelected ? "bg-white border-white" : "border-gray-400"
                          )}>
                            {isSelected && <Check className="w-3 h-3 text-[#371D45]" />}
                          </div>
                          <span>{type}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Current Address */}
                <div className="space-y-1.5">
                  <label className="text-sm font-black text-[#371D45]">Share Your Current Address:</label>
                  <textarea
                    value={currentAddress}
                    onChange={e => setCurrentAddress(e.target.value)}
                    placeholder="Enter your complete address"
                    rows={3}
                    className="w-full bg-[#FBF8FF] border border-gray-200/80 rounded-xl px-4 py-3 text-sm font-medium text-[#371D45] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                  />
                </div>

                {/* Location & Sub Location */}
                <div className="flex flex-wrap gap-6">
                  <FormInput
                    label="Location"
                    placeholder="Enter location"
                    value={location}
                    onChange={setLocation}
                  />
                  <FormInput
                    label="Sub Location"
                    placeholder="Enter sub location"
                    value={subLocation}
                    onChange={setSubLocation}
                  />
                </div>

                {/* City & Pin Code */}
                <div className="flex flex-wrap gap-6">
                  <FormInput
                    label="City"
                    placeholder="Enter city"
                    value={city}
                    onChange={setCity}
                  />
                  <FormInput
                    label="Pin Code"
                    placeholder="Enter pin code"
                    value={pinCode}
                    onChange={setPinCode}
                  />
                </div>
              </div>

              {/* Work Type Pills */}
              <div className="space-y-3">
                <p className="text-xs font-black text-[#371D45] uppercase tracking-wider">
                  Describe Your Work Type <span className="text-red-500">*</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    'Salaried', 
                    'Self-employed', 
                    'Freelancer', 
                    'Retired', 
                    'Government'
                  ].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setWorkType(type)}
                      className={cn(
                        "px-6 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer border",
                        workType === type 
                          ? "bg-[#371D45] text-white border-[#371D45] shadow-xs" 
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Work Form Card */}
              <div className="bg-[#FBF8FF]/50 border border-purple-100 rounded-[24px] p-6 space-y-5 transition-all">
                {workType === 'Salaried' && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#371D45] rounded-full inline-block"></span>
                      <h4 className="text-xs font-black text-[#371D45] uppercase tracking-wider">SALARIED DETAILS</h4>
                    </div>
                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="Job Title" 
                        placeholder="e.g. Software Engineer" 
                        value={salariedJobTitle}
                        onChange={setSalariedJobTitle}
                        required
                      />
                      <FormInput 
                        label="Organization Name" 
                        placeholder="e.g. Org Name" 
                        value={salariedOrgName}
                        onChange={setSalariedOrgName}
                      />
                      <FormSelect 
                        label="Company Type" 
                        value={salariedCompanyType}
                        onChange={setSalariedCompanyType}
                        options={['Private', 'Government', 'MNC']}
                        required
                        placeholder="Select"
                      />
                    </div>
                  </>
                )}

                {workType === 'Self-employed' && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#371D45] rounded-full inline-block"></span>
                      <h4 className="text-xs font-black text-[#371D45] uppercase tracking-wider">Self-Employment Details</h4>
                    </div>
                    <div className="flex flex-wrap gap-6">
                      <FormSelect 
                        label="Business Type" 
                        value={selfEmployedBusinessType}
                        onChange={setSelfEmployedBusinessType}
                        options={['Sole Proprietorship', 'Partnership', 'Private Limited', 'LLP']}
                        required
                        placeholder="Select Type"
                      />
                      <FormInput 
                        label="Years of Experience" 
                        placeholder="Years" 
                        value={selfEmployedYears}
                        onChange={setSelfEmployedYears}
                        required
                      />
                    </div>
                  </>
                )}

                {workType === 'Freelancer' && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#371D45] rounded-full inline-block"></span>
                      <h4 className="text-xs font-black text-[#371D45] uppercase tracking-wider">Freelance Work Details</h4>
                    </div>
                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="Field of Work" 
                        placeholder="e.g., Graphic Design, Consulting" 
                        value={freelanceField}
                        onChange={setFreelanceField}
                        required
                      />
                      <FormInput 
                        label="Years of Experience" 
                        placeholder="Years" 
                        value={freelanceYears}
                        onChange={setFreelanceYears}
                        required
                      />
                    </div>
                  </>
                )}

                {workType === 'Retired' && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#371D45] rounded-full inline-block"></span>
                      <h4 className="text-xs font-black text-[#371D45] uppercase tracking-wider">Retirement Details</h4>
                    </div>
                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="Previous Occupation" 
                        placeholder="e.g., Bank Manager" 
                        value={retiredOccupation}
                        onChange={setRetiredOccupation}
                        required
                      />
                      <FormInput 
                        label="Years Since Retirement" 
                        placeholder="Years" 
                        value={retiredYears}
                        onChange={setRetiredYears}
                        required
                      />
                    </div>
                  </>
                )}

                {workType === 'Government' && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-[#371D45] rounded-full inline-block"></span>
                      <h4 className="text-xs font-black text-[#371D45] uppercase tracking-wider">Government Work Details</h4>
                    </div>
                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="Department" 
                        placeholder="e.g., IT" 
                        value={govDepartment}
                        onChange={setGovDepartment}
                        required
                      />
                      <FormInput 
                        label="Designation" 
                        placeholder="e.g., Employee" 
                        value={govDesignation}
                        onChange={setGovDesignation}
                        required
                      />
                      <FormInput 
                        label="Years of Service" 
                        placeholder="Years" 
                        value={govYears}
                        onChange={setGovYears}
                        required
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Enquiry Info */}
        <div className="bg-white rounded-[32px] shadow-xs border border-gray-100 overflow-hidden">
          <SectionHeader 
            title="Property Preferences & Lead Source" 
            isOpen={openSections.enquiryInfo} 
            onToggle={() => toggleSection('enquiryInfo', 'Enquiry Info')} 
          />
          {openSections.enquiryInfo && (
            <div className="p-8 space-y-10">
              {/* Property Preferences (Unchanged) */}
              <div className="space-y-8 border-b border-gray-100 pb-8">
                <h3 className="text-base font-black text-[#371D45] tracking-tight">Property Preferences</h3>
                
                <CheckboxGroup 
                  label="What is your purpose of buying?"
                  options={['Personal Stay', 'Investment', 'Second Home']}
                  selected={purpose}
                  onChange={setPurpose}
                />
                
                <CheckboxGroup 
                  label="Which configuration suits you best?"
                  options={['1 BHK', '2 BHK', '3 BHK', 'Jodi']}
                  selected={config}
                  onChange={setConfig}
                />
                
                <CheckboxGroup 
                  label="How much do you want to Invest?"
                  options={['71-80 Lacs', '81-90 Lacs', '91 Lacs-1 Cr', '1.01-1.20 Cr', '1.20 Cr+']}
                  selected={investment}
                  onChange={setInvestment}
                />
                
                <CheckboxGroup 
                  label="What is your preferred floor level?"
                  options={['Lower Level', 'Middle Level', 'Upper Level']}
                  selected={floor}
                  onChange={setFloor}
                />
                
                <CheckboxGroup 
                  label="What view are you interested in?"
                  options={['City View', 'Mangrove View', 'Both']}
                  selected={view}
                  onChange={setView}
                />
                
                <CheckboxGroup 
                  label="What's your target possession date?"
                  options={['2027', '2028', '2029']}
                  selected={possession}
                  onChange={setPossession}
                />
              </div>

              {/* Lead Source */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-black text-[#371D45] tracking-tight">Lead Source</h3>
                  <p className="text-xs font-bold text-gray-500 mt-1">How did you hear about us?</p>
                </div>

                {/* Online Options */}
                <div className="space-y-2">
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider">Online</span>
                  <div className="flex flex-wrap gap-3">
                    {['Website', 'Facebook', 'Instagram', 'YouTube', 'Property Portal'].map(src => (
                      <SourceOption 
                        key={src}
                        label={src}
                        selected={leadSource === src}
                        onClick={() => setLeadSource(src)}
                      />
                    ))}
                  </div>
                </div>

                {/* Offline Options */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider">Offline</span>
                  <div className="flex flex-wrap gap-3">
                    {['Newspaper', 'Hoarding', 'Event', 'Reference', 'Channel Partner'].map(src => (
                      <SourceOption 
                        key={src}
                        label={src}
                        selected={leadSource === src}
                        onClick={() => setLeadSource(src)}
                      />
                    ))}
                  </div>
                </div>

                {/* Channel Partner Registration Card */}
                {leadSource === 'Channel Partner' && (
                  <div className="bg-[#FBF8FF]/50 border border-purple-100 rounded-[24px] p-6 space-y-6 animate-in fade-in duration-200">
                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="Channel Partner Executive Name" 
                        placeholder="Enter CP Executive Name" 
                        value={cpExecutiveName}
                        onChange={setCpExecutiveName}
                        required
                      />
                      <FormInput 
                        label="Channel Partner Firm" 
                        placeholder="Enter CP Firm" 
                        value={cpFirm}
                        onChange={setCpFirm}
                        required
                      />
                    </div>

                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="RERA Number" 
                        placeholder="Enter executive name" 
                        value={cpRera}
                        onChange={setCpRera}
                        required
                      />
                      <FormInput 
                        label="Phone Number" 
                        placeholder="Enter phone number" 
                        value={cpPhone}
                        onChange={setCpPhone}
                        required
                        prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-[#371D45] uppercase tracking-wider flex items-center gap-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl flex items-center justify-between px-4 cursor-pointer hover:bg-[#FBF8FF]/80 transition-all text-gray-400">
                        <span className="text-xs font-bold text-gray-400">Click to upload</span>
                        <Upload className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-[#371D45] uppercase tracking-wider">
                        Visiting Card
                      </label>
                      <div className="h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl flex items-center justify-between px-4 cursor-pointer hover:bg-[#FBF8FF]/80 transition-all text-gray-400">
                        <span className="text-xs font-bold text-gray-400">Click to upload</span>
                        <Upload className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-4 pt-2">
                      <button 
                        type="button"
                        onClick={() => setLeadSource('Website')}
                        className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          alert("Channel Partner Registered successfully!");
                        }}
                        className="px-8 py-2.5 bg-[#371D45] hover:bg-[#25132F] text-white text-sm font-black rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
                      >
                        Register CP
                      </button>
                    </div>
                  </div>
                )}

                {/* Reference Details Card */}
                {leadSource === 'Reference' && (
                  <div className="bg-[#FBF8FF]/50 border border-purple-100 rounded-[24px] p-6 space-y-4 animate-in fade-in duration-200">
                    <h4 className="text-xs font-black text-[#371D45] uppercase tracking-wider">Reference Details</h4>
                    <div className="flex flex-wrap gap-6">
                      <FormInput 
                        label="Referrer Name" 
                        placeholder="Enter referrer name" 
                        value={referrerName}
                        onChange={setReferrerName}
                      />
                      <FormInput 
                        label="Contact Number" 
                        placeholder="Enter contact number" 
                        value={referrerPhone}
                        onChange={setReferrerPhone}
                        prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 p-4 px-12 flex justify-end gap-4 z-50">
        <Button 
          variant="outline" 
          onClick={() => navigate('/sales/leads')}
          className="h-12 px-12 rounded-xl text-gray-500 font-bold hover:bg-gray-50 border-gray-200 shadow-xs cursor-pointer"
        >
          Cancel
        </Button>
        <Button 
          onClick={handleNextOrSave}
          className="h-12 px-16 rounded-xl bg-[#371D45] hover:bg-[#25132F] text-white font-black shadow-md transition-all active:scale-95 cursor-pointer"
        >
          {activeTab === 'Enquiry Info' ? 'Save and Close' : 'Save and Next'}
        </Button>
      </footer>
    </div>
  );
};

export default EditLeadPage;

