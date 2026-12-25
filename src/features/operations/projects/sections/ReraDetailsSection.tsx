import { Plus } from 'lucide-react';
import {
  createEmptyTownshipTowerRera,
  type ProjectTypeOption,
  type ReraDetailsState,
  type TownshipTowerReraEntry,
} from '@/features/operations/projects/types';
import ProjectRadioDropdown from './ProjectRadioDropdown';
import TownshipReraCard, { ReraUploadDocumentsRow } from './TownshipReraCard';

interface ReraDetailsSectionProps {
  projectType: ProjectTypeOption;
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
  projectType,
  form,
  onChangeField,
}: ReraDetailsSectionProps) => {
  const handleAddTower = () => {
    onChangeField('townshipTowers', [
      ...form.townshipTowers,
      createEmptyTownshipTowerRera(),
    ]);
  };

  const handleUpdateTower = <K extends keyof TownshipTowerReraEntry>(
    towerId: string,
    key: K,
    value: TownshipTowerReraEntry[K]
  ) => {
    onChangeField(
      'townshipTowers',
      form.townshipTowers.map((tower) =>
        tower.id === towerId ? { ...tower, [key]: value } : tower
      )
    );
  };

  const handleRemoveTower = (towerId: string) => {
    const target = form.townshipTowers.find((t) => t.id === towerId);
    if (target?.certificateFile.fileUrl) {
      URL.revokeObjectURL(target.certificateFile.fileUrl);
    }
    if (target?.scannerJpgFile.fileUrl) {
      URL.revokeObjectURL(target.scannerJpgFile.fileUrl);
    }
    onChangeField(
      'townshipTowers',
      form.townshipTowers.filter((tower) => tower.id !== towerId)
    );
  };

  return (
    <div className="space-y-5">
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

      <ReraUploadDocumentsRow
        certificateFile={form.certificateFile}
        scannerJpgFile={form.scannerJpgFile}
        reraNumberText={form.reraNumberText}
        onChangeCertificate={(next) => onChangeField('certificateFile', next)}
        onChangeScannerJpg={(next) => onChangeField('scannerJpgFile', next)}
        onChangeReraNumberText={(value) => onChangeField('reraNumberText', value)}
      />

      {projectType === 'Township' && (
        <div className="pt-4 border-t border-gray-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-[#60337C]">
                Township Tower RERA Details
              </h3>
              <p className="text-[11px] text-gray-500">
                Add tower-wise RERA numbers, timelines, and supporting documents
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddTower}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#4A1D59] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tower</span>
            </button>
          </div>

          <div className="space-y-4">
            {form.townshipTowers.map((entry, index) => (
              <TownshipReraCard
                key={entry.id}
                entry={entry}
                index={index}
                canRemove={form.townshipTowers.length > 1}
                onUpdateField={(key, value) =>
                  handleUpdateTower(entry.id, key, value)
                }
                onRemove={() => handleRemoveTower(entry.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReraDetailsSection;
