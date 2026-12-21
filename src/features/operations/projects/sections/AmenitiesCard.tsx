import { useState } from 'react';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { DEFAULT_AMENITIES } from '@/features/operations/projects/parkingAmenitiesTypes';

interface AmenitiesCardProps {
  selectedAmenities: string[];
  onToggleAmenity: (amenity: string) => void;
  onClearAll: () => void;
}

const AmenitiesCard = ({
  selectedAmenities,
  onToggleAmenity,
  onClearAll,
}: AmenitiesCardProps) => {
  const [search, setSearch] = useState('');

  const visibleAmenities = DEFAULT_AMENITIES.filter((a) =>
    a.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
      <div>
        <h3 className="text-sm font-bold text-[#1a1a1a]">Amenities</h3>
        <p className="text-[11px] text-gray-500">
          Select all amenities available in this project
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search amenities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-8 pl-8 pr-3 rounded-lg border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="px-3 py-1.5 rounded-lg border border-red-300 text-xs font-semibold text-red-500 hover:bg-red-50"
        >
          Clear All
        </button>
        <button
          type="button"
          onClick={() => toast.info('Preview only — amenities were not saved.')}
          className="px-3 py-1.5 rounded-lg bg-[#60337C] text-white text-xs font-semibold hover:bg-[#60337C]"
        >
          Save
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {visibleAmenities.map((amenity) => {
          const isSelected = selectedAmenities.includes(amenity);
          return (
            <button
              key={amenity}
              type="button"
              onClick={() => onToggleAmenity(amenity)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors',
                isSelected
                  ? 'bg-[#EDE3F5] border-[#D8C5E8] text-[#60337C]'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              )}
            >
              {amenity}
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-gray-500">
        {selectedAmenities.length} of {DEFAULT_AMENITIES.length} amenities
        selected
      </p>
    </div>
  );
};

export default AmenitiesCard;
