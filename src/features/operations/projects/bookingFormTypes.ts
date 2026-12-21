 export type BookingFormTabId =
  | 'apartment'
  | 'customer'
  | 'address'
  | 'payment'
  | 'source'
  | 'declaration'
  | 'signatures';

export type BookingFieldType =
  | 'Auto-filled'
  | 'Auto-calcu'
  | 'Dropdown'
  | 'Date Picker'
  | 'Text'
  | 'Number'
  | 'Radio Button'
  | 'Tick Box'
  | 'Upload File'
  | 'Digital Sign';

export interface BookingFieldConfig {
  id: string;
  fieldName: string;
  type: BookingFieldType;
  required: boolean;
  defaultValue: string;
}

export interface BookingFormSectionState {
  fieldsByTab: Record<
    Exclude<BookingFormTabId, 'declaration'>,
    BookingFieldConfig[]
  >;
  conditionalParkingLogic: boolean;
  enableChannelPartnerModule: boolean;
  declarationMandatory: boolean;
  declarationContent: string;
  declarationPreviewChecked: boolean;
}

export const INITIAL_BOOKING_FORM_STATE: BookingFormSectionState = {
  fieldsByTab: {
    apartment: [
      { id: 'bf-apt-1', fieldName: 'Project Name', type: 'Dropdown', required: false, defaultValue: 'Select Project' },
      { id: 'bf-apt-2', fieldName: 'Booking Date', type: 'Date Picker', required: false, defaultValue: 'dd/mm/yyyy' },
      { id: 'bf-apt-3', fieldName: 'Wing', type: 'Dropdown', required: false, defaultValue: 'Select Wing' },
      { id: 'bf-apt-4', fieldName: 'Floor', type: 'Dropdown', required: false, defaultValue: 'Select Floor' },
      { id: 'bf-apt-5', fieldName: 'Flat Number', type: 'Text', required: false, defaultValue: 'e.g., A-101' },
      { id: 'bf-apt-6', fieldName: 'Flat Type', type: 'Radio Button', required: false, defaultValue: '-' },
      { id: 'bf-apt-7', fieldName: 'Carpet Area sq ft', type: 'Number', required: false, defaultValue: 'e.g. 650' },
      { id: 'bf-apt-8', fieldName: 'Agreement Value (₹)', type: 'Auto-calcu', required: false, defaultValue: 'e.g., 5500000' },
      { id: 'bf-apt-9', fieldName: 'Agreement Value in Words', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-apt-10', fieldName: 'All Inclusive Value (₹)', type: 'Number', required: false, defaultValue: 'e.g. 6200000' },
      { id: 'bf-apt-11', fieldName: 'Booking Scheme', type: 'Text', required: false, defaultValue: 'e.g. 20-80' },
      { id: 'bf-apt-12', fieldName: 'Spot Booking', type: 'Tick Box', required: false, defaultValue: '-' },
      { id: 'bf-apt-13', fieldName: 'Car Parking', type: 'Radio Button', required: false, defaultValue: '-' },
    ],
    customer: [
      { id: 'bf-cust-1', fieldName: 'Primary Applicant Name', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-cust-2', fieldName: 'Joint Applicant Name', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-cust-3', fieldName: 'Mobile Number', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-cust-4', fieldName: 'Email ID', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-cust-5', fieldName: 'Aadhaar Number', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-cust-6', fieldName: 'PAN Number', type: 'Auto-filled', required: false, defaultValue: '-' },
    ],
    address: [
      { id: 'bf-addr-1', fieldName: 'Residential Address', type: 'Auto-filled', required: false, defaultValue: '-' },
      { id: 'bf-addr-2', fieldName: 'Office Address', type: 'Text', required: false, defaultValue: '-' },
    ],
    payment: [
      { id: 'bf-pay-1', fieldName: 'Payment Mode', type: 'Radio Button', required: false, defaultValue: '-' },
      { id: 'bf-pay-2', fieldName: 'Booking Amount (₹)', type: 'Text', required: false, defaultValue: 'e.g., 500000' },
      { id: 'bf-pay-3', fieldName: 'UTR Number', type: 'Text', required: false, defaultValue: 'Enter UTR number' },
      { id: 'bf-pay-4', fieldName: 'Installment 1 Amount', type: 'Text', required: false, defaultValue: 'e.g., 1000000' },
      { id: 'bf-pay-5', fieldName: 'Installment 1 Date', type: 'Date Picker', required: false, defaultValue: 'dd-mm-yyyy' },
      { id: 'bf-pay-6', fieldName: 'Installment 2 Amount', type: 'Text', required: false, defaultValue: 'e.g., 1000000' },
      { id: 'bf-pay-7', fieldName: 'Installment 2 Date', type: 'Date Picker', required: false, defaultValue: 'dd-mm-yyyy' },
      { id: 'bf-pay-8', fieldName: 'Installment 3 Amount', type: 'Text', required: false, defaultValue: 'e.g., 1000000' },
      { id: 'bf-pay-9', fieldName: 'Installment 3 Date', type: 'Date Picker', required: false, defaultValue: 'dd-mm-yyyy' },
      { id: 'bf-pay-10', fieldName: 'Available Bank Payment Amount', type: 'Text', required: false, defaultValue: 'e.g., 2000000' },
      { id: 'bf-pay-11', fieldName: 'Own Contribution', type: 'Text', required: false, defaultValue: 'e.g., 2000000' },
      { id: 'bf-pay-12', fieldName: 'Loan Amount', type: 'Text', required: false, defaultValue: 'e.g., 4000000' },
    ],
    source: [
      { id: 'bf-src-1', fieldName: 'Channel Partner Name', type: 'Text', required: false, defaultValue: 'Enter channel partner name' },
      { id: 'bf-src-2', fieldName: 'Channel Partner Mobile', type: 'Text', required: false, defaultValue: '+91 XXXXX XXXXX' },
      { id: 'bf-src-3', fieldName: 'RERA Number', type: 'Text', required: false, defaultValue: 'Enter RERA registration no.' },
      { id: 'bf-src-4', fieldName: 'Brokerage Payable (%)', type: 'Text', required: false, defaultValue: 'e.g., 2.0' },
      { id: 'bf-src-5', fieldName: 'CP Signature', type: 'Upload File', required: false, defaultValue: '-' },
    ],
    signatures: [
      { id: 'bf-sig-1', fieldName: 'Customer Name', type: 'Text', required: false, defaultValue: 'Enter customer name' },
      { id: 'bf-sig-2', fieldName: 'Customer Signature', type: 'Digital Sign', required: false, defaultValue: 'Sign here' },
      { id: 'bf-sig-3', fieldName: 'Sales Executive / Manager Name', type: 'Text', required: false, defaultValue: 'Enter name' },
      { id: 'bf-sig-4', fieldName: 'Sales Head Name', type: 'Text', required: false, defaultValue: 'e.g., Name' },
      { id: 'bf-sig-5', fieldName: 'Date', type: 'Date Picker', required: false, defaultValue: '-' },
    ],
  },
  conditionalParkingLogic: true,
  enableChannelPartnerModule: true,
  declarationMandatory: true,
  declarationContent: '',
  declarationPreviewChecked: false,
};
