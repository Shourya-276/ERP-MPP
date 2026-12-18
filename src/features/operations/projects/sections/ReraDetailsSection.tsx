import type { ReraDetailsState } from '@/features/operations/projects/types';
import ProjectRadioDropdown from './ProjectRadioDropdown';

interface ReraDetailsSectionProps {
  form: ReraDetailsState;
  onChangeField: <K extends keyof ReraDetailsState>(
    key: K,
    value: ReraDetailsState[K]
  ) => void;
}

const LAND_AUTHORITIES = ['Free Hold', 'b', 'c', 'd', 'e', 'f'];

const inputClass =
  'w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';

const ReraDetailsSection = ({
  form,
  onChangeField,
}: ReraDetailsSectionProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            RERA Number
          </label>
          <input
            type="text"
            placeholder="Enter RERA number"
            value={form.reraNumber}
            onChange={(e) => onChangeField('reraNumber', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            RERA Possession Timeline
          </label>
          <input
            type="text"
            placeholder="Enter RERA Possession Timeline"
            value={form.reraPossessionTimeline}
            onChange={(e) =>
              onChangeField('reraPossessionTimeline', e.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>

      <ProjectRadioDropdown
        label="Land Authority"
        value={form.landAuthority}
        options={LAND_AUTHORITIES}
        onChange={(val) => onChangeField('landAuthority', val)}
        placeholder="Select land authority"
        menuWidthClass="w-64"
      />
    </div>
  );
};

export default ReraDetailsSection;
