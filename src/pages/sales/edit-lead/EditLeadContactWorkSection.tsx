import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SectionHeader, FormInput, FormSelect } from './EditLeadPrimitives';

interface EditLeadContactWorkSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  residenceType: string[];
  onResidenceTypeChange: (next: string[]) => void;
  currentAddress: string;
  onCurrentAddressChange: (val: string) => void;
  location: string;
  onLocationChange: (val: string) => void;
  subLocation: string;
  onSubLocationChange: (val: string) => void;
  city: string;
  onCityChange: (val: string) => void;
  pinCode: string;
  onPinCodeChange: (val: string) => void;
  workType: string;
  onWorkTypeChange: (val: string) => void;
  salariedJobTitle: string;
  onSalariedJobTitleChange: (val: string) => void;
  salariedOrgName: string;
  onSalariedOrgNameChange: (val: string) => void;
  salariedCompanyType: string;
  onSalariedCompanyTypeChange: (val: string) => void;
  selfEmployedBusinessType: string;
  onSelfEmployedBusinessTypeChange: (val: string) => void;
  selfEmployedYears: string;
  onSelfEmployedYearsChange: (val: string) => void;
  freelanceField: string;
  onFreelanceFieldChange: (val: string) => void;
  freelanceYears: string;
  onFreelanceYearsChange: (val: string) => void;
  retiredOccupation: string;
  onRetiredOccupationChange: (val: string) => void;
  retiredYears: string;
  onRetiredYearsChange: (val: string) => void;
  govDepartment: string;
  onGovDepartmentChange: (val: string) => void;
  govDesignation: string;
  onGovDesignationChange: (val: string) => void;
  govYears: string;
  onGovYearsChange: (val: string) => void;
}

/** Section 2: Contact & Work Info accordion card. */
export const EditLeadContactWorkSection: React.FC<EditLeadContactWorkSectionProps> = ({
  isOpen,
  onToggle,
  residenceType,
  onResidenceTypeChange,
  currentAddress,
  onCurrentAddressChange,
  location,
  onLocationChange,
  subLocation,
  onSubLocationChange,
  city,
  onCityChange,
  pinCode,
  onPinCodeChange,
  workType,
  onWorkTypeChange,
  salariedJobTitle,
  onSalariedJobTitleChange,
  salariedOrgName,
  onSalariedOrgNameChange,
  salariedCompanyType,
  onSalariedCompanyTypeChange,
  selfEmployedBusinessType,
  onSelfEmployedBusinessTypeChange,
  selfEmployedYears,
  onSelfEmployedYearsChange,
  freelanceField,
  onFreelanceFieldChange,
  freelanceYears,
  onFreelanceYearsChange,
  retiredOccupation,
  onRetiredOccupationChange,
  retiredYears,
  onRetiredYearsChange,
  govDepartment,
  onGovDepartmentChange,
  govDesignation,
  onGovDesignationChange,
  govYears,
  onGovYearsChange,
}) => (
  <div className="bg-white rounded-[32px] shadow-xs border border-gray-100 overflow-hidden">
    <SectionHeader
      title="Contact & Work Info"
      isOpen={isOpen}
      onToggle={onToggle}
    />
    {isOpen && (
      <div className="p-8 space-y-8">
        {/* Contact & Work Information */}
        <div className="space-y-6">
          <h3 className="text-base font-black text-[#60337C] tracking-tight">Contact &amp; Work Information</h3>

          {/* Residence Type */}
          <div className="space-y-3">
            <p className="text-sm font-black text-[#60337C]">What is your current residence type?</p>
            <div className="flex flex-wrap gap-3">
              {['Owned House', 'Rented House'].map(type => {
                const isSelected = residenceType.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        onResidenceTypeChange(residenceType.filter(t => t !== type));
                      } else {
                        onResidenceTypeChange([...residenceType, type]);
                      }
                    }}
                    className={cn(
                      "flex items-center gap-3 px-5 py-2.5 rounded-xl border text-sm font-bold transition-all cursor-pointer",
                      isSelected
                        ? "bg-[#60337C] text-white border-[#60337C]"
                        : "bg-white text-gray-600 border-gray-200 hover:border-purple-200"
                    )}
                  >
                    <div className={cn(
                      "w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-all",
                      isSelected ? "bg-white border-white" : "border-gray-400"
                    )}>
                      {isSelected && <Check className="w-3 h-3 text-[#60337C]" />}
                    </div>
                    <span>{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Address */}
          <div className="space-y-1.5">
            <label className="text-sm font-black text-[#60337C]">Share Your Current Address:</label>
            <textarea
              value={currentAddress}
              onChange={e => onCurrentAddressChange(e.target.value)}
              placeholder="Enter your complete address"
              rows={3}
              className="w-full bg-[#FBF8FF] border border-gray-200/80 rounded-xl px-4 py-3 text-sm font-medium text-[#60337C] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
            />
          </div>

          {/* Location & Sub Location */}
          <div className="flex flex-wrap gap-6">
            <FormInput
              label="Location"
              placeholder="Enter location"
              value={location}
              onChange={onLocationChange}
            />
            <FormInput
              label="Sub Location"
              placeholder="Enter sub location"
              value={subLocation}
              onChange={onSubLocationChange}
            />
          </div>

          {/* City & Pin Code */}
          <div className="flex flex-wrap gap-6">
            <FormInput
              label="City"
              placeholder="Enter city"
              value={city}
              onChange={onCityChange}
            />
            <FormInput
              label="Pin Code"
              placeholder="Enter pin code"
              value={pinCode}
              onChange={onPinCodeChange}
            />
          </div>
        </div>

        {/* Work Type Pills */}
        <div className="space-y-3">
          <p className="text-xs font-black text-[#60337C] uppercase tracking-wider">
            Describe Your Work Type <span className="text-red-500">*</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              'Salaried',
              'Self-employed',
              'Freelancer',
              'Retired',
              'Government',
            ].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => onWorkTypeChange(type)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-xs font-black transition-all cursor-pointer border",
                  workType === type
                    ? "bg-[#60337C] text-white border-[#60337C] shadow-xs"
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
                <span className="w-1.5 h-4 bg-[#60337C] rounded-full inline-block"></span>
                <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">SALARIED DETAILS</h4>
              </div>
              <div className="flex flex-wrap gap-6">
                <FormInput
                  label="Job Title"
                  placeholder="e.g. Software Engineer"
                  value={salariedJobTitle}
                  onChange={onSalariedJobTitleChange}
                  required
                />
                <FormInput
                  label="Organization Name"
                  placeholder="e.g. Org Name"
                  value={salariedOrgName}
                  onChange={onSalariedOrgNameChange}
                />
                <FormSelect
                  label="Company Type"
                  value={salariedCompanyType}
                  onChange={onSalariedCompanyTypeChange}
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
                <span className="w-1.5 h-4 bg-[#60337C] rounded-full inline-block"></span>
                <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">Self-Employment Details</h4>
              </div>
              <div className="flex flex-wrap gap-6">
                <FormSelect
                  label="Business Type"
                  value={selfEmployedBusinessType}
                  onChange={onSelfEmployedBusinessTypeChange}
                  options={['Sole Proprietorship', 'Partnership', 'Private Limited', 'LLP']}
                  required
                  placeholder="Select Type"
                />
                <FormInput
                  label="Years of Experience"
                  placeholder="Years"
                  value={selfEmployedYears}
                  onChange={onSelfEmployedYearsChange}
                  required
                />
              </div>
            </>
          )}

          {workType === 'Freelancer' && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#60337C] rounded-full inline-block"></span>
                <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">Freelance Work Details</h4>
              </div>
              <div className="flex flex-wrap gap-6">
                <FormInput
                  label="Field of Work"
                  placeholder="e.g., Graphic Design, Consulting"
                  value={freelanceField}
                  onChange={onFreelanceFieldChange}
                  required
                />
                <FormInput
                  label="Years of Experience"
                  placeholder="Years"
                  value={freelanceYears}
                  onChange={onFreelanceYearsChange}
                  required
                />
              </div>
            </>
          )}

          {workType === 'Retired' && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#60337C] rounded-full inline-block"></span>
                <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">Retirement Details</h4>
              </div>
              <div className="flex flex-wrap gap-6">
                <FormInput
                  label="Previous Occupation"
                  placeholder="e.g., Bank Manager"
                  value={retiredOccupation}
                  onChange={onRetiredOccupationChange}
                  required
                />
                <FormInput
                  label="Years Since Retirement"
                  placeholder="Years"
                  value={retiredYears}
                  onChange={onRetiredYearsChange}
                  required
                />
              </div>
            </>
          )}

          {workType === 'Government' && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#60337C] rounded-full inline-block"></span>
                <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">Government Work Details</h4>
              </div>
              <div className="flex flex-wrap gap-6">
                <FormInput
                  label="Department"
                  placeholder="e.g., IT"
                  value={govDepartment}
                  onChange={onGovDepartmentChange}
                  required
                />
                <FormInput
                  label="Designation"
                  placeholder="e.g., Employee"
                  value={govDesignation}
                  onChange={onGovDesignationChange}
                  required
                />
                <FormInput
                  label="Years of Service"
                  placeholder="Years"
                  value={govYears}
                  onChange={onGovYearsChange}
                  required
                />
              </div>
            </>
          )}
        </div>
      </div>
    )}
  </div>
);
