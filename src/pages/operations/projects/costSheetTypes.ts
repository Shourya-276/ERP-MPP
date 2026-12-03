export type CostSheetFieldType =
  | 'Auto-filled'
  | 'Dropdown'
  | 'Text'
  | 'Auto-calcu';

export interface CostSheetFieldConfig {
  id: string;
  fieldName: string;
  type: CostSheetFieldType;
  required: boolean;
  editable: boolean;
  defaultValue: string;
}

export interface CostSheetParkingOption {
  id: string;
  parkingType: string;
  category: 'Regular' | 'Premium';
  pricePerSlot: string;
  availableSlots: string;
  status: 'Active' | 'Inactive';
}

export interface GstRuleItem {
  id: string;
  label: string;
  rate: string;
}

export interface StampDutyStateItem {
  id: string;
  state: string;
  male: string;
  female: string;
  joint: string;
}

export interface MiscChargeItem {
  id: string;
  label: string;
  value: string;
  unit: '%' | '₹';
  placeholder: string;
}

export type BaseValueCalculationMethod =
  | 'rera-carpet'
  | 'super-builtup'
  | 'fixed';

export interface CostSheetSectionState {
  fields: CostSheetFieldConfig[];
  parkingOptions: CostSheetParkingOption[];
  maxParkingSlotsPerUnit: string;
  allowMultipleParkingTypes: boolean;
  gstRules: GstRuleItem[];
  stampDuties: StampDutyStateItem[];
  miscCharges: MiscChargeItem[];
  calculationMethod: BaseValueCalculationMethod;
  includeParkingInAgreement: boolean;
  autoCalculateGst: boolean;
  roundToNearest: string;
  displayCurrencyFormat: string;
  validityDays: string;
  showValidityWarning: boolean;
}

export const INITIAL_COST_SHEET_STATE: CostSheetSectionState = {
  fields: [
    { id: 'cs-1', fieldName: 'Client Name', type: 'Auto-filled', required: false, editable: false, defaultValue: '-' },
    { id: 'cs-2', fieldName: 'Project Name', type: 'Auto-filled', required: false, editable: false, defaultValue: '-' },
    { id: 'cs-3', fieldName: 'Configuration', type: 'Dropdown', required: false, editable: false, defaultValue: '-' },
    { id: 'cs-4', fieldName: 'Floor', type: 'Dropdown', required: false, editable: false, defaultValue: '-' },
    { id: 'cs-5', fieldName: 'Unit Number', type: 'Dropdown', required: false, editable: false, defaultValue: '-' },
    { id: 'cs-6', fieldName: 'RERA Carpet Area', type: 'Dropdown', required: false, editable: false, defaultValue: 'eg. 396' },
    { id: 'cs-7', fieldName: 'Rate per square foot (psf)', type: 'Text', required: false, editable: false, defaultValue: 'eg. 23500rs' },
    { id: 'cs-8', fieldName: 'GST %', type: 'Dropdown', required: false, editable: false, defaultValue: 'Select %' },
    { id: 'cs-9', fieldName: 'GST Amount (₹)', type: 'Auto-calcu', required: false, editable: false, defaultValue: '₹1,87,600' },
    { id: 'cs-10', fieldName: 'Stamp Duty %', type: 'Dropdown', required: false, editable: false, defaultValue: 'Select %' },
    { id: 'cs-11', fieldName: 'Stamp Duty Amount (₹)', type: 'Auto-calcu', required: false, editable: false, defaultValue: '₹2,02,500' },
    { id: 'cs-12', fieldName: 'Metro Cess %', type: 'Dropdown', required: false, editable: false, defaultValue: 'Select %' },
    { id: 'cs-13', fieldName: 'Metro Cess Amount', type: 'Auto-calcu', required: false, editable: false, defaultValue: '₹1,34,500' },
    { id: 'cs-14', fieldName: 'Registration Charges', type: 'Text', required: false, editable: false, defaultValue: '0' },
    { id: 'cs-15', fieldName: 'Other Charges', type: 'Text', required: false, editable: false, defaultValue: '0' },
    { id: 'cs-16', fieldName: 'Possession Charges', type: 'Text', required: false, editable: false, defaultValue: '0' },
  ],
  parkingOptions: [
    { id: 'po-1', parkingType: 'Basement Parking', category: 'Regular', pricePerSlot: '₹ 4,00,000', availableSlots: '50', status: 'Active' },
    { id: 'po-2', parkingType: 'Basement Parking', category: 'Premium', pricePerSlot: '₹ 5,00,000', availableSlots: '30', status: 'Active' },
    { id: 'po-3', parkingType: 'Lift Parking', category: 'Premium', pricePerSlot: '₹ 7,50,000', availableSlots: '10', status: 'Active' },
    { id: 'po-4', parkingType: 'Podium Parking', category: 'Regular', pricePerSlot: '₹ 3,50,000', availableSlots: '40', status: 'Active' },
    { id: 'po-5', parkingType: 'Open Parking', category: 'Regular', pricePerSlot: '₹ 2,00,000', availableSlots: '20', status: 'Inactive' },
  ],
  maxParkingSlotsPerUnit: '3',
  allowMultipleParkingTypes: true,
  gstRules: [
    { id: 'gst-1', label: 'Residential - Under Construction', rate: '5' },
    { id: 'gst-2', label: 'Residential - Ready to Move', rate: '0' },
    { id: 'gst-3', label: 'Commercial Property', rate: '12' },
  ],
  stampDuties: [
    { id: 'sd-1', state: 'Maharashtra', male: '6', female: '5', joint: '5.5' },
  ],
  miscCharges: [
    { id: 'mc-1', label: 'Metro Cess', value: '1', unit: '%', placeholder: '1' },
    { id: 'mc-2', label: 'Registration Charges', value: '30000', unit: '₹', placeholder: '30000' },
    { id: 'mc-3', label: 'Possession Charges', value: '', unit: '₹', placeholder: 'Per sq ft' },
    { id: 'mc-4', label: 'Maintenance Charges', value: '', unit: '₹', placeholder: 'Per sq ft' },
  ],
  calculationMethod: 'rera-carpet',
  includeParkingInAgreement: true,
  autoCalculateGst: true,
  roundToNearest: 'No Rounding',
  displayCurrencyFormat: 'Indian (₹1,24,50,000)',
  validityDays: '7',
  showValidityWarning: true,
};
