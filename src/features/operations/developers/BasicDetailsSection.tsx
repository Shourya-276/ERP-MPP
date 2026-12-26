import type { RefObject } from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';

export interface TextRow {
  id: string;
  value: string;
}

export interface SubOrganizationDraft {
  id: string;
  name: string;
  directors: TextRow[];
}

export interface BasicDetailsFormState {
  orgName: string;
  developerDirectors: TextRow[];
  subOrganizations: SubOrganizationDraft[];
  headOfficeAddress: string;
  headLocation: string;
  headSublocation: string;
  headPincode: string;
  sameAsHeadOffice: boolean;
  corporateAddress: string;
  corporateLocation: string;
  corporateSublocation: string;
  corporatePincode: string;
  email: string;
  alternateEmails: TextRow[];
  contactNo: string;
  alternateContactNo: string;
}

interface BasicDetailsSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  form: BasicDetailsFormState;
  onChangeField: <K extends keyof BasicDetailsFormState>(
    key: K,
    value: BasicDetailsFormState[K]
  ) => void;
  onToggleSameAsHeadOffice: (checked: boolean) => void;
  onAddDeveloperDirector: () => void;
  onUpdateDeveloperDirector: (id: string, value: string) => void;
  onRemoveDeveloperDirector: (id: string) => void;
  onAddSubOrganization: () => void;
  onUpdateSubOrgName: (subOrgId: string, value: string) => void;
  onRemoveSubOrganization: (subOrgId: string) => void;
  onAddSubOrgDirector: (subOrgId: string) => void;
  onUpdateSubOrgDirector: (
    subOrgId: string,
    directorId: string,
    value: string
  ) => void;
  onRemoveSubOrgDirector: (subOrgId: string, directorId: string) => void;
  onAddTextRow: (key: 'alternateEmails') => void;
  onUpdateTextRow: (
    key: 'alternateEmails',
    id: string,
    value: string
  ) => void;
  errors: { orgName?: string; directorName?: string };
  orgNameRef: RefObject<HTMLInputElement>;
  directorNameRef: RefObject<HTMLInputElement>;
  onSaveChanges: () => void;
  onCancel: () => void;
}

const inputClass =
  'w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 read-only:bg-gray-50 read-only:text-gray-500';

const BasicDetailsSection = ({
  isOpen,
  onToggle,
  form,
  onChangeField,
  onToggleSameAsHeadOffice,
  onAddDeveloperDirector,
  onUpdateDeveloperDirector,
  onRemoveDeveloperDirector,
  onAddSubOrganization,
  onUpdateSubOrgName,
  onRemoveSubOrganization,
  onAddSubOrgDirector,
  onUpdateSubOrgDirector,
  onRemoveSubOrgDirector,
  onAddTextRow,
  onUpdateTextRow,
  errors,
  orgNameRef,
  directorNameRef,
  onSaveChanges,
  onCancel,
}: BasicDetailsSectionProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#60337C]">
          A. Basic Developer Details
        </span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#60337C]" />
        ) : (
          <Plus className="w-4 h-4 text-[#60337C]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Developer/Org. Name
              </label>
              <input
                ref={orgNameRef}
                type="text"
                placeholder="Enter developer/org. name"
                value={form.orgName}
                onChange={(e) => onChangeField('orgName', e.target.value)}
                className={inputClass}
              />
              {errors.orgName && (
                <p className="mt-1 text-[11px] text-red-600">{errors.orgName}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-gray-700">
                Developer/Director Name
              </label>
              {form.developerDirectors.map((row, index) => (
                <div key={row.id} className="flex items-center gap-2">
                  <input
                    ref={index === 0 ? directorNameRef : undefined}
                    type="text"
                    placeholder="Enter developer/director name"
                    value={row.value}
                    onChange={(e) =>
                      onUpdateDeveloperDirector(row.id, e.target.value)
                    }
                    className={inputClass}
                  />
                  {form.developerDirectors.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Remove developer director ${index + 1}`}
                      onClick={() => onRemoveDeveloperDirector(row.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
              {errors.directorName && (
                <p className="text-[11px] text-red-600">
                  {errors.directorName}
                </p>
              )}
              <button
                type="button"
                onClick={onAddDeveloperDirector}
                className="text-xs font-semibold text-[#60337C] hover:underline"
              >
                + Add Developer/Director Name
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {form.subOrganizations.map((subOrg, subIndex) => (
              <div
                key={subOrg.id}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
              >
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">
                    Sub-Organization Name
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Enter sub-organization name"
                      value={subOrg.name}
                      onChange={(e) =>
                        onUpdateSubOrgName(subOrg.id, e.target.value)
                      }
                      className={inputClass}
                    />
                    {form.subOrganizations.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove sub-organization ${subIndex + 1}`}
                        onClick={() => onRemoveSubOrganization(subOrg.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">
                    Director/Partner Name
                  </label>
                  {subOrg.directors.map((director, dirIndex) => (
                    <div key={director.id} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Enter director/partner name"
                        value={director.value}
                        onChange={(e) =>
                          onUpdateSubOrgDirector(
                            subOrg.id,
                            director.id,
                            e.target.value
                          )
                        }
                        className={inputClass}
                      />
                      {subOrg.directors.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Remove director ${dirIndex + 1} for sub-organization ${subIndex + 1}`}
                          onClick={() =>
                            onRemoveSubOrgDirector(subOrg.id, director.id)
                          }
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => onAddSubOrgDirector(subOrg.id)}
                    className="text-xs font-semibold text-[#60337C] hover:underline"
                  >
                    + Add Director/Partner Name
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={onAddSubOrganization}
              className="text-xs font-semibold text-[#60337C] hover:underline"
            >
              + Add Sub Organization
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Head Office Address
            </label>
            <textarea
              rows={2}
              placeholder="Enter head office address"
              value={form.headOfficeAddress}
              onChange={(e) => onChangeField('headOfficeAddress', e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                placeholder="Enter location"
                value={form.headLocation}
                onChange={(e) => onChangeField('headLocation', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Sublocation
              </label>
              <input
                type="text"
                placeholder="Enter sublocation"
                value={form.headSublocation}
                onChange={(e) => onChangeField('headSublocation', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Pincode
              </label>
              <input
                type="text"
                placeholder="Enter pincode"
                value={form.headPincode}
                onChange={(e) => onChangeField('headPincode', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-700">
              Corporate Address
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={form.sameAsHeadOffice}
                onChange={(e) => onToggleSameAsHeadOffice(e.target.checked)}
                className="rounded border-gray-300"
              />
              <span>Same as Head Office Address</span>
            </label>
            <textarea
              rows={2}
              readOnly={form.sameAsHeadOffice}
              placeholder="Enter corporate address"
              value={form.corporateAddress}
              onChange={(e) => onChangeField('corporateAddress', e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 read-only:bg-gray-50 read-only:text-gray-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                readOnly={form.sameAsHeadOffice}
                placeholder="Enter location"
                value={form.corporateLocation}
                onChange={(e) => onChangeField('corporateLocation', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Sublocation
              </label>
              <input
                type="text"
                readOnly={form.sameAsHeadOffice}
                placeholder="Enter sublocation"
                value={form.corporateSublocation}
                onChange={(e) =>
                  onChangeField('corporateSublocation', e.target.value)
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Pincode
              </label>
              <input
                type="text"
                readOnly={form.sameAsHeadOffice}
                placeholder="Enter pincode"
                value={form.corporatePincode}
                onChange={(e) => onChangeField('corporatePincode', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-gray-700">
                E-mail address
              </label>
              <input
                type="email"
                placeholder="Enter e-mail address"
                value={form.email}
                onChange={(e) => onChangeField('email', e.target.value)}
                className={inputClass}
              />
              {form.alternateEmails.map((row) => (
                <input
                  key={row.id}
                  type="email"
                  placeholder="Enter e-mail address"
                  value={row.value}
                  onChange={(e) =>
                    onUpdateTextRow('alternateEmails', row.id, e.target.value)
                  }
                  className={inputClass}
                />
              ))}
              <button
                type="button"
                onClick={() => onAddTextRow('alternateEmails')}
                className="text-xs font-semibold text-[#60337C] hover:underline"
              >
                + Add alternate e-mail
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Contact no.
              </label>
              <input
                type="text"
                placeholder="Enter contact no."
                value={form.contactNo}
                onChange={(e) => onChangeField('contactNo', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Alternate Contact no.
              </label>
              <input
                type="text"
                placeholder="Enter alternate contact no."
                value={form.alternateContactNo}
                onChange={(e) =>
                  onChangeField('alternateContactNo', e.target.value)
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSaveChanges}
              className="px-4 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BasicDetailsSection;
