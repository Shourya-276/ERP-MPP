export type LeadSourceContext =
  | 'leads'
  | 'tl-leads'
  | 'sitevisit'
  | 'revisit'
  | 'booking'
  | 'payment'
  | 'registration'
  | 'cancellation'
  | 'salesreport'
  | 'inventory';

/** Ordered list of pipeline section keys */
export const SECTION_ORDER = [
  'enquiry',
  'visit',
  'revisit',
  'booking',
  'payment',
  'registration',
  'cancellation',
] as const;

/** How many sections (from the start of SECTION_ORDER) are visible for each context */
export const CONTEXT_DEPTH: Record<LeadSourceContext, number> = {
  leads: 1,        // enquiry only
  'tl-leads': 7,   // TL project leads show full pipeline accordions
  sitevisit: 2,    // enquiry + visit
  revisit: 3,      // enquiry + visit + revisit
  booking: 4,      // ... + booking
  payment: 5,      // ... + payment
  registration: 6, // ... + registration
  cancellation: 7, // all
  salesreport: 7,  // all (sales report shows full history)
  inventory: 7,    // all
};

export const getDefaultOpenSection = (context: LeadSourceContext): string => {
  switch (context) {
    case 'leads':
    case 'tl-leads':
      return 'enquiry';
    case 'sitevisit': return 'visit';
    case 'revisit': return 'revisit';
    case 'booking':
    case 'salesreport':
    case 'inventory':
      return 'booking';
    case 'payment': return 'payment';
    case 'registration': return 'registration';
    case 'cancellation': return 'cancellation';
    default: return 'enquiry';
  }
};

export interface PreviewLead {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  client?: string;
  customer?: string;
  [key: string]: unknown;
}

export const SUB_STATUSES: Record<string, string[]> = {
  'Callback': ['Follow up', 'Plan Postponed', 'To Schedule A Meeting', 'Busy', 'Not Reachable', 'Not Answered', 'Need More Info', 'To Schedule Site Visit'],
  'Schedule Meeting': ['On call', 'In Person', 'Online'],
  'Schedule Site Visit': ['First Visit', 'Revisit'],
  'Not Interested': ['Unmatched Budget', 'Different Location', 'Different Requirements'],
  'Drop': ['Wrong/Invalid No', 'Purchased From Others', 'Not looking', 'Ringing Not Received'],
  'Expression Of Interest': [],
};
