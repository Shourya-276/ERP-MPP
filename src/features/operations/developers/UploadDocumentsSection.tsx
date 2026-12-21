import { Plus, Minus, Upload, Eye, Trash2, CheckCircle2 } from 'lucide-react';

export interface DocumentDraft {
  id: string;
  label: string;
  isCustom: boolean;
  fileName: string | null;
  fileUrl?: string | null;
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
  onRemoveRow?: (id: string) => void;
  onSaveChanges?: () => void;
  onCancel?: () => void;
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
  onRemoveRow,
}: UploadDocumentsSectionProps) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 bg-[#FAF7FD] flex items-center justify-between text-left"
      >
        <span className="text-sm font-bold text-[#60337C]">
          C. Upload Documents
        </span>
        {isOpen ? (
          <Minus className="w-4 h-4 text-[#60337C]" />
        ) : (
          <Plus className="w-4 h-4 text-[#60337C]" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-600">
                  <th className="py-2.5 pr-4">Document Name</th>
                  <th className="py-2.5 px-4 w-40 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {documents.map((doc) => (
                  <tr key={doc.id}>
                    <td className="py-3.5 pr-4">
                      {doc.isCustom ? (
                        <input
                          type="text"
                          placeholder="Enter document name"
                          value={doc.label}
                          onChange={(e) =>
                            onUpdateDocumentLabel(doc.id, e.target.value)
                          }
                          className="w-full max-w-md h-9 px-3 rounded-lg border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-200"
                        />
                      ) : (
                        <span className="text-xs font-medium text-gray-800">
                          {doc.label}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 w-40">
                      <div className="flex items-center justify-center gap-2.5">
                        {doc.fileName ? (
                          <>
                            <span
                              title={doc.fileName}
                              aria-label={`Uploaded ${doc.fileName}`}
                              className="inline-flex items-center justify-center text-emerald-600"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </span>
                            <button
                              type="button"
                              aria-label={`View ${doc.label || 'document'}`}
                              title={doc.fileName}
                              onClick={() => onViewFile(doc)}
                              className="p-1 rounded-md text-gray-700 hover:bg-gray-100"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${doc.label || 'document'}`}
                              onClick={() => onRemoveFile(doc.id)}
                              className="p-1 rounded-md text-red-500 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <label className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#E2D2F0] bg-[#FAF7FD] text-xs font-semibold text-[#60337C] hover:bg-[#F3ECFB] cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload</span>
                              <input
                                type="file"
                                className="hidden"
                                onChange={(e) => {
                                  onSelectFile(
                                    doc.id,
                                    e.target.files?.[0] ?? null
                                  );
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            {doc.isCustom && onRemoveRow && (
                              <button
                                type="button"
                                aria-label={`Delete ${doc.label || 'custom document'} row`}
                                onClick={() => onRemoveRow(doc.id)}
                                className="p-1 rounded-md text-red-500 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={onAddLegalDocument}
            className="text-xs font-semibold text-[#60337C] hover:underline"
          >
            + Add Legal Document
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadDocumentsSection;
