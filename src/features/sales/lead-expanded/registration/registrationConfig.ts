/**
 * @file registrationConfig.ts
 * @description Static checklists, KYC document rows, and timeline items for registration cards.
 */
import { CheckCircle2, ShieldCheck, FileCheck, FileText, Clock } from 'lucide-react';

export const KYC_DOCUMENTS = [
  { name: 'PAN Card', uploaded: true, status: 'Verified', date: '05-Oct-2024' },
  { name: 'Aadhaar Card', uploaded: true, status: 'Verified', date: '05-Oct-2024' },
  { name: 'Passport Photo', uploaded: true, status: 'Verified', date: '06-Oct-2024' },
  { name: 'Address Proof', uploaded: false, status: 'Pending', date: '—' },
  { name: 'Income Proof', uploaded: true, status: 'Verified', date: '07-Oct-2024' },
  { name: 'Bank Statement', uploaded: true, status: 'Rejected', date: '07-Oct-2024' },
  { name: 'Additional Documents', uploaded: false, status: 'Pending', date: '—' },
] as const;

export const STAGE1_CHECKLIST = [
  { label: 'Agreement Draft Generated', checked: true },
  { label: 'Customer Documents Collected', checked: true },
  { label: 'KYC Verified', checked: false },
  { label: 'Legal Verification Completed', checked: false },
  { label: 'Payment Verification Completed', checked: true },
  { label: 'Stamp Duty Assessment Completed', checked: false },
] as const;

export const STAGE2_LEFT_CHECKLIST = [
  { label: 'Agreement Explained', checked: true },
  { label: 'Possession Terms Explained', checked: false },
  { label: 'Customer Queries Addressed', checked: false },
] as const;

export const STAGE2_RIGHT_CHECKLIST = [
  { label: 'Payment Terms Explained', checked: true },
  { label: 'Legal Clauses Reviewed', checked: false },
  { label: 'Customer Approval Received', checked: false },
] as const;

export const TIMELINE_EVENTS = [
  { title: 'KYC Submitted', date: '15-Sep-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'KYC Approved', date: '18-Sep-2024', status: 'Completed', icon: ShieldCheck, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Documents Collected', date: '22-Sep-2024', status: 'Completed', icon: FileCheck, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Reading Completed', date: '25-Sep-2024', status: 'Completed', icon: FileText, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Customer Signed', date: '28-Sep-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Developer Signed', date: '01-Oct-2024', status: 'Completed', icon: CheckCircle2, iconColor: 'text-emerald-600 bg-emerald-50' },
  { title: 'Registration Scheduled', date: '05-Oct-2024', status: 'In Progress', icon: Clock, iconColor: 'text-blue-600 bg-blue-50' },
  { title: 'Registration Completed', date: 'Pending', status: 'Pending', icon: Clock, iconColor: 'text-gray-400 bg-gray-50' },
] as const;

export const FINAL_VERIFICATION_LEFT = [
  'KYC Complete',
  'Reading Complete',
  'Developer Signed',
  'Registration Number Generated',
] as const;

export const FINAL_VERIFICATION_RIGHT = [
  'Document Collection Complete',
  'Customer Signed',
  'Registration Meeting Completed',
] as const;
