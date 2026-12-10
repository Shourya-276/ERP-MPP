import React from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SectionHeader = ({ title, isOpen, onToggle }: { title: string; isOpen: boolean; onToggle: () => void }) => (
  <button
    type="button"
    onClick={onToggle}
    className="w-full flex items-center justify-between p-6 bg-white rounded-t-[24px] border-b border-gray-50 group transition-all cursor-pointer"
  >
    <div className="flex items-center gap-3">
      {isOpen ? <ChevronDown className="w-5 h-5 text-[#60337C]" /> : <ChevronDown className="w-5 h-5 text-[#60337C] rotate-180" />}
      <span className="text-lg font-black text-[#60337C] tracking-tight">{title}</span>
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

export const FormInput = ({ label, placeholder, value, onChange, type = "text", required, disabled, prefix, suffix }: FormInputProps) => (
  <div className="space-y-1.5 flex-1 min-w-[200px]">
    {label && (
      <label className="text-[11px] font-black text-[#60337C] uppercase tracking-wider flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <div className="relative flex items-center">
      {prefix && (
        <div className="absolute left-3 flex items-center gap-2 pr-3 border-r border-gray-200 text-xs font-bold text-[#60337C] z-10 pointer-events-none">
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
          "w-full h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl px-4 text-sm font-medium text-[#60337C] placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all",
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

export const FormSelect = ({ label, value, onChange, options, required, disabled, placeholder = "Select" }: FormSelectProps) => (
  <div className="space-y-1.5 flex-1 min-w-[200px]">
    {label && (
      <label className="text-[11px] font-black text-[#60337C] uppercase tracking-wider flex items-center gap-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        disabled={disabled}
        className={cn(
          "w-full h-12 bg-[#FBF8FF] border border-gray-200/80 rounded-xl px-4 text-sm font-medium text-[#60337C] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all pr-10",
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

export const CheckboxGroup = ({ label, options, selected, onChange }: CheckboxGroupProps) => (
  <div className="space-y-4">
    <p className="text-sm font-black text-[#60337C] tracking-tight">{label}</p>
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
                ? "bg-[#FBF8FF] border-[#60337C] text-[#60337C]"
                : "bg-white border-gray-200 text-gray-600 hover:border-purple-200"
            )}
          >
            <div className={cn(
              "w-4 h-4 rounded-md border flex items-center justify-center transition-all",
              isSelected ? "bg-[#60337C] border-[#60337C]" : "border-gray-300"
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

export const SourceOption = ({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-bold transition-all cursor-pointer",
      selected
        ? "border-[#60337C] bg-[#FBF8FF] text-[#60337C]"
        : "border-gray-200 bg-white text-gray-600 hover:border-purple-200 hover:bg-purple-50/30"
    )}
  >
    <div className={cn(
      "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
      selected ? "border-[#60337C] bg-[#60337C]" : "border-gray-300"
    )}>
      {selected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
    </div>
    <span>{label}</span>
  </button>
);
