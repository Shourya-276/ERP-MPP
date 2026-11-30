import React from 'react';
import { X, Plus, AlertTriangle } from 'lucide-react';
import { SectionHeader, FormInput, FormSelect } from './EditLeadPrimitives';

interface EditLeadInfoSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  date: string;
  onDateChange: (val: string) => void;
  title: string;
  onTitleChange: (val: string) => void;
  firstName: string;
  onFirstNameChange: (val: string) => void;
  middleName: string;
  onMiddleNameChange: (val: string) => void;
  lastName: string;
  onLastNameChange: (val: string) => void;
  gender: string;
  onGenderChange: (val: string) => void;
  age: string;
  onAgeChange: (val: string) => void;
  nationality: string;
  onNationalityChange: (val: string) => void;
  email: string;
  onEmailChange: (val: string) => void;
  phone: string;
  onPhoneChange: (val: string) => void;
  showDuplicateCard: boolean;
  onCloseDuplicateCard: () => void;
  showAlternateNumber: boolean;
  onShowAlternateNumber: () => void;
  alternatePhone: string;
  onAlternatePhoneChange: (val: string) => void;
  maritalStatus: string;
  onMaritalStatusChange: (val: string) => void;
  spouseName: string;
  onSpouseNameChange: (val: string) => void;
  spousePhone: string;
  onSpousePhoneChange: (val: string) => void;
}

/** Section 1: Lead Information accordion card. */
export const EditLeadInfoSection: React.FC<EditLeadInfoSectionProps> = ({
  isOpen,
  onToggle,
  date,
  onDateChange,
  title,
  onTitleChange,
  firstName,
  onFirstNameChange,
  middleName,
  onMiddleNameChange,
  lastName,
  onLastNameChange,
  gender,
  onGenderChange,
  age,
  onAgeChange,
  nationality,
  onNationalityChange,
  email,
  onEmailChange,
  phone,
  onPhoneChange,
  showDuplicateCard,
  onCloseDuplicateCard,
  showAlternateNumber,
  onShowAlternateNumber,
  alternatePhone,
  onAlternatePhoneChange,
  maritalStatus,
  onMaritalStatusChange,
  spouseName,
  onSpouseNameChange,
  spousePhone,
  onSpousePhoneChange,
}) => (
  <div className="bg-white rounded-[32px] shadow-xs border border-gray-100 overflow-hidden">
    <SectionHeader
      title="Lead Information"
      isOpen={isOpen}
      onToggle={onToggle}
    />
    {isOpen && (
      <div className="p-8 space-y-6">
        {/* Date */}
        <div className="w-full max-w-sm">
          <FormInput
            label="Date"
            value={date}
            onChange={onDateChange}
            required
          />
        </div>

        {/* Title, First Name, Middle Name, Last Name */}
        <div className="flex flex-wrap gap-6">
          <FormSelect
            label="Title"
            value={title}
            onChange={onTitleChange}
            options={['Mr', 'Mrs', 'Ms', 'Dr']}
            required
          />
          <FormInput
            label="First Name"
            placeholder="Enter first name"
            value={firstName}
            onChange={onFirstNameChange}
            required
          />
          <FormInput
            label="Middle Name"
            placeholder="Enter middle name"
            value={middleName}
            onChange={onMiddleNameChange}
          />
          <FormInput
            label="Last Name"
            placeholder="Enter last name"
            value={lastName}
            onChange={onLastNameChange}
            required
          />
        </div>

        {/* Gender, Age, Nationality */}
        <div className="flex flex-wrap gap-6">
          <FormSelect
            label="Gender"
            value={gender}
            onChange={onGenderChange}
            options={['Male', 'Female', 'Other']}
            required
            placeholder="Select"
          />
          <FormInput
            label="Age"
            placeholder="Enter age"
            value={age}
            onChange={onAgeChange}
            required
          />
          <FormSelect
            label="Nationality"
            value={nationality}
            onChange={onNationalityChange}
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
          onChange={onEmailChange}
          required
        />

        {/* Phone Number with Verify Button */}
        <div className="flex flex-wrap gap-6 items-end">
          <FormInput
            label="Phone Number"
            placeholder="0000000000"
            value={phone}
            onChange={onPhoneChange}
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
                onClick={onCloseDuplicateCard}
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
              onClick={onShowAlternateNumber}
              className="text-[11px] font-black text-[#371D45] uppercase tracking-wider hover:text-purple-600 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add alternate number
            </button>
          ) : (
            <FormInput
              label="Alternate Number"
              placeholder="0000000000"
              value={alternatePhone}
              onChange={onAlternatePhoneChange}
              prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
            />
          )}
        </div>

        {/* Marital Status & Spouse Details */}
        <div className="flex flex-wrap gap-6 pt-2">
          <FormSelect
            label="Marital Status"
            value={maritalStatus}
            onChange={onMaritalStatusChange}
            options={['Single', 'Married', 'Divorced', 'Widowed']}
            placeholder="Select Status"
          />
          <FormInput
            label="Spouse Name"
            placeholder="Enter spouse name"
            value={spouseName}
            onChange={onSpouseNameChange}
            disabled={maritalStatus !== 'Married'}
          />
          <FormInput
            label="Spouse Phone Number"
            placeholder="Enter phone number"
            value={spousePhone}
            onChange={onSpousePhoneChange}
            disabled={maritalStatus !== 'Married'}
            prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
          />
        </div>
      </div>
    )}
  </div>
);
