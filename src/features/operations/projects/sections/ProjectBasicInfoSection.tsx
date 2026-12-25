import type { RefObject } from 'react';
import { SAMPLE_DEVELOPERS } from '@/features/operations/shared/operationsSampleData';
import type {
  ProjectBasicInfoState,
  ProjectCategoryOption,
  ProjectTypeOption,
} from '@/features/operations/projects/types';
import ProjectRadioDropdown from './ProjectRadioDropdown';

interface ProjectBasicInfoSectionProps {
  form: ProjectBasicInfoState;
  onChangeField: <K extends keyof ProjectBasicInfoState>(
    key: K,
    value: ProjectBasicInfoState[K]
  ) => void;
  onChangeDeveloper: (developerId: string) => void;
  errors: Partial<Record<keyof ProjectBasicInfoState, string>>;
  projectNameRef: RefObject<HTMLInputElement>;
  developerSelectRef: RefObject<HTMLSelectElement>;
}

const PROJECT_TYPES: ProjectTypeOption[] = ['Standalone', 'Complex', 'Township'];

const PROJECT_CATEGORIES: ProjectCategoryOption[] = [
  'Residential',
  'Commercial',
  'Retail',
  'Commercial + Residential',
  'Retail + Residential',
  'Retail + Commercial',
];

const inputClass =
  'w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed';

const ProjectBasicInfoSection = ({
  form,
  onChangeField,
  onChangeDeveloper,
  errors,
  projectNameRef,
  developerSelectRef,
}: ProjectBasicInfoSectionProps) => {
  const selectedDeveloper = SAMPLE_DEVELOPERS.find(
    (d) => d.id === form.developerId
  );
  const subOrgOptions = selectedDeveloper?.subOrganizations ?? [];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Select Developer<span className="text-red-500 ml-0.5">*</span>
          </label>
          <select
            ref={developerSelectRef}
            required
            aria-label="Select Developer"
            value={form.developerId}
            onChange={(e) => onChangeDeveloper(e.target.value)}
            className={inputClass}
          >
            <option value="">Select developer name</option>
            {SAMPLE_DEVELOPERS.map((dev) => (
              <option key={dev.id} value={dev.id}>
                {dev.name}
              </option>
            ))}
          </select>
          {errors.developerId && (
            <p className="mt-1 text-[11px] text-red-600">{errors.developerId}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Sub-organization Name (if any)
            {subOrgOptions.length > 0 && (
              <span className="text-red-500 ml-0.5">*</span>
            )}
          </label>
          <select
            aria-label="Sub-organization Name"
            disabled={subOrgOptions.length === 0}
            required={subOrgOptions.length > 0}
            value={form.subOrganization}
            onChange={(e) => onChangeField('subOrganization', e.target.value)}
            className={inputClass}
          >
            <option value="">
              {subOrgOptions.length === 0
                ? 'No sub-organizations available'
                : 'Select Sub-Organization'}
            </option>
            {subOrgOptions.map((subOrg) => (
              <option key={subOrg} value={subOrg}>
                {subOrg}
              </option>
            ))}
          </select>
          {errors.subOrganization && (
            <p className="mt-1 text-[11px] text-red-600">
              {errors.subOrganization}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Project Name<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            ref={projectNameRef}
            required
            type="text"
            placeholder="Enter project name"
            value={form.projectName}
            onChange={(e) => onChangeField('projectName', e.target.value)}
            className={inputClass}
          />
          {errors.projectName && (
            <p className="mt-1 text-[11px] text-red-600">{errors.projectName}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Project RERA Registered Name
            <span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="Enter RERA registered name"
            value={form.reraRegisteredName}
            onChange={(e) => onChangeField('reraRegisteredName', e.target.value)}
            className={inputClass}
          />
          {errors.reraRegisteredName && (
            <p className="mt-1 text-[11px] text-red-600">
              {errors.reraRegisteredName}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProjectRadioDropdown
          label="Project Type"
          required
          value={form.projectType}
          options={PROJECT_TYPES}
          onChange={(val) => onChangeField('projectType', val)}
          menuWidthClass="w-56"
        />

        <ProjectRadioDropdown
          label="Project Category"
          required
          value={form.projectCategory}
          options={PROJECT_CATEGORIES}
          onChange={(val) => onChangeField('projectCategory', val)}
          menuWidthClass="w-64"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Location<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Vikhroli"
            value={form.location}
            onChange={(e) => onChangeField('location', e.target.value)}
            className={inputClass}
          />
          {errors.location && (
            <p className="mt-1 text-[11px] text-red-600">{errors.location}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Sublocation<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Tagore Nagar"
            value={form.sublocation}
            onChange={(e) => onChangeField('sublocation', e.target.value)}
            className={inputClass}
          />
          {errors.sublocation && (
            <p className="mt-1 text-[11px] text-red-600">{errors.sublocation}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Pincode<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="Enter pincode"
            value={form.pincode}
            onChange={(e) => onChangeField('pincode', e.target.value)}
            className={inputClass}
          />
          {errors.pincode && (
            <p className="mt-1 text-[11px] text-red-600">{errors.pincode}</p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Coordinates<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="Enter coordinates"
            value={form.coordinates}
            onChange={(e) => onChangeField('coordinates', e.target.value)}
            className={inputClass}
          />
          {errors.coordinates && (
            <p className="mt-1 text-[11px] text-red-600">{errors.coordinates}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Total Land Parcel<span className="text-red-500 ml-0.5">*</span>
          </label>
          <input
            required
            type="text"
            placeholder="Enter total land parcel"
            value={form.totalLandParcel}
            onChange={(e) => onChangeField('totalLandParcel', e.target.value)}
            className={inputClass}
          />
          {errors.totalLandParcel && (
            <p className="mt-1 text-[11px] text-red-600">
              {errors.totalLandParcel}
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Sanctioned Built-Up Area
          </label>
          <input
            type="text"
            placeholder="Enter sanctioned built-up area"
            value={form.sanctionedBuiltUpArea}
            onChange={(e) =>
              onChangeField('sanctionedBuiltUpArea', e.target.value)
            }
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Permissible Built-Up Area
          </label>
          <input
            type="text"
            placeholder="Enter permissible built-up area"
            value={form.permissibleBuiltUpArea}
            onChange={(e) =>
              onChangeField('permissibleBuiltUpArea', e.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
};

export default ProjectBasicInfoSection;
