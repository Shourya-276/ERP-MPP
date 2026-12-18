import { Switch } from '@/components/ui/switch';
import type { WingConfig } from '@/features/operations/projects/scaleStructureTypes';

interface WingFormFieldsProps {
  wing: WingConfig;
  nameLabel: string;
  onChange: (key: keyof WingConfig, value: string | boolean) => void;
}

const inputClass =
  'w-full h-8 px-2.5 rounded-md border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200 disabled:bg-gray-50';

const WingFormFields = ({ wing, nameLabel, onChange }: WingFormFieldsProps) => {
  return (
    <div className="p-4 space-y-3 bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            {nameLabel}
          </label>
          <input
            type="text"
            placeholder="e.g. Tulip"
            value={wing.name}
            onChange={(e) => onChange('name', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Floors
          </label>
          <input
            type="number"
            value={wing.floors}
            onChange={(e) => onChange('floors', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[11px] font-semibold text-gray-600">
              Number of Basement Floors
            </label>
            <Switch
              checked={wing.hasBasement}
              onCheckedChange={(checked) => onChange('hasBasement', checked)}
              className="data-[state=checked]:bg-[#60337C]"
            />
          </div>
          <input
            type="number"
            disabled={!wing.hasBasement}
            value={wing.basementFloors}
            onChange={(e) => onChange('basementFloors', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[11px] font-semibold text-gray-600">
              Number of Podium Floors
            </label>
            <Switch
              checked={wing.hasPodium}
              onCheckedChange={(checked) => onChange('hasPodium', checked)}
              className="data-[state=checked]:bg-[#60337C]"
            />
          </div>
          <input
            type="number"
            disabled={!wing.hasPodium}
            value={wing.podiumFloors}
            onChange={(e) => onChange('podiumFloors', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Total Number of Units
          </label>
          <input
            type="number"
            value={wing.totalUnits}
            onChange={(e) => onChange('totalUnits', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Developer Units
          </label>
          <input
            type="number"
            value={wing.developerUnits}
            onChange={(e) => onChange('developerUnits', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Sellable Units
          </label>
          <input
            type="number"
            value={wing.sellableUnits}
            onChange={(e) => onChange('sellableUnits', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Tenant Units
          </label>
          <input
            type="number"
            value={wing.tenantUnits}
            onChange={(e) => onChange('tenantUnits', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Commercial Units
          </label>
          <input
            type="number"
            value={wing.commercialUnits}
            onChange={(e) => onChange('commercialUnits', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Retail Units
          </label>
          <input
            type="number"
            value={wing.retailUnits}
            onChange={(e) => onChange('retailUnits', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Refuge Floors
          </label>
          <input
            type="number"
            value={wing.refugeFloorsCount}
            onChange={(e) => onChange('refugeFloorsCount', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Refuge Floor/s
          </label>
          <input
            type="text"
            placeholder="Floor 8, Floor 18"
            value={wing.refugeFloors}
            onChange={(e) => onChange('refugeFloors', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Configurations Offered
          </label>
          <input
            type="text"
            placeholder="1 RK, 1.5 RK, 2 BHK"
            value={wing.configurationsOffered}
            onChange={(e) => onChange('configurationsOffered', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Total Number of Car Parking
          </label>
          <input
            type="number"
            value={wing.totalCarParking}
            onChange={(e) => onChange('totalCarParking', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Regular Car Parking
          </label>
          <input
            type="number"
            value={wing.regularCarParking}
            onChange={(e) => onChange('regularCarParking', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Number of Premium Car Parking
          </label>
          <input
            type="number"
            value={wing.premiumCarParking}
            onChange={(e) => onChange('premiumCarParking', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Built-up Area
          </label>
          <input
            type="number"
            value={wing.builtUpArea}
            onChange={(e) => onChange('builtUpArea', e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-gray-600 mb-1">
            Super Built-up Area
          </label>
          <input
            type="number"
            value={wing.superBuiltUpArea}
            onChange={(e) => onChange('superBuiltUpArea', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
};

export default WingFormFields;
