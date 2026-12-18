import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LocationHierarchyState } from '@/features/operations/masters/mastersTypes';

interface LocationHierarchyCardProps {
  hierarchy: LocationHierarchyState;
  onChangeHierarchy: (next: LocationHierarchyState) => void;
}

type LevelKey = 'country' | 'state' | 'city';

const LocationHierarchyCard = ({
  hierarchy,
  onChangeHierarchy,
}: LocationHierarchyCardProps) => {
  const [expandedLevel, setExpandedLevel] = useState<LevelKey | null>(null);
  const [newEntry, setNewEntry] = useState('');

  const activeStates =
    hierarchy.statesByCountry[hierarchy.selectedCountry] ?? [];
  const activeCities = hierarchy.citiesByState[hierarchy.selectedState] ?? [];

  const toggleLevel = (level: LevelKey) => {
    setNewEntry('');
    setExpandedLevel((prev) => (prev === level ? null : level));
  };

  const handleAddEntry = (level: LevelKey) => {
    const trimmed = newEntry.trim();
    if (!trimmed) return;

    if (level === 'country') {
      if (hierarchy.countries.includes(trimmed)) return;
      onChangeHierarchy({
        ...hierarchy,
        countries: [...hierarchy.countries, trimmed],
        statesByCountry: {
          ...hierarchy.statesByCountry,
          [trimmed]: hierarchy.statesByCountry[trimmed] ?? [],
        },
        selectedCountry: trimmed,
        selectedState: '',
        selectedCity: '',
      });
    } else if (level === 'state') {
      if (!hierarchy.selectedCountry || activeStates.includes(trimmed)) return;
      onChangeHierarchy({
        ...hierarchy,
        statesByCountry: {
          ...hierarchy.statesByCountry,
          [hierarchy.selectedCountry]: [...activeStates, trimmed],
        },
        citiesByState: {
          ...hierarchy.citiesByState,
          [trimmed]: hierarchy.citiesByState[trimmed] ?? [],
        },
        selectedState: trimmed,
        selectedCity: '',
      });
    } else {
      if (!hierarchy.selectedState || activeCities.includes(trimmed)) return;
      onChangeHierarchy({
        ...hierarchy,
        citiesByState: {
          ...hierarchy.citiesByState,
          [hierarchy.selectedState]: [...activeCities, trimmed],
        },
        selectedCity: trimmed,
      });
    }
    setNewEntry('');
  };

  const renderLevelPanel = (
    level: LevelKey,
    items: string[],
    selectedValue: string,
    onSelect: (value: string) => void
  ) => (
    <div className="px-4 pb-3 pt-1 border-t border-gray-100 bg-slate-50/50 space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        {items.length === 0 ? (
          <span className="text-[11px] text-gray-400">No entries yet.</span>
        ) : (
          items.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onSelect(item)}
              className={cn(
                'px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors',
                item === selectedValue
                  ? 'bg-[#60337C] text-white border-[#60337C]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-purple-200'
              )}
            >
              {item}
            </button>
          ))
        )}
      </div>

      <div className="flex items-center gap-2 max-w-xs">
        <input
          type="text"
          value={newEntry}
          onChange={(e) => setNewEntry(e.target.value)}
          placeholder={`Add new ${level}`}
          className="flex-1 h-8 px-2.5 rounded-lg border border-gray-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
        />
        <button
          type="button"
          onClick={() => handleAddEntry(level)}
          className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-[#60337C] text-white text-[11px] font-semibold hover:bg-[#60337C]"
        >
          <Plus className="w-3 h-3" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );

  return (
    <section className="bg-white rounded-2xl border border-gray-200/90 p-5 space-y-4 shadow-2xs">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-gray-900">
            Location Hierarchy
          </h2>
          <span className="px-2 py-0.5 rounded-md bg-purple-50 text-[#60337C] text-[10px] font-semibold">
            Hierarchy Controlled
          </span>
        </div>
        <p className="text-[11px] text-gray-500 mt-0.5">
          Purpose: Used in Project setup
        </p>
      </div>

      <div className="space-y-2">
        <div className="rounded-xl border border-gray-200/80 overflow-hidden">
          <button
            type="button"
            onClick={() => toggleLevel('country')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-gray-800 hover:bg-gray-50/70 transition-colors"
          >
            <span>Country</span>
            {expandedLevel === 'country' ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {expandedLevel === 'country' &&
            renderLevelPanel(
              'country',
              hierarchy.countries,
              hierarchy.selectedCountry,
              (country) => {
                const nextStates = hierarchy.statesByCountry[country] ?? [];
                const nextState = nextStates[0] ?? '';
                const nextCity = hierarchy.citiesByState[nextState]?.[0] ?? '';
                onChangeHierarchy({
                  ...hierarchy,
                  selectedCountry: country,
                  selectedState: nextState,
                  selectedCity: nextCity,
                });
              }
            )}
        </div>

        <div className="rounded-xl border border-gray-200/80 overflow-hidden">
          <button
            type="button"
            onClick={() => toggleLevel('state')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-gray-800 hover:bg-gray-50/70 transition-colors"
          >
            <span>
              <span className="text-gray-400 mr-1">&rarr;</span> State
            </span>
            {expandedLevel === 'state' ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {expandedLevel === 'state' &&
            renderLevelPanel(
              'state',
              activeStates,
              hierarchy.selectedState,
              (stateName) => {
                const nextCity = hierarchy.citiesByState[stateName]?.[0] ?? '';
                onChangeHierarchy({
                  ...hierarchy,
                  selectedState: stateName,
                  selectedCity: nextCity,
                });
              }
            )}
        </div>

        <div className="rounded-xl border border-gray-200/80 overflow-hidden">
          <button
            type="button"
            onClick={() => toggleLevel('city')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-gray-800 hover:bg-gray-50/70 transition-colors"
          >
            <span>
              <span className="text-gray-400 mr-1">&rarr; &rarr;</span> City
            </span>
            {expandedLevel === 'city' ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {expandedLevel === 'city' &&
            renderLevelPanel(
              'city',
              activeCities,
              hierarchy.selectedCity,
              (city) =>
                onChangeHierarchy({
                  ...hierarchy,
                  selectedCity: city,
                })
            )}
        </div>
      </div>
    </section>
  );
};

export default LocationHierarchyCard;
