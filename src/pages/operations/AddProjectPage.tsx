import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import OperationsLayout from '@/features/operations/components/OperationsLayout';
import { SAMPLE_DEVELOPERS } from '@/features/operations/shared/operationsSampleData';
import CoreConfigurationView from '@/features/operations/projects/CoreConfigurationView';
import ProjectStepLayout from '@/features/operations/projects/ProjectStepLayout';
import {
  PROJECT_SECTIONS,
  getAdjacentSectionIndex,
} from '@/features/operations/projects/projectSections';
import {
  INITIAL_PROJECT_BASIC_INFO,
  INITIAL_RERA_DETAILS,
  type ProjectBasicInfoState,
  type ReraDetailsState,
} from '@/features/operations/projects/types';
import {
  INITIAL_SCALE_STRUCTURE,
  type ScaleStructureState,
} from '@/features/operations/projects/scaleStructureTypes';
import {
  INITIAL_PARKING_AMENITIES,
  type ParkingAmenitiesState,
} from '@/features/operations/projects/parkingAmenitiesTypes';
import {
  INITIAL_CONSTRUCTION_STATUS,
  type ConstructionStatusState,
} from '@/features/operations/projects/constructionStatusTypes';
import {
  INITIAL_PROJECT_FINANCIALS,
  type ProjectFinancialsState,
} from '@/features/operations/projects/projectFinancialsTypes';
import {
  INITIAL_INVENTORY_STATE,
  type InventoryState,
} from '@/features/operations/projects/inventoryTypes';
import {
  INITIAL_COST_SHEET_STATE,
  type CostSheetSectionState,
} from '@/features/operations/projects/costSheetTypes';
import {
  INITIAL_BOOKING_FORM_STATE,
  type BookingFormSectionState,
} from '@/features/operations/projects/bookingFormTypes';
import {
  INITIAL_PROJECT_DOCUMENTS,
  type ProjectDocumentRow,
} from '@/features/operations/projects/uploadDocumentsTypes';
import ProjectBasicInfoSection from '@/features/operations/projects/sections/ProjectBasicInfoSection';
import ReraDetailsSection from '@/features/operations/projects/sections/ReraDetailsSection';
import ScaleStructureSection from '@/features/operations/projects/sections/ScaleStructureSection';
import ParkingAmenitiesSection from '@/features/operations/projects/sections/ParkingAmenitiesSection';
import ConstructionStatusSection from '@/features/operations/projects/sections/ConstructionStatusSection';
import ProjectFinancialsSection from '@/features/operations/projects/sections/ProjectFinancialsSection';
import InventorySection from '@/features/operations/projects/sections/InventorySection';
import CostSheetSection from '@/features/operations/projects/sections/CostSheetSection';
import BookingFormSection from '@/features/operations/projects/sections/BookingFormSection';
import UploadDocumentsSection from '@/features/operations/projects/sections/UploadDocumentsSection';
import PlaceholderSection from '@/features/operations/projects/sections/PlaceholderSection';

const AddProjectPage = () => {
  const navigate = useNavigate();
  const [activeSectionIndex, setActiveSectionIndex] = useState<number | null>(
    null
  );
  const [basicInfo, setBasicInfo] = useState<ProjectBasicInfoState>(
    INITIAL_PROJECT_BASIC_INFO
  );
  const [reraDetails, setReraDetails] =
    useState<ReraDetailsState>(INITIAL_RERA_DETAILS);
  const [scaleStructure, setScaleStructure] = useState<ScaleStructureState>(
    INITIAL_SCALE_STRUCTURE
  );
  const [parkingAmenities, setParkingAmenities] =
    useState<ParkingAmenitiesState>(INITIAL_PARKING_AMENITIES);
  const [constructionStatus, setConstructionStatus] =
    useState<ConstructionStatusState>(INITIAL_CONSTRUCTION_STATUS);
  const [projectFinancials, setProjectFinancials] =
    useState<ProjectFinancialsState>(INITIAL_PROJECT_FINANCIALS);
  const [inventory, setInventory] = useState<InventoryState>(
    INITIAL_INVENTORY_STATE
  );
  const [costSheet, setCostSheet] = useState<CostSheetSectionState>(
    INITIAL_COST_SHEET_STATE
  );
  const [bookingForm, setBookingForm] = useState<BookingFormSectionState>(
    INITIAL_BOOKING_FORM_STATE
  );
  const [projectDocuments, setProjectDocuments] = useState<
    ProjectDocumentRow[]
  >(INITIAL_PROJECT_DOCUMENTS);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProjectBasicInfoState, string>>
  >({});

  const projectNameRef = useRef<HTMLInputElement>(null);
  const developerSelectRef = useRef<HTMLSelectElement>(null);

  const handleLeaveToList = () => {
    navigate('/operations/projects');
  };

  const handleSavePreview = () => {
    toast.info('Preview only — changes were not saved.');
  };

  const handleChangeField = <K extends keyof ProjectBasicInfoState>(
    key: K,
    value: ProjectBasicInfoState[K]
  ) => {
    setBasicInfo((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleChangeDeveloper = (developerId: string) => {
    setBasicInfo((prev) => ({
      ...prev,
      developerId,
      subOrganization: '',
    }));
    setErrors((prev) => ({
      ...prev,
      developerId: undefined,
      subOrganization: undefined,
    }));
  };

  const handleSubmit = () => {
    const nextErrors: Partial<Record<keyof ProjectBasicInfoState, string>> = {};
    const selectedDeveloper = SAMPLE_DEVELOPERS.find(
      (d) => d.id === basicInfo.developerId
    );
    const hasSubOrgs = (selectedDeveloper?.subOrganizations?.length ?? 0) > 0;

    if (!basicInfo.developerId.trim()) {
      nextErrors.developerId = 'Please select a developer.';
    }
    if (hasSubOrgs && !basicInfo.subOrganization.trim()) {
      nextErrors.subOrganization = 'Please select a sub-organization.';
    }
    if (!basicInfo.projectName.trim()) {
      nextErrors.projectName = 'Project Name is required.';
    }
    if (!basicInfo.reraRegisteredName.trim()) {
      nextErrors.reraRegisteredName = 'Project RERA Registered Name is required.';
    }
    if (!basicInfo.location.trim()) {
      nextErrors.location = 'Location is required.';
    }
    if (!basicInfo.sublocation.trim()) {
      nextErrors.sublocation = 'Sublocation is required.';
    }
    if (!basicInfo.pincode.trim()) {
      nextErrors.pincode = 'Pincode is required.';
    }
    if (!basicInfo.coordinates.trim()) {
      nextErrors.coordinates = 'Coordinates are required.';
    }
    if (!basicInfo.totalLandParcel.trim()) {
      nextErrors.totalLandParcel = 'Total Land Parcel is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setActiveSectionIndex(0);
      requestAnimationFrame(() => {
        if (nextErrors.developerId) {
          developerSelectRef.current?.focus();
        } else if (nextErrors.projectName) {
          projectNameRef.current?.focus();
        }
      });
      return;
    }

    toast.info('Preview only — project was not submitted.');
  };

  return (
    <OperationsLayout>
      {activeSectionIndex === null ? (
        <CoreConfigurationView
          onSelectSection={setActiveSectionIndex}
          onCancel={handleLeaveToList}
          onSaveChanges={handleSavePreview}
        />
      ) : (
        <ProjectStepLayout
          activeIndex={activeSectionIndex}
          onSelectSection={setActiveSectionIndex}
          onBackToCoreConfig={() => setActiveSectionIndex(null)}
          onPrev={() =>
            setActiveSectionIndex((prev) =>
              prev === null ? 0 : getAdjacentSectionIndex(prev, 'prev')
            )
          }
          onNext={() =>
            setActiveSectionIndex((prev) =>
              prev === null ? 0 : getAdjacentSectionIndex(prev, 'next')
            )
          }
          onDiscard={handleLeaveToList}
          onSaveDraft={handleSavePreview}
          onSubmit={handleSubmit}
        >
          {activeSectionIndex === 0 ? (
            <ProjectBasicInfoSection
              form={basicInfo}
              onChangeField={handleChangeField}
              onChangeDeveloper={handleChangeDeveloper}
              errors={errors}
              projectNameRef={projectNameRef}
              developerSelectRef={developerSelectRef}
            />
          ) : activeSectionIndex === 1 ? (
            <ReraDetailsSection
              projectType={basicInfo.projectType}
              form={reraDetails}
              onChangeField={(key, value) =>
                setReraDetails((prev) => ({ ...prev, [key]: value }))
              }
            />
          ) : activeSectionIndex === 2 ? (
            <ScaleStructureSection
              projectType={basicInfo.projectType}
              state={scaleStructure}
              onChangeState={setScaleStructure}
            />
          ) : activeSectionIndex === 3 ? (
            <ParkingAmenitiesSection
              projectType={basicInfo.projectType}
              scaleStructure={scaleStructure}
              state={parkingAmenities}
              onChangeState={setParkingAmenities}
            />
          ) : activeSectionIndex === 4 ? (
            <ConstructionStatusSection
              projectType={basicInfo.projectType}
              scaleStructure={scaleStructure}
              state={constructionStatus}
              onChangeState={setConstructionStatus}
            />
          ) : activeSectionIndex === 5 ? (
            <ProjectFinancialsSection
              state={projectFinancials}
              onChangeState={setProjectFinancials}
            />
          ) : activeSectionIndex === 6 ? (
            <InventorySection
              projectType={basicInfo.projectType}
              scaleStructure={scaleStructure}
              state={inventory}
              onChangeState={setInventory}
            />
          ) : activeSectionIndex === 7 ? (
            <CostSheetSection
              state={costSheet}
              onChangeState={setCostSheet}
            />
          ) : activeSectionIndex === 8 ? (
            <BookingFormSection
              state={bookingForm}
              onChangeState={setBookingForm}
            />
          ) : activeSectionIndex === 9 ? (
            <UploadDocumentsSection
              documents={projectDocuments}
              onChangeDocuments={setProjectDocuments}
            />
          ) : (
            <PlaceholderSection
              title={PROJECT_SECTIONS[activeSectionIndex].title}
            />
          )}
        </ProjectStepLayout>
      )}
    </OperationsLayout>
  );
};

export default AddProjectPage;
