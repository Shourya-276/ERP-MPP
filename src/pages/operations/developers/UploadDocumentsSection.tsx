import { Plus, Minus, Upload, Eye, Trash2 } from 'lucide-react';

export interface DocumentDraft {
  id: string;
  label: string;
  isCustom: boolean;
  fileName: string | null;
}

interface UploadDocumentsSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  documents: DocumentDraft[];
  onAddLegalDocument: () => void;
  onUpdateDocumentLabel: (id: string, label: string) => void;
  onSelectFile: (id: string, file: File | null) => void;
  onViewFile: (doc: DocumentDraft) => void;
  onRemoveFile: (id: string) => void;
  onSaveChanges: () => void;
  onCancel: () => void;
}

const UploadDocumentsSection = ({
  isOpen,
  onToggle,
  documents,
  onAddLegalDocument,
  onUpdateDocumentLabel,
  onSelectFile,
  onViewFile,
  onRemoveFile,
  onSaveChanges,
  onCancel,
}: UploadDocumentsSectionProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#4A1D59]">
          C. Upload Documents
        </span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#4A1D59]" />
        ) : (
          <Plus className="w-4 h-4 text-[#4A1D59]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between text-[11px] font-bold text-gray-600 border-b border-gray-100 pb-2">
            <span>Document Name</span>
            <span>Status</span>
          </div>

          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 py-1"
              >
                <div className="flex-1 min-w-[200px]">
                  {doc.isCustom ? (
                    <input
                      type="text"
                      placeholder="Enter document name"
                      value={doc.label}
                      onChange={(e) =>
                        onUpdateDocumentLabel(doc.id, e.target.value)
                      }
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
                    />
                  ) : (
                    <span className="text-xs font-medium text-gray-800">
                      {doc.label}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {doc.fileName ? (
                    <>
                      <span className="text-xs text-gray-700 font-medium max-w-[180px] truncate">
                        {doc.fileName}
                      </span>
                      <button
                        type="button"
                        aria-label={`View ${doc.label || 'document'}`}
                        onClick={() => onViewFile(doc)}
                        className="p-1.5 rounded-md text-gray-600 hover:bg-gray-100"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${doc.label || 'document'}`}
                        onClick={() => onRemoveFile(doc.id)}
                        className="p-1.5 rounded-md text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-[#4A1D59] hover:bg-purple-50 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) =>
                          onSelectFile(doc.id, e.target.files?.[0] ?? null)
                        }
                      />
                    </label>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onAddLegalDocument}
            className="text-xs font-semibold text-[#4A1D59] hover:underline"
          >
            + Add Legal Document
          </button>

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

export default UploadDocumentsSection;
