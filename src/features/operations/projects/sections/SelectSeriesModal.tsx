import { ChevronRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { SeriesRow } from '@/features/operations/projects/scaleStructureTypes';

interface SelectSeriesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  seriesList: SeriesRow[];
  onSelectSeries: (series: SeriesRow, index: number) => void;
}

const SelectSeriesModal = ({
  open,
  onOpenChange,
  seriesList,
  onSelectSeries,
}: SelectSeriesModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">Select Series</DialogTitle>
          <p className="text-[11px] text-gray-500">
            Choose a series to add to this floor
          </p>
        </DialogHeader>

        <div className="divide-y divide-gray-100">
          {seriesList.length === 0 ? (
            <p className="py-4 text-xs text-gray-500 text-center">
              No series templates configured yet.
            </p>
          ) : (
            seriesList.map((series, idx) => (
              <button
                key={series.id}
                type="button"
                onClick={() => {
                  onSelectSeries(series, idx);
                  onOpenChange(false);
                }}
                className="w-full py-3 px-2 flex items-center justify-between text-left hover:bg-slate-50 rounded-lg transition-colors"
              >
                <div>
                  <p className="text-xs font-bold text-gray-800">
                    Series {idx + 1}
                  </p>
                  <p className="text-[11px] text-gray-600">
                    {series.buildingName || 'Building'} •{' '}
                    {series.configuration || 'Config'}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    {series.carpetArea || '0'} sq ft • {series.apartments || '0'}{' '}
                    apartments
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SelectSeriesModal;
