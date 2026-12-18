import React from 'react';
import { Upload } from 'lucide-react';
import { SectionHeader, FormInput, CheckboxGroup, SourceOption } from './EditLeadPrimitives';

interface EditLeadEnquirySectionProps {
  isOpen: boolean;
  onToggle: () => void;
  purpose: string[];
  onPurposeChange: (next: string[]) => void;
  config: string[];
  onConfigChange: (next: string[]) => void;
  investment: string[];
  onInvestmentChange: (next: string[]) => void;
  floor: string[];
  onFloorChange: (next: string[]) => void;
  view: string[];
  onViewChange: (next: string[]) => void;
  possession: string[];
  onPossessionChange: (next: string[]) => void;
  leadSource: string;
  onLeadSourceChange: (val: string) => void;
  cpExecutiveName: string;
  onCpExecutiveNameChange: (val: string) => void;
  cpFirm: string;
  onCpFirmChange: (val: string) => void;
  cpRera: string;
  onCpReraChange: (val: string) => void;
  cpPhone: string;
  onCpPhoneChange: (val: string) => void;
  referrerName: string;
  onReferrerNameChange: (val: string) => void;
  referrerPhone: string;
  onReferrerPhoneChange: (val: string) => void;
}

/** Section 3: Property Preferences & Lead Source accordion card. */
export const EditLeadEnquirySection: React.FC<EditLeadEnquirySectionProps> = ({
  isOpen,
  onToggle,
  purpose,
  onPurposeChange,
  config,
  onConfigChange,
  investment,
  onInvestmentChange,
  floor,
  onFloorChange,
  view,
  onViewChange,
  possession,
  onPossessionChange,
  leadSource,
  onLeadSourceChange,
  cpExecutiveName,
  onCpExecutiveNameChange,
  cpFirm,
  onCpFirmChange,
  cpRera,
  onCpReraChange,
  cpPhone,
  onCpPhoneChange,
  referrerName,
  onReferrerNameChange,
  referrerPhone,
  onReferrerPhoneChange,
}) => (
  <div className="bg-white rounded-[32px] shadow-xs border border-gray-100 overflow-hidden">
    <SectionHeader
      title="Property Preferences & Lead Source"
      isOpen={isOpen}
      onToggle={onToggle}
    />
    {isOpen && (
      <div className="p-8 space-y-10">
        {/* Property Preferences (Unchanged) */}
        <div className="space-y-8 border-b border-gray-100 pb-8">
          <h3 className="text-base font-black text-[#60337C] tracking-tight">Property Preferences</h3>

          <CheckboxGroup
            label="What is your purpose of buying?"
            options={['Personal Stay', 'Investment', 'Second Home']}
            selected={purpose}
            onChange={onPurposeChange}
          />

          <CheckboxGroup
            label="Which configuration suits you best?"
            options={['1 BHK', '2 BHK', '3 BHK', 'Jodi']}
            selected={config}
            onChange={onConfigChange}
          />

          <CheckboxGroup
            label="How much do you want to Invest?"
            options={['71-80 Lacs', '81-90 Lacs', '91 Lacs-1 Cr', '1.01-1.20 Cr', '1.20 Cr+']}
            selected={investment}
            onChange={onInvestmentChange}
          />

          <CheckboxGroup
            label="What is your preferred floor level?"
            options={['Lower Level', 'Middle Level', 'Upper Level']}
            selected={floor}
            onChange={onFloorChange}
          />

          <CheckboxGroup
            label="What view are you interested in?"
            options={['City View', 'Mangrove View', 'Both']}
            selected={view}
            onChange={onViewChange}
          />

          <CheckboxGroup
            label="What's your target possession date?"
            options={['2027', '2028', '2029']}
            selected={possession}
            onChange={onPossessionChange}
          />
        </div>

        {/* Lead Source */}
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-black text-[#60337C] tracking-tight">Lead Source</h3>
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
                  onClick={() => onLeadSourceChange(src)}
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
                  onClick={() => onLeadSourceChange(src)}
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
                  onChange={onCpExecutiveNameChange}
                  required
                />
                <FormInput
                  label="Channel Partner Firm"
                  placeholder="Enter CP Firm"
                  value={cpFirm}
                  onChange={onCpFirmChange}
                  required
                />
              </div>

              <div className="flex flex-wrap gap-6">
                <FormInput
                  label="RERA Number"
                  placeholder="Enter executive name"
                  value={cpRera}
                  onChange={onCpReraChange}
                  required
                />
                <FormInput
                  label="Phone Number"
                  placeholder="Enter phone number"
                  value={cpPhone}
                  onChange={onCpPhoneChange}
                  required
                  prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-[#60337C] uppercase tracking-wider flex items-center gap-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl flex items-center justify-between px-4 cursor-pointer hover:bg-[#FBF8FF]/80 transition-all text-gray-400">
                  <span className="text-xs font-bold text-gray-400">Click to upload</span>
                  <Upload className="w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-[#60337C] uppercase tracking-wider">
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
                  onClick={() => onLeadSourceChange('Website')}
                  className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert("Channel Partner Registered successfully!");
                  }}
                  className="px-8 py-2.5 bg-[#60337C] hover:bg-[#25132F] text-white text-sm font-black rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  Register CP
                </button>
              </div>
            </div>
          )}

          {/* Reference Details Card */}
          {leadSource === 'Reference' && (
            <div className="bg-[#FBF8FF]/50 border border-purple-100 rounded-[24px] p-6 space-y-4 animate-in fade-in duration-200">
              <h4 className="text-xs font-black text-[#60337C] uppercase tracking-wider">Reference Details</h4>
              <div className="flex flex-wrap gap-6">
                <FormInput
                  label="Referrer Name"
                  placeholder="Enter referrer name"
                  value={referrerName}
                  onChange={onReferrerNameChange}
                />
                <FormInput
                  label="Contact Number"
                  placeholder="Enter contact number"
                  value={referrerPhone}
                  onChange={onReferrerPhoneChange}
                  prefix={<div className="flex items-center gap-2 font-bold text-xs"><span className="text-base">🇮🇳</span> +91</div>}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    )}
  </div>
);
