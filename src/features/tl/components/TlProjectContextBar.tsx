import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
  TL_BUILDING_OPTIONS,
  TL_DEVELOPER_OPTIONS,
} from '../constants/tlProject.constants';
import TlDateFilter from './TlDateFilter';

const TlProjectContextBar = () => {
  const [selectedDevelopers, setSelectedDevelopers] = useState<string[]>([
    'Swastik Realtors',
  ]);
  const [selectedBuilding, setSelectedBuilding] = useState<string>('Main Building');

  const toggleDeveloper = (dev: string) => {
    setSelectedDevelopers((prev) =>
      prev.includes(dev) ? prev.filter((item) => item !== dev) : [...prev, dev]
    );
  };

  const developerSummary =
    selectedDevelopers.length === 0
      ? 'Select Developer'
      : selectedDevelopers.length === 1
        ? selectedDevelopers[0] === 'Swastik Realtors'
          ? 'Swastik Developers'
          : selectedDevelopers[0]
        : `${selectedDevelopers.length} Developers`;

  return (
    <div className="bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-2xs flex flex-wrap items-center justify-between gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 flex-1 min-w-0">
        {/* Developers Popover (matches developer checkbox design) */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="text-left sm:border-r sm:border-gray-100 sm:pr-4 group"
            >
              <p className="text-[11px] font-medium text-[#A18BB8]">Developers</p>
              <p className="text-sm sm:text-base font-bold text-[#1E142D] inline-flex items-center gap-1.5 group-hover:text-[#60337C] transition-colors truncate">
                <span className="truncate">{developerSummary}</span>
              </p>
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" sideOffset={8} className="w-72 rounded-2xl p-3 shadow-xl border border-gray-100 bg-white">
            <div className="space-y-1">
              {TL_DEVELOPER_OPTIONS.map((dev) => {
                const checked = selectedDevelopers.includes(dev);
                return (
                  <button
                    key={dev}
                    type="button"
                    onClick={() => toggleDeveloper(dev)}
                    className="w-full px-2.5 py-2 rounded-lg hover:bg-[#FAF7FD] flex items-center gap-2.5 text-left text-xs font-medium text-gray-700"
                  >
                    <span
                      className={cn(
                        'w-4 h-4 rounded flex items-center justify-center border shrink-0',
                        checked
                          ? 'bg-[#4E2866] border-[#4E2866] text-white'
                          : 'border-gray-300 bg-white'
                      )}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className={checked ? 'font-semibold text-[#1E142D]' : ''}>{dev}</span>
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        {/* Project */}
        <div className="sm:border-r sm:border-gray-100 sm:pr-4">
          <p className="text-[11px] font-medium text-[#A18BB8]">Project</p>
          <p className="text-sm sm:text-base font-bold text-[#1E142D] truncate">
            Swastik Platinum
          </p>
        </div>

        {/* Building Selector */}
        <Popover>
          <PopoverTrigger asChild>
            <button type="button" className="text-left group">
              <p className="text-[11px] font-medium text-[#A18BB8]">Building</p>
              <p className="text-sm sm:text-base font-bold text-[#1E142D] inline-flex items-center gap-2 group-hover:text-[#60337C] transition-colors">
                <span>{selectedBuilding}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </p>
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" sideOffset={8} className="w-48 rounded-xl p-1.5 shadow-xl border border-gray-100 bg-white">
            {TL_BUILDING_OPTIONS.map((building) => (
              <button
                key={building}
                type="button"
                onClick={() => setSelectedBuilding(building)}
                className={cn(
                  'w-full px-3 py-2 rounded-lg text-left text-xs font-medium transition-colors',
                  selectedBuilding === building
                    ? 'bg-[#EFE6FA] text-[#60337C] font-bold'
                    : 'text-gray-700 hover:bg-gray-50'
                )}
              >
                {building}
              </button>
            ))}
          </PopoverContent>
        </Popover>
      </div>

      <TlDateFilter />
    </div>
  );
};

export default TlProjectContextBar;
