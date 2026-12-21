export interface LeadFormData {
  // Step 1: Personal Info
  title?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  age: string | number;
  nationality: string;
  aadhar: string;
  maritalStatus: string;
  dob: string;
  spouseName?: string;
  spousePhone?: string;
  occupation?: string;

  // Step 2: Contact & Work Info
  residenceType?: string;
  address?: string;
  location?: string;
  city?: string;
  subLocation?: string;
  pinCode?: string;
  workType?: string;
  jobTitle?: string;
  orgName?: string;
  companyType?: string;
  businessType?: string;
  yearsInBusiness?: string | number;
  fieldOfWork?: string;
  yearsOfExperience?: string | number;
  prevOccupation?: string;
  yearsSinceRetirement?: string | number;
  department?: string;
  designation?: string;
  yearsOfService?: string | number;

  // Step 3: Property Details
  purpose?: string;
  config?: string;
  budget?: string;
  possession?: string;
  floor?: string;
  view?: string;

  // Step 4: Feedback & Sources
  source?: string;
  selectedSources?: string[];
  showChannelPartner?: boolean;
  refName?: string;
  refContact?: string;
  cpFirm?: string;
  cpExec?: string;
  cpPhone?: string;
  signature?: string | null;
  consent?: boolean;

  // Internal
  friendlyId?: string;
  createdByEmail?: string;
  [key: string]: unknown;
}
