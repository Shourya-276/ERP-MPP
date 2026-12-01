import type { RefObject } from 'react';
import { Plus, Minus } from 'lucide-react';

export interface TextRow {
  id: string;
  value: string;
}

export interface BasicDetailsFormState {
  orgName: string;
  directorName: string;
  subOrganizations: TextRow[];
  directors: TextRow[];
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
  onAddTextRow: (key: 'subOrganizations' | 'directors' | 'alternateEmails') => void;
  onUpdateTextRow: (
    key: 'subOrganizations' | 'directors' | 'alternateEmails',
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
        <span className="text-sm font-bold text-[#4A1D59]">
          A. Basic Developer Details
        </span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#4A1D59]" />
        ) : (
          <Plus className="w-4 h-4 text-[#4A1D59]" />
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

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Developer/Director Name
              </label>
              <input
                ref={directorNameRef}
                type="text"
                placeholder="Enter developer/director name"
                value={form.directorName}
                onChange={(e) => onChangeField('directorName', e.target.value)}
                className={inputClass}
              />
              {errors.directorName && (
                <p className="mt-1 text-[11px] text-red-600">
                  {errors.directorName}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-gray-700">
                Sub-Organization Name
              </label>
              {form.subOrganizations.map((row) => (
                <input
                  key={row.id}
                  type="text"
                  placeholder="Enter sub-organization name"
                  value={row.value}
                  onChange={(e) =>
                    onUpdateTextRow('subOrganizations', row.id, e.target.value)
                  }
                  className={inputClass}
                />
              ))}
              <button
                type="button"
                onClick={() => onAddTextRow('subOrganizations')}
                className="text-xs font-semibold text-[#4A1D59] hover:underline"
              >
                + Add Sub Organization
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-gray-700">
                Director/Partner Name
              </label>
              {form.directors.map((row) => (
                <input
                  key={row.id}
                  type="text"
                  placeholder="Enter director/partner name"
                  value={row.value}
                  onChange={(e) =>
                    onUpdateTextRow('directors', row.id, e.target.value)
                  }
                  className={inputClass}
                />
              ))}
              <button
                type="button"
                onClick={() => onAddTextRow('directors')}
                className="text-xs font-semibold text-[#4A1D59] hover:underline"
              >
                + Add Director/Partner Name
              </button>
            </div>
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
                className="text-xs font-semibold text-[#4A1D59] hover:underline"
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
              className="px-4 py-1.5 rounded-lg bg-[#4A1D59] text-white text-xs font-semibold hover:bg-[#371D45]"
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
