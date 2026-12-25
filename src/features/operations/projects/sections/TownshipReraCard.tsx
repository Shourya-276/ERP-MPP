import { Eye, Trash2, Upload } from 'lucide-react';
import type {
  ReraFileSelection,
  TownshipTowerReraEntry,
} from '@/features/operations/projects/types';

interface TownshipReraCardProps {
  entry: TownshipTowerReraEntry;
  index: number;
  canRemove: boolean;
  onUpdateField: <K extends keyof TownshipTowerReraEntry>(
    key: K,
    value: TownshipTowerReraEntry[K]
  ) => void;
  onRemove: () => void;
}

const inputClass =
  'w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200';

interface FileUploadFieldProps {
  label: string;
  accept?: string;
  selection: ReraFileSelection;
  onChange: (next: ReraFileSelection) => void;
}

const FileUploadField = ({
  label,
  accept,
  selection,
  onChange,
}: FileUploadFieldProps) => {
  const handleSelectFile = (file: File | null) => {
    if (selection.fileUrl) {
      URL.revokeObjectURL(selection.fileUrl);
    }
    if (!file) {
      onChange({ fileName: null, fileUrl: null });
      return;
    }
    onChange({
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
    });
  };

  return (
    <div className="space-y-1">
      <span className="block text-xs font-semibold text-gray-700">{label}</span>
      <div className="flex items-center gap-2">
        <label className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2D2F0] bg-[#FAF7FD] text-xs font-semibold text-[#60337C] hover:bg-[#F3ECFB] cursor-pointer">
          <Upload className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            {selection.fileName ?? 'Upload'}
          </span>
          <input
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => {
              handleSelectFile(e.target.files?.[0] ?? null);
              e.target.value = '';
            }}
          />
        </label>

        {selection.fileName && (
          <>
            <button
              type="button"
              aria-label={`View ${label}`}
              title={selection.fileName}
              onClick={() => {
                if (selection.fileUrl) {
                  window.open(selection.fileUrl, '_blank', 'noopener,noreferrer');
                }
              }}
              className="p-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label={`Remove ${label}`}
              onClick={() => handleSelectFile(null)}
              className="p-2 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50 shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

interface ReraUploadDocumentsRowProps {
  certificateFile: ReraFileSelection;
  scannerJpgFile: ReraFileSelection;
  reraNumberText: string;
  onChangeCertificate: (next: ReraFileSelection) => void;
  onChangeScannerJpg: (next: ReraFileSelection) => void;
  onChangeReraNumberText: (value: string) => void;
}

export const ReraUploadDocumentsRow = ({
  certificateFile,
  scannerJpgFile,
  reraNumberText,
  onChangeCertificate,
  onChangeScannerJpg,
  onChangeReraNumberText,
}: ReraUploadDocumentsRowProps) => (
  <div className="pt-2 border-t border-gray-200/80 space-y-3">
    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
      RERA Upload Document
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <FileUploadField
        label="Certificate"
        accept=".pdf,.jpg,.jpeg,.png"
        selection={certificateFile}
        onChange={onChangeCertificate}
      />

      <FileUploadField
        label="RERA Scanner (JPG)"
        accept=".jpg,.jpeg,image/jpeg"
        selection={scannerJpgFile}
        onChange={onChangeScannerJpg}
      />

      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1">
          RERA Number (Text)
        </label>
        <input
          type="text"
          placeholder="Enter RERA number"
          value={reraNumberText}
          onChange={(e) => onChangeReraNumberText(e.target.value)}
          className={inputClass}
        />
      </div>
    </div>
  </div>
);

const TownshipReraCard = ({
  entry,
  index,
  canRemove,
  onUpdateField,
  onRemove,
}: TownshipReraCardProps) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-slate-50/40 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-[#60337C]">
          {entry.towerName.trim() || `Tower ${index + 1}`} RERA Details
        </h4>
        {canRemove && (
          <button
            type="button"
            aria-label={`Remove Tower ${index + 1} RERA details`}
            onClick={onRemove}
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Tower Name
          </label>
          <input
            type="text"
            placeholder="e.g. Tower A"
            value={entry.towerName}
            onChange={(e) => onUpdateField('towerName', e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Wings
          </label>
          <input
            type="text"
            placeholder="e.g. Wing A, Wing B"
            value={entry.wings}
            onChange={(e) => onUpdateField('wings', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Tower RERA Number
          </label>
          <input
            type="text"
            placeholder="Enter tower RERA number"
            value={entry.towerReraNumber}
            onChange={(e) => onUpdateField('towerReraNumber', e.target.value)}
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
            value={entry.reraPossessionTimeline}
            onChange={(e) =>
              onUpdateField('reraPossessionTimeline', e.target.value)
            }
            className={inputClass}
          />
        </div>
      </div>

      <ReraUploadDocumentsRow
        certificateFile={entry.certificateFile}
        scannerJpgFile={entry.scannerJpgFile}
        reraNumberText={entry.reraNumberText}
        onChangeCertificate={(next) => onUpdateField('certificateFile', next)}
        onChangeScannerJpg={(next) => onUpdateField('scannerJpgFile', next)}
        onChangeReraNumberText={(value) => onUpdateField('reraNumberText', value)}
      />
    </div>
  );
};

export default TownshipReraCard;
