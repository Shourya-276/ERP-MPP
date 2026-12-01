import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import OperationsLayout from '../components/OperationsLayout';
import CoreConfigurationView from './CoreConfigurationView';
import ProjectStepLayout from './ProjectStepLayout';
import {
  PROJECT_SECTIONS,
  getAdjacentSectionIndex,
} from './projectSections';
import {
  INITIAL_PROJECT_BASIC_INFO,
  INITIAL_RERA_DETAILS,
  type ProjectBasicInfoState,
  type ReraDetailsState,
} from './types';
import {
  INITIAL_SCALE_STRUCTURE,
  type ScaleStructureState,
} from './scaleStructureTypes';
import {
  INITIAL_PARKING_AMENITIES,
  type ParkingAmenitiesState,
} from './parkingAmenitiesTypes';
import ProjectBasicInfoSection from './sections/ProjectBasicInfoSection';
import ReraDetailsSection from './sections/ReraDetailsSection';
import ScaleStructureSection from './sections/ScaleStructureSection';
import ParkingAmenitiesSection from './sections/ParkingAmenitiesSection';
import PlaceholderSection from './sections/PlaceholderSection';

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
  const [errors, setErrors] = useState<{
    projectName?: string;
    developerId?: string;
  }>({});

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
    if (key === 'projectName') {
      setErrors((prev) => ({ ...prev, projectName: undefined }));
    }
  };

  const handleChangeDeveloper = (developerId: string) => {
    setBasicInfo((prev) => ({
      ...prev,
      developerId,
      subOrganization: '',
    }));
    setErrors((prev) => ({ ...prev, developerId: undefined }));
  };

  const handleSubmit = () => {
    const nextErrors: { projectName?: string; developerId?: string } = {};
    if (!basicInfo.projectName.trim()) {
      nextErrors.projectName = 'Project Name is required.';
    }
    if (!basicInfo.developerId.trim()) {
      nextErrors.developerId = 'Please select a developer.';
    }

    if (nextErrors.projectName || nextErrors.developerId) {
      setErrors(nextErrors);
      setActiveSectionIndex(0);
      requestAnimationFrame(() => {
        if (nextErrors.projectName) {
          projectNameRef.current?.focus();
        } else {
          developerSelectRef.current?.focus();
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
