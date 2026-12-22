import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PortalBasePath } from '@/features/auth/utils/roleRouting';
import { EditLeadInfoSection } from '@/features/sales/edit-lead/EditLeadInfoSection';
import { EditLeadContactWorkSection } from '@/features/sales/edit-lead/EditLeadContactWorkSection';
import { EditLeadEnquirySection } from '@/features/sales/edit-lead/EditLeadEnquirySection';

interface EditLeadPageProps {
  basePath?: PortalBasePath;
}

const EditLeadPage: React.FC<EditLeadPageProps> = ({ basePath = '/sales' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Lead Info');
  const [openSections, setOpenSections] = useState({
    leadInfo: true,
    contactWork: false,
    enquiryInfo: false
  });

  // Lead Info State
  const [date, setDate] = useState('22-06-2026');
  const [title, setTitle] = useState('Mr');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [nationality, setNationality] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showDuplicateCard, setShowDuplicateCard] = useState(true);
  const [showAlternateNumber, setShowAlternateNumber] = useState(false);
  const [alternatePhone, setAlternatePhone] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [spouseName, setSpouseName] = useState('');
  const [spousePhone, setSpousePhone] = useState('');

  const handleMaritalStatusChange = (status: string) => {
    setMaritalStatus(status);
    if (status !== 'Married') {
      setSpouseName('');
      setSpousePhone('');
    }
  };

  // Contact & Work Info State
  const [residenceType, setResidenceType] = useState<string[]>(['Owned House']);
  const [currentAddress, setCurrentAddress] = useState('');
  const [location, setLocation] = useState('');
  const [subLocation, setSubLocation] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [workType, setWorkType] = useState('Salaried');

  // Salaried
  const [salariedJobTitle, setSalariedJobTitle] = useState('');
  const [salariedOrgName, setSalariedOrgName] = useState('');
  const [salariedCompanyType, setSalariedCompanyType] = useState('');

  // Self-employed
  const [selfEmployedBusinessType, setSelfEmployedBusinessType] = useState('');
  const [selfEmployedYears, setSelfEmployedYears] = useState('');

  // Freelancer
  const [freelanceField, setFreelanceField] = useState('');
  const [freelanceYears, setFreelanceYears] = useState('');

  // Retired
  const [retiredOccupation, setRetiredOccupation] = useState('');
  const [retiredYears, setRetiredYears] = useState('');

  // Government
  const [govDepartment, setGovDepartment] = useState('');
  const [govDesignation, setGovDesignation] = useState('');
  const [govYears, setGovYears] = useState('');

  // Enquiry Info State
  const [purpose, setPurpose] = useState(['Personal Stay']);
  const [config, setConfig] = useState(['1 BHK']);
  const [investment, setInvestment] = useState(['71-80 Lacs']);
  const [floor, setFloor] = useState(['Lower Level']);
  const [view, setView] = useState(['City View']);
  const [possession, setPossession] = useState(['2027']);

  const [leadSource, setLeadSource] = useState('Website');

  // Channel Partner State
  const [cpExecutiveName, setCpExecutiveName] = useState('');
  const [cpFirm, setCpFirm] = useState('');
  const [cpRera, setCpRera] = useState('');
  const [cpPhone, setCpPhone] = useState('');
  const [cpEmail, setCpEmail] = useState('');

  // Reference State
  const [referrerName, setReferrerName] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');

  const handleTabClick = (tab: string) => {
    const sectionMap: Record<string, string> = {
      'Lead Info': 'leadInfo',
      'Contact & Work Info': 'contactWork',
      'Enquiry Info': 'enquiryInfo'
    };
    const section = sectionMap[tab];
    setActiveTab(tab);
    setOpenSections({
      leadInfo: tab === 'Lead Info',
      contactWork: tab === 'Contact & Work Info',
      enquiryInfo: tab === 'Enquiry Info'
    });
  };

  const toggleSection = (section: 'leadInfo' | 'contactWork' | 'enquiryInfo', tab: string) => {
    if (openSections[section]) {
      setOpenSections(prev => ({ ...prev, [section]: false }));
      setActiveTab('');
    } else {
      setOpenSections({
        leadInfo: section === 'leadInfo',
        contactWork: section === 'contactWork',
        enquiryInfo: section === 'enquiryInfo'
      });
      setActiveTab(tab);
    }
  };

  const handleNextOrSave = () => {
    if (activeTab === 'Lead Info') {
      handleTabClick('Contact & Work Info');
    } else if (activeTab === 'Contact & Work Info') {
      handleTabClick('Enquiry Info');
    } else {
      navigate(`${basePath}/leads`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header Bar */}
      <header className="bg-white/90 backdrop-blur-md sticky top-0 z-50 px-8 py-4 flex items-center justify-between border-b border-gray-100 shadow-xs">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate(`${basePath}/leads`)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all active:scale-90"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>


          <h1 className="text-xl font-black text-[#60337C] tracking-tight">{id ? 'Edit Lead' : 'Create New Lead'}</h1>

          <div className="flex items-center bg-[#F1F5F9] p-1 rounded-full ml-4">
            {['Lead Info', 'Contact & Work Info', 'Enquiry Info'].map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabClick(tab)}
                className={cn(
                  "px-6 py-2 rounded-full text-xs font-black transition-all cursor-pointer",
                  activeTab === tab ? "bg-[#FFF6D8] text-[#60337C] shadow-xs" : "text-gray-400 hover:text-gray-600"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Section 1: Lead Info */}
        <EditLeadInfoSection
          isOpen={openSections.leadInfo}
          onToggle={() => toggleSection('leadInfo', 'Lead Info')}
          date={date}
          onDateChange={setDate}
          title={title}
          onTitleChange={setTitle}
          firstName={firstName}
          onFirstNameChange={setFirstName}
          middleName={middleName}
          onMiddleNameChange={setMiddleName}
          lastName={lastName}
          onLastNameChange={setLastName}
          gender={gender}
          onGenderChange={setGender}
          age={age}
          onAgeChange={setAge}
          nationality={nationality}
          onNationalityChange={setNationality}
          email={email}
          onEmailChange={setEmail}
          phone={phone}
          onPhoneChange={setPhone}
          showDuplicateCard={showDuplicateCard}
          onCloseDuplicateCard={() => setShowDuplicateCard(false)}
          showAlternateNumber={showAlternateNumber}
          onShowAlternateNumber={() => setShowAlternateNumber(true)}
          alternatePhone={alternatePhone}
          onAlternatePhoneChange={setAlternatePhone}
          maritalStatus={maritalStatus}
          onMaritalStatusChange={handleMaritalStatusChange}
          spouseName={spouseName}
          onSpouseNameChange={setSpouseName}
          spousePhone={spousePhone}
          onSpousePhoneChange={setSpousePhone}
        />

        {/* Section 2: Contact & Work Info */}
        <EditLeadContactWorkSection
          isOpen={openSections.contactWork}
          onToggle={() => toggleSection('contactWork', 'Contact & Work Info')}
          residenceType={residenceType}
          onResidenceTypeChange={setResidenceType}
          currentAddress={currentAddress}
          onCurrentAddressChange={setCurrentAddress}
          location={location}
          onLocationChange={setLocation}
          subLocation={subLocation}
          onSubLocationChange={setSubLocation}
          city={city}
          onCityChange={setCity}
          pinCode={pinCode}
          onPinCodeChange={setPinCode}
          workType={workType}
          onWorkTypeChange={setWorkType}
          salariedJobTitle={salariedJobTitle}
          onSalariedJobTitleChange={setSalariedJobTitle}
          salariedOrgName={salariedOrgName}
          onSalariedOrgNameChange={setSalariedOrgName}
          salariedCompanyType={salariedCompanyType}
          onSalariedCompanyTypeChange={setSalariedCompanyType}
          selfEmployedBusinessType={selfEmployedBusinessType}
          onSelfEmployedBusinessTypeChange={setSelfEmployedBusinessType}
          selfEmployedYears={selfEmployedYears}
          onSelfEmployedYearsChange={setSelfEmployedYears}
          freelanceField={freelanceField}
          onFreelanceFieldChange={setFreelanceField}
          freelanceYears={freelanceYears}
          onFreelanceYearsChange={setFreelanceYears}
          retiredOccupation={retiredOccupation}
          onRetiredOccupationChange={setRetiredOccupation}
          retiredYears={retiredYears}
          onRetiredYearsChange={setRetiredYears}
          govDepartment={govDepartment}
          onGovDepartmentChange={setGovDepartment}
          govDesignation={govDesignation}
          onGovDesignationChange={setGovDesignation}
          govYears={govYears}
          onGovYearsChange={setGovYears}
        />

        {/* Section 3: Enquiry Info */}
        <EditLeadEnquirySection
          isOpen={openSections.enquiryInfo}
          onToggle={() => toggleSection('enquiryInfo', 'Enquiry Info')}
          purpose={purpose}
          onPurposeChange={setPurpose}
          config={config}
          onConfigChange={setConfig}
          investment={investment}
          onInvestmentChange={setInvestment}
          floor={floor}
          onFloorChange={setFloor}
          view={view}
          onViewChange={setView}
          possession={possession}
          onPossessionChange={setPossession}
          leadSource={leadSource}
          onLeadSourceChange={setLeadSource}
          cpExecutiveName={cpExecutiveName}
          onCpExecutiveNameChange={setCpExecutiveName}
          cpFirm={cpFirm}
          onCpFirmChange={setCpFirm}
          cpRera={cpRera}
          onCpReraChange={setCpRera}
          cpPhone={cpPhone}
          onCpPhoneChange={setCpPhone}
          referrerName={referrerName}
          onReferrerNameChange={setReferrerName}
          referrerPhone={referrerPhone}
          onReferrerPhoneChange={setReferrerPhone}
        />
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 p-4 px-12 flex justify-end gap-4 z-50">
        <Button
          variant="outline"
          onClick={() => navigate(`${basePath}/leads`)}
          className="h-12 px-12 rounded-xl text-gray-500 font-bold hover:bg-gray-50 border-gray-200 shadow-xs cursor-pointer"
        >
          Cancel
        </Button>
        <Button
          onClick={handleNextOrSave}
          className="h-12 px-16 rounded-xl bg-[#60337C] hover:bg-[#25132F] text-white font-black shadow-md transition-all active:scale-95 cursor-pointer"
        >
          {activeTab === 'Enquiry Info' ? 'Save and Close' : 'Save and Next'}
        </Button>
      </footer>
    </div>
  );
};

export default EditLeadPage;

