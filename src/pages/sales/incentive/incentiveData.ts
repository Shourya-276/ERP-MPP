export interface CycleRow {
  sr: number;
  clientName: string;
  project: string;
  config: string;
  bookingDate: string;
  registrationDate: string;
  payoutDate: string;
  status: 'Unlocked' | 'Locked';
  payoutPending?: boolean;
}

export const configData = [
  { label: '1 BHK', value: 14, color: '#3B82F6', pct: '30%' },
  { label: '2 BHK', value: 21, color: '#8B5CF6', pct: '45%' },
  { label: '3 BHK', value: 9, color: '#C084FC', pct: '19%' },
  { label: '4 BHK', value: 3, color: '#E9D5FF', pct: '6%' },
];

export const bookingSourceData = [
  { label: 'Walk-ins', value: 15, color: '#3B82F6' },
  { label: 'Pre-Sales', value: 12, color: '#8B5CF6' },
  { label: 'Direct', value: 10, color: '#06B6D4' },
  { label: 'CP', value: 13, color: '#EAB308' },
  { label: 'Others', value: 2, color: '#6B7280' },
];

export const projectData = [
  { name: 'Vighnaharta Aaradhya', value: 28, pct: 60, color: '#4A1D59' },
  { name: 'Vighnaharta Enclave', value: 12, pct: 26, color: '#7C3AED' },
  { name: 'Swastik Platinum', value: 7, pct: 15, color: '#A78BFA' },
];

export const currentCycleData: CycleRow[] = [
  { sr: 1, clientName: 'Rajesh Sharma', project: 'Vighnaharta Aaradhya', config: '2 BHK', bookingDate: 'Jan 15, 2026', registrationDate: 'Feb 10, 2026', payoutDate: 'Aug 10, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 2, clientName: 'Priya Mehta', project: 'Vighnaharta Heights', config: '3 BHK', bookingDate: 'Jan 27, 2026', registrationDate: 'Feb 28, 2026', payoutDate: 'Aug 28, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 3, clientName: 'Amit Patel', project: 'Vighnaharta Enclave', config: '1 BHK', bookingDate: 'Feb 8, 2026', registrationDate: 'Mar 18, 2026', payoutDate: 'Sep 18, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 4, clientName: 'Sunita Joshi', project: 'Vighnaharta Aaradhya', config: '2 BHK', bookingDate: 'Feb 19, 2026', registrationDate: 'Apr 2, 2026', payoutDate: 'Oct 2, 2026', status: 'Unlocked', payoutPending: true },
  { sr: 5, clientName: 'Deepak Rao', project: 'Vighnaharta Enclave', config: '2 BHK', bookingDate: 'Mar 3, 2026', registrationDate: '—', payoutDate: '—', status: 'Locked' },
  { sr: 6, clientName: 'Anita Singh', project: 'Vighnaharta Heights', config: '3 BHK', bookingDate: 'Mar 15, 2026', registrationDate: '—', payoutDate: '—', status: 'Locked' },
];

export const receivedIncentivesList = [
  { month: 'May 2025', project: 'Vighnaharta Aaradhya', config: '1 BHK', amount: '₹18,000', reg: 'Registered Nov 2024 • Paid May 2025' },
  { month: 'April 2025', project: 'Vighnaharta Enclave', config: '1 BHK', amount: '₹23,500', reg: 'Registered Oct 2024 • Paid Apr 2025' },
  { month: 'March 2025', project: 'Vighnaharta Heights', config: '2 BHK', amount: '₹42,000', reg: 'Registered Sep 2024 • Paid Mar 2025' },
  { month: 'February 2025', project: 'Vighnaharta Aaradhya', config: '1 BHK', amount: '₹28,000', reg: 'Registered Aug 2024 • Paid Feb 2025' },
  { month: 'January 2025', project: 'Vighnaharta Enclave', config: '2 BHK', amount: '₹35,000', reg: 'Registered Jul 2024 • Paid Jan 2025' },
  { month: 'December 2024', project: 'Vighnaharta Aaradhya', config: '3 BHK', amount: '₹31,000', reg: 'Registered Jun 2024 • Paid Dec 2024' },
  { month: 'October 2024', project: 'Vighnaharta Heights', config: '1 BHK', amount: '₹48,000', reg: 'Registered Apr 2024 • Paid Oct 2024' },
  { month: 'September 2024', project: 'Vighnaharta Enclave', config: '1 BHK', amount: '₹22,000', reg: 'Registered Mar 2024 • Paid Sep 2024' },
];

export const upcomingReceivablesList = [
  { project: 'Vighnaharta Aaradhya', config: '2 BHK', expected: 'Expected Aug 10, 2026', status: 'Unlocked', payoutPending: true, amount: '₹22,000' },
  { project: 'Vighnaharta Enclave', config: '2 BHK', expected: 'Expected Sep 18, 2026', status: 'Unlocked', payoutPending: true, amount: '₹45,000' },
  { project: 'Vighnaharta Aaradhya', config: '2 BHK', expected: 'Expected Sep 18, 2026', status: 'Unlocked', payoutPending: true, amount: '₹15,500' },
  { project: 'Vighnaharta Heights', config: '1 BHK', expected: 'Expected TBD', status: 'Locked', amount: '₹28,000' },
  { project: 'Vighnaharta Enclave', config: '2 BHK', expected: 'Expected TBD', status: 'Locked', amount: '₹47,500' },
];
