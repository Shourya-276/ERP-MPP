/**
 * @file LeadExpandedPrimitives.tsx
 * @description Shared display and upload primitives for `LeadExpandedPage` sections.
 */
import React from 'react';
import { Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FieldGroupProps {
  label: string;
  value: React.ReactNode;
  valueClass?: string;
}

/** Label-value pair used across LeadExpandedPage overview cards. */
export const FieldGroup: React.FC<FieldGroupProps> = ({ label, value, valueClass }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-black text-[#60337C]/60 uppercase tracking-widest">{label}</p>
    <p className={cn('text-xs font-bold text-[#60337C] break-words', valueClass)}>{value || '---'}</p>
  </div>
);

/** Subtle uppercase subsection divider heading. */
export const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <div className="pt-3 pb-1 border-t border-purple-100/60">
    <p className="text-[10px] font-black text-[#4A1D59] uppercase tracking-widest">{title}</p>
  </div>
);

interface UploadBoxProps {
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
}

/** Controlled file upload dropzone displaying the selected file name. */
export const UploadBox: React.FC<UploadBoxProps> = ({ label, file, onChange }) => (
  <label className="flex-1 min-w-[200px] cursor-pointer">
    <div className="flex items-center gap-2 px-4 py-3 border border-dashed border-purple-300 rounded-xl bg-white hover:bg-purple-50/40 transition-colors">
      <Upload className="w-4 h-4 text-[#4A1D59]" />
      <span className="text-xs font-bold text-[#4A1D59] truncate">{file ? file.name : label}</span>
    </div>
    <input type="file" className="hidden" onChange={(e) => onChange(e.target.files?.[0] ?? null)} />
  </label>
);
